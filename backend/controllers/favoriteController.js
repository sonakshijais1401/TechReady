
import Favorite from "../models/Favorite.js";

// Get logged-in user's favorites
export const getFavorites = async (req, res) => {
  try {
    const favorites = await Favorite.find({
      user: req.user._id
    });

    res.status(200).json({
      success: true,
      favorites
    });

  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch favorites"
    });
  }
};

// Add a favorite
export const addFavorite = async (req, res) => {
  try {
    const { question } = req.body;

    if (!question || !question.trim()) {
      return res.status(400).json({
        message: "Question is required"
      });
    }

    const favorite = await Favorite.create({
      user: req.user._id,
      question: question.trim()
    });

    res.status(201).json({
      success: true,
      message: "Favorite added successfully",
      favorite
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Question is already in favorites"
      });
    }

    res.status(500).json({
      message: "Unable to add favorite"
    });
  }
};

// Remove a favorite
export const removeFavorite = async (req, res) => {
  try {
    const favorite = await Favorite.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!favorite) {
      return res.status(404).json({
        message: "Favorite not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Favorite removed successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: "Unable to remove favorite"
    });
  }
};
