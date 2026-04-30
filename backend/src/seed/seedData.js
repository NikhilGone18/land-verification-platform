import dotenv from "dotenv";
import connectDB from "../config/db.js";
import User from "../models/User.js";
import Contractor from "../models/Contractor.js";
import Review from "../models/Review.js";

dotenv.config();

const seed = async () => {
  await connectDB();

  await Review.deleteMany();
  await Contractor.deleteMany();
  await User.deleteMany();

  const users = await User.create([
    {
      name: "Admin User",
      email: "admin@landguard.com",
      password: "Password123!",
      role: "admin"
    },
    {
      name: "Riya Kapoor",
      email: "buyer@landguard.com",
      password: "Password123!",
      role: "buyer"
    },
    {
      name: "Arjun Buildworks",
      email: "contractor@landguard.com",
      password: "Password123!",
      role: "contractor"
    }
  ]);

  const contractor = await Contractor.create({
    user: users[2]._id,
    companyName: "Arjun Buildworks",
    headline: "Premium residential renovation and site execution",
    bio: "A full-service contractor focused on transparent timelines, premium finishes, and documented site delivery.",
    specialties: ["Renovation", "Turnkey Homes", "Interior Fit-Out"],
    location: "Bengaluru",
    yearsExperience: 9,
    completedProjects: 46,
    minBudget: 300000,
    maxBudget: 4500000,
    ratingAverage: 4.8,
    reviewCount: 2,
    verified: true,
    trustBadges: ["Verified Contractor", "On-Time Delivery", "Premium Finish"],
    portfolio: [
      {
        imageUrl: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
        caption: "Modern living room upgrade",
        type: "after"
      },
      {
        imageUrl: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
        caption: "Kitchen remodel handover",
        type: "after"
      },
      {
        imageUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
        caption: "Raw site before execution",
        type: "before"
      }
    ]
  });

  await Review.create([
    {
      contractor: contractor._id,
      reviewer: users[1]._id,
      reviewerName: users[1].name,
      rating: 5,
      title: "Excellent craftsmanship",
      comment: "Clear communication, disciplined site management, and impressive finishing quality.",
      images: [
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80"
      ],
      projectType: "Apartment Renovation"
    },
    {
      contractor: contractor._id,
      reviewer: users[0]._id,
      reviewerName: users[0].name,
      rating: 4.5,
      title: "Reliable for premium work",
      comment: "Handled design changes well and maintained a strong documentation trail.",
      images: [
        "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80"
      ],
      projectType: "Kitchen Remodel"
    }
  ]);

  console.log("Seed complete");
  process.exit(0);
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
