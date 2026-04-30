import express from "express";
import { verifyLand } from "../controllers/landController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/verify", protect, verifyLand);

export default router;
