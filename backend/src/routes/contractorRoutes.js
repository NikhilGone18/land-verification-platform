import express from "express";
import {
  createContractor,
  createReview,
  getContractorById,
  getContractors,
  updateContractor
} from "../controllers/contractorController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getContractors);
router.get("/:id", getContractorById);
router.post("/", protect, authorize("contractor", "admin"), createContractor);
router.put("/:id", protect, authorize("contractor", "admin"), updateContractor);
router.post("/:id/reviews", protect, authorize("buyer", "admin"), createReview);

export default router;
