import asyncHandler from "express-async-handler";
import Contractor from "../models/Contractor.js";
import Review from "../models/Review.js";

const buildContractorFilters = (query) => {
  const filters = {};

  if (query.location) {
    filters.location = new RegExp(query.location, "i");
  }

  if (query.specialty) {
    filters.specialties = { $in: [new RegExp(query.specialty, "i")] };
  }

  if (query.verified === "true") {
    filters.verified = true;
  }

  if (query.search) {
    filters.$or = [
      { companyName: new RegExp(query.search, "i") },
      { headline: new RegExp(query.search, "i") },
      { location: new RegExp(query.search, "i") }
    ];
  }

  return filters;
};

const recalculateRating = async (contractorId) => {
  const reviews = await Review.find({ contractor: contractorId });
  const reviewCount = reviews.length;
  const ratingAverage =
    reviewCount > 0
      ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviewCount
      : 0;

  await Contractor.findByIdAndUpdate(contractorId, {
    ratingAverage: Number(ratingAverage.toFixed(1)),
    reviewCount
  });
};

const getContractors = asyncHandler(async (req, res) => {
  const filters = buildContractorFilters(req.query);
  const sortMap = {
    top_rated: { ratingAverage: -1, reviewCount: -1 },
    most_reviewed: { reviewCount: -1 },
    newest: { createdAt: -1 }
  };

  const sort = sortMap[req.query.sort] || { ratingAverage: -1 };

  const contractors = await Contractor.find(filters).populate("user", "name email avatar").sort(sort);
  res.json(contractors);
});

const getContractorById = asyncHandler(async (req, res) => {
  const contractor = await Contractor.findById(req.params.id).populate("user", "name email avatar");

  if (!contractor) {
    res.status(404);
    throw new Error("Contractor not found");
  }

  const reviews = await Review.find({ contractor: contractor._id }).sort({ createdAt: -1 });
  res.json({ ...contractor.toObject(), reviews });
});

const createContractor = asyncHandler(async (req, res) => {
  const contractor = await Contractor.create({
    ...req.body,
    user: req.user._id
  });

  res.status(201).json(contractor);
});

const updateContractor = asyncHandler(async (req, res) => {
  const contractor = await Contractor.findById(req.params.id);

  if (!contractor) {
    res.status(404);
    throw new Error("Contractor not found");
  }

  if (String(contractor.user) !== String(req.user._id) && req.user.role !== "admin") {
    res.status(403);
    throw new Error("Not allowed to update this contractor");
  }

  Object.assign(contractor, req.body);
  const updated = await contractor.save();
  res.json(updated);
});

const createReview = asyncHandler(async (req, res) => {
  const { rating, title, comment, images, projectType } = req.body;
  const contractor = await Contractor.findById(req.params.id);

  if (!contractor) {
    res.status(404);
    throw new Error("Contractor not found");
  }

  const review = await Review.create({
    contractor: contractor._id,
    reviewer: req.user._id,
    reviewerName: req.user.name,
    rating,
    title,
    comment,
    images: images || [],
    projectType: projectType || "Residential"
  });

  await recalculateRating(contractor._id);
  res.status(201).json(review);
});

export { getContractors, getContractorById, createContractor, updateContractor, createReview };
