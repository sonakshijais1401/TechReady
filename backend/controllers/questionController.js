
import Question from "../models/Question.js";

// GET ALL QUESTIONS
export const getQuestions = async (req, res) => {
    try {
        const { subject, difficulty } = req.query;

        const filter = {};

        if (subject) {
            filter.subject = subject;
        }

        if (difficulty) {
            filter.difficulty = difficulty;
        }

        const questions = await Question.find(filter);

        return res.status(200).json({
            success: true,
            count: questions.length,
            questions
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch questions.",
            error: error.message
        });
    }
};

// GET QUESTION BY ID
export const getQuestionById = async (req, res) => {
    try {
        const question = await Question.findById(req.params.id);

        if (!question) {
            return res.status(404).json({
                message: "Question not found."
            });
        }

        return res.status(200).json({
            success: true,
            question
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch question.",
            error: error.message
        });
    }
};
