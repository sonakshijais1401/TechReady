
import express from "express";

import {
    recordAttempt,
    getAnalytics
} from "../controllers/analyticsController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Save a question attempt
router.post("/attempt", protect, recordAttempt);

// Get performance analytics
router.get("/", protect, getAnalytics);

export default router;
