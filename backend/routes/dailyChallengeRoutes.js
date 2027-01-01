
import express from "express";

import {
  getTodayChallenge,
  completeTodayChallenge,
  getChallengeHistory
} from "../controllers/dailyChallengeController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get today's challenge
router.get("/today", protect, getTodayChallenge);

// Complete today's challenge
router.post("/complete", protect, completeTodayChallenge);

// Get user's challenge history
router.get("/history", protect, getChallengeHistory);

export default router;
