
import express from "express";

import {
  getFavorites,
  addFavorite,
  removeFavorite
} from "../controllers/favoriteController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get all favorites
router.get("/", protect, getFavorites);

// Add a favorite
router.post("/", protect, addFavorite);

// Remove a favorite
router.delete("/:id", protect, removeFavorite);

export default router;
