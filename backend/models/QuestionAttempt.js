
import mongoose from "mongoose";

const questionAttemptSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        question: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Question",
            required: true
        },

        subject: {
            type: String,
            required: true
        },

        difficulty: {
            type: String,
            required: true
        },

        isCorrect: {
            type: Boolean,
            required: true
        },

        attemptedAt: {
            type: Date,
            default: Date.now
        }
    },
    { timestamps: true }
);

const QuestionAttempt = mongoose.model(
    "QuestionAttempt",
    questionAttemptSchema
);

export default QuestionAttempt;
