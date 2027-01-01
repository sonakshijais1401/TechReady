
import mongoose from "mongoose";

const favoriteSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    question: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
);

// Prevent duplicate favorites for the same user
favoriteSchema.index(
  { user: 1, question: 1 },
  { unique: true }
);

const Favorite = mongoose.model("Favorite", favoriteSchema);

export default Favorite;
