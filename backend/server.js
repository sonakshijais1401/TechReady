
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import questionRoutes from "./routes/questionRoutes.js";
import favoriteRoutes from "./routes/favoriteRoutes.js";
import dailyChallengeRoutes from "./routes/dailyChallengeRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";

dotenv.config();

const app = express();

app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://YOUR-FRONTEND-URL.onrender.com"
    ]
}));

app.use(express.json());

// Basic health check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "TechReady backend is running!"
    });
});

app.use("/api/auth", authRoutes);
app.use("/api/questions", questionRoutes);
app.use("/api/favorites", favoriteRoutes);
app.use("/api/daily-challenge", dailyChallengeRoutes);
app.use("/api/analytics", analyticsRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Backend server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
};

startServer();
