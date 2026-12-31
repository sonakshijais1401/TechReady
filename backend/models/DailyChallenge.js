
import mongoose from "mongoose";

const dailyChallengeSchema = new mongoose.Schema(
  {
    challengeDate: {
      type: String,
      required: true,
      unique: true
    },

    question: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Question",
      required: true
    }
  },
  {
    timestamps: true
  }
);

const DailyChallenge = mongoose.model(
  "DailyChallenge",
  dailyChallengeSchema
);

export default DailyChallenge;
