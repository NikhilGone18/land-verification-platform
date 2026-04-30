import mongoose from "mongoose";

const galleryItemSchema = new mongoose.Schema(
  {
    imageUrl: { type: String, required: true },
    caption: { type: String, default: "" },
    type: { type: String, enum: ["before", "after", "general"], default: "general" }
  },
  { _id: false }
);

const contractorSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    companyName: {
      type: String,
      required: true,
      trim: true
    },
    headline: {
      type: String,
      required: true,
      trim: true
    },
    bio: {
      type: String,
      required: true
    },
    specialties: [{ type: String }],
    location: { type: String, required: true },
    yearsExperience: { type: Number, default: 0 },
    completedProjects: { type: Number, default: 0 },
    minBudget: { type: Number, default: 0 },
    maxBudget: { type: Number, default: 0 },
    ratingAverage: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
    verified: { type: Boolean, default: false },
    portfolio: [galleryItemSchema],
    trustBadges: [{ type: String }]
  },
  { timestamps: true }
);

export default mongoose.model("Contractor", contractorSchema);
