
import dotenv from "dotenv";
import mongoose from "mongoose";

import connectDB from "./config/db.js";
import Question from "./models/Question.js";
import questions from "../src/data/questions.js";

dotenv.config();

const seedQuestions = async () => {
    try {
        // Connect to MongoDB
        await connectDB();

        // Insert questions without creating duplicates
        const operations = questions.map((item) => ({
            updateOne: {
                filter: {
                    subject: item.subject,
                    difficulty: item.difficulty,
                    question: item.question
                },
                update: {
                    $setOnInsert: item
                },
                upsert: true
            }
        }));

        const result = await Question.bulkWrite(operations);

        console.log("Questions imported successfully!");
        console.log(`New questions added: ${result.upsertedCount}`);
        console.log(`Total questions in file: ${questions.length}`);

    } catch (error) {
        console.error("Error importing questions:", error.message);
    } finally {
        await mongoose.disconnect();
        console.log("MongoDB connection closed.");
    }
};

seedQuestions();
