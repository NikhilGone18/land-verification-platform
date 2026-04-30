import asyncHandler from "express-async-handler";
import { verifyLandByCoordinates } from "../services/landService.js";

const verifyLand = asyncHandler(async (req, res) => {
  const { latitude, longitude } = req.body;

  if (latitude === undefined || longitude === undefined) {
    res.status(400);
    throw new Error("Latitude and longitude are required");
  }

  const report = verifyLandByCoordinates(latitude, longitude);
  res.json(report);
});

export { verifyLand };
