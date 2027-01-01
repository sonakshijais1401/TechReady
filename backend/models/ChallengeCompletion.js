
import mongoose from "mongoose";

const challengeCompletionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    challenge: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "DailyChallenge",
      required: true
    },

    completedAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

// A user can complete a particular daily challenge only once.
challengeCompletionSchema.index(
  { user: 1, challenge: 1 },
  { unique: true }
);

const ChallengeCompletion = mongoose.model(
  "ChallengeCompletion",
  challengeCompletionSchema
);

export default ChallengeCompletion;
