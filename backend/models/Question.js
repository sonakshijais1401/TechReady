
import mongoose from "mongoose";

const questionSchema = new mongoose.Schema(
    {
        subject: {
            type: String,
            required: true,
            enum: [
                "DSA",
                "OS",
                "DBMS",
                "CN",
                "OOPs",
                "Aptitude",
                "Programming"
            ]
        },

        difficulty: {
            type: String,
            required: true,
            enum: ["Easy", "Medium", "Hard"]
        },

        question: {
            type: String,
            required: true,
            trim: true
        }
    },
    {
        timestamps: true
    }
);

const Question = mongoose.model("Question", questionSchema);

export default Question;

