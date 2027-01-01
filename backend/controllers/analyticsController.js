

import QuestionAttempt from "../models/QuestionAttempt.js";
import Question from "../models/Question.js";

// Save a question attempt
export const recordAttempt = async (req, res) => {
    try {
        const { questionId, isCorrect } = req.body;

        if (!questionId || typeof isCorrect !== "boolean") {
            return res.status(400).json({
                success: false,
                message: "Question ID and result are required"
            });
        }

        const question = await Question.findById(questionId);

        if (!question) {
            return res.status(404).json({
                success: false,
                message: "Question not found"
            });
        }

        const attempt = await QuestionAttempt.create({
            user: req.user._id,
            question: question._id,
            subject: question.subject,
            difficulty: question.difficulty,
            isCorrect
        });

        res.status(201).json({
            success: true,
            message: "Question attempt saved successfully",
            attempt
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get user's performance analytics
export const getAnalytics = async (req, res) => {
    try {
        const attempts = await QuestionAttempt.find({
            user: req.user._id
        })
            .populate("question", "question")
            .sort({ attemptedAt: -1 });

        const totalAttempts = attempts.length;

        const correctAttempts = attempts.filter(
            (attempt) => attempt.isCorrect
        ).length;

        const incorrectAttempts = totalAttempts - correctAttempts;

        const accuracy = totalAttempts === 0
            ? 0
            : Math.round((correctAttempts / totalAttempts) * 100);

        // Subject-wise performance
        const subjects = ["DSA", "OS", "DBMS", "CN","OOPs",
    "Aptitude"];

        const subjectPerformance = subjects.map((subject) => {
            const subjectAttempts = attempts.filter(
                (attempt) => attempt.subject === subject
            );

            const correct = subjectAttempts.filter(
                (attempt) => attempt.isCorrect
            ).length;

            return {
                subject,
                total: subjectAttempts.length,
                correct,
                incorrect: subjectAttempts.length - correct,
                accuracy: subjectAttempts.length === 0
                    ? 0
                    : Math.round(
                        (correct / subjectAttempts.length) * 100
                    )
            };
        });

        // Difficulty-wise performance
        const difficulties = ["Easy", "Medium", "Hard"];

        const difficultyPerformance = difficulties.map((difficulty) => {
            const difficultyAttempts = attempts.filter(
                (attempt) => attempt.difficulty === difficulty
            );

            const correct = difficultyAttempts.filter(
                (attempt) => attempt.isCorrect
            ).length;

            return {
                difficulty,
                total: difficultyAttempts.length,
                correct,
                incorrect: difficultyAttempts.length - correct
            };
        });

        // Daily performance for the last 7 days
        const dailyProgress = [];

        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setUTCHours(0, 0, 0, 0);
            date.setUTCDate(date.getUTCDate() - i);

            const dateString = date.toISOString().split("T")[0];

            const dayAttempts = attempts.filter((attempt) => {
                return attempt.attemptedAt
                    .toISOString()
                    .split("T")[0] === dateString;
            });

            const dayCorrect = dayAttempts.filter(
                (attempt) => attempt.isCorrect
            ).length;

            const dayTotal = dayAttempts.length;

            dailyProgress.push({
                date: dateString,
                total: dayTotal,
                correct: dayCorrect,
                incorrect: dayTotal - dayCorrect,
                accuracy: dayTotal === 0
                    ? 0
                    : Math.round((dayCorrect / dayTotal) * 100)
            });
        }

        // Recent activity
        const recentActivity = attempts.slice(0, 10);

        res.status(200).json({
            success: true,
            totalAttempts,
            correctAttempts,
            incorrectAttempts,
            accuracy,
            subjectPerformance,
            difficultyPerformance,
            dailyProgress,
            recentActivity
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

