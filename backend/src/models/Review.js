import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    contractor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Contractor",
      required: true
    },
    reviewer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    reviewerName: {
      type: String,
      required: true
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5
    },
    title: {
      type: String,
      required: true
    },
    comment: {
      type: String,
      required: true
    },
    images: [{ type: String }],
    projectType: { type: String, default: "Residential" }
  },
  { timestamps: true }
);

export default mongoose.model("Review", reviewSchema);
