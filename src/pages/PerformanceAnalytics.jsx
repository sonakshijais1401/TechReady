
import { useEffect, useState } from "react";
import { getAnalytics } from "../services/api";

import {
    FaChartLine,
    FaBullseye,
    FaCheckCircle,
    FaTimesCircle,
    FaBookOpen,
    FaTrophy,
    FaCalendarAlt
} from "react-icons/fa";

function PerformanceAnalytics() {
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        loadAnalytics();
    }, []);

    const loadAnalytics = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getAnalytics();
            setAnalytics(data);
        } catch (err) {
            setError(err.message || "Unable to load analytics");
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="text-center text-white py-20">
                Loading your performance...
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center text-red-400 py-20">
                {error}
                <button
                    onClick={loadAnalytics}
                    className="block mx-auto mt-4 bg-purple-600 px-5 py-2 rounded-lg"
                >
                    Try Again
                </button>
            </div>
        );
    }

    const stats = [
        {
            title: "Total Attempts",
            value: analytics.totalAttempts,
            icon: FaBookOpen,
            color: "text-purple-400"
        },
        {
            title: "Correct Attempts",
            value: analytics.correctAttempts,
            icon: FaCheckCircle,
            color: "text-green-400"
        },
        {
            title: "Incorrect Attempts",
            value: analytics.incorrectAttempts,
            icon: FaTimesCircle,
            color: "text-red-400"
        },
        {
            title: "Overall Accuracy",
            value: `${analytics.accuracy}%`,
            icon: FaBullseye,
            color: "text-blue-400"
        }
    ];

    // Daily progress chart data
    const dailyProgress = analytics.dailyProgress || [];

    const maxAttempts = Math.max(
        ...dailyProgress.map((day) => day.total),
        1
    );

    return (
        <div className="text-white space-y-8">

            {/* Heading */}
            <div>
                <p className="text-purple-400 font-semibold mb-2">
                    YOUR PROGRESS
                </p>

                <h1 className="text-3xl font-bold">
                    Performance Analytics
                </h1>

                <p className="text-gray-400 mt-2">
                    Track your practice performance and identify areas to improve.
                </p>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.title}
                            className="bg-[#151A30] border border-gray-800 rounded-2xl p-6"
                        >
                            <Icon className={`${stat.color} text-2xl mb-4`} />

                            <p className="text-gray-400 text-sm">
                                {stat.title}
                            </p>

                            <h2 className="text-3xl font-bold mt-2">
                                {stat.value}
                            </h2>
                        </div>
                    );
                })}
            </div>

            {/* 7-Day Practice Progress Chart */}
            <div className="bg-[#151A30] border border-gray-800 rounded-2xl p-7">
                <div className="flex items-center gap-3 mb-3">
                    <FaCalendarAlt className="text-purple-400 text-xl" />

                    <h2 className="text-xl font-bold">
                        7-Day Practice Progress
                    </h2>
                </div>

                <p className="text-gray-400 text-sm mb-8">
                    Track your daily correct and incorrect attempts.
                </p>

                {dailyProgress.length === 0 ? (
                    <p className="text-gray-400 text-center py-10">
                        No daily progress data available yet.
                    </p>
                ) : (
                    <>
                        <div className="flex flex-wrap gap-5 mb-6 text-sm">
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded bg-green-500"></span>
                                Correct
                            </div>

                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded bg-red-500"></span>
                                Incorrect
                            </div>
                        </div>

                        <div className="grid grid-cols-7 gap-2 sm:gap-5">
                            {dailyProgress.map((day) => {
                                const correctHeight =
                                    (day.correct / maxAttempts) * 100;

                                const incorrectHeight =
                                    (day.incorrect / maxAttempts) * 100;

                                const dayName = new Date(
                                    `${day.date}T00:00:00Z`
                                ).toLocaleDateString("en-US", {
                                    weekday: "short",
                                    timeZone: "UTC"
                                });

                                return (
                                    <div
                                        key={day.date}
                                        className="flex flex-col items-center"
                                    >
                                        <p className="text-xs text-gray-400 mb-2">
                                            {day.total}
                                        </p>

                                        <div className="w-full max-w-12 h-40 bg-[#0D1225] rounded-lg flex flex-col justify-end overflow-hidden">
                                            {day.total > 0 && (
                                                <>
                                                    <div
                                                        className="bg-red-500 w-full transition-all"
                                                        style={{
                                                            height: `${incorrectHeight}%`
                                                        }}
                                                        title={`Incorrect: ${day.incorrect}`}
                                                    />

                                                    <div
                                                        className="bg-green-500 w-full transition-all"
                                                        style={{
                                                            height: `${correctHeight}%`
                                                        }}
                                                        title={`Correct: ${day.correct}`}
                                                    />
                                                </>
                                            )}
                                        </div>

                                        <p className="text-xs sm:text-sm text-gray-400 mt-3">
                                            {dayName}
                                        </p>

                                        <p className="text-xs text-purple-400 mt-1">
                                            {day.accuracy}%
                                        </p>
                                    </div>
                                );
                            })}
                        </div>

                        <p className="text-xs text-gray-500 mt-5 text-center">
                            Numbers above the bars represent total attempts.
                            Percentages below represent daily accuracy.
                        </p>
                    </>
                )}
            </div>

            {/* Subject Performance */}
            <div className="bg-[#151A30] border border-gray-800 rounded-2xl p-7">
                <div className="flex items-center gap-3 mb-6">
                    <FaChartLine className="text-purple-400 text-xl" />

                    <h2 className="text-xl font-bold">
                        Subject-wise Performance
                    </h2>
                </div>

                <div className="space-y-6">
                    {analytics.subjectPerformance.map((item) => (
                        <div key={item.subject}>
                            <div className="flex justify-between mb-2">
                                <span className="font-medium">
                                    {item.subject}
                                </span>

                                <span className="text-gray-400 text-sm">
                                    {item.correct}/{item.total} correct
                                    ({item.accuracy}%)
                                </span>
                            </div>

                            <div className="w-full bg-gray-700 rounded-full h-3">
                                <div
                                    className="bg-purple-500 h-3 rounded-full transition-all"
                                    style={{
                                        width: `${item.accuracy}%`
                                    }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Difficulty Performance */}
            <div className="bg-[#151A30] border border-gray-800 rounded-2xl p-7">
                <div className="flex items-center gap-3 mb-6">
                    <FaTrophy className="text-yellow-400 text-xl" />

                    <h2 className="text-xl font-bold">
                        Difficulty-wise Performance
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {analytics.difficultyPerformance.map((item) => (
                        <div
                            key={item.difficulty}
                            className="bg-[#0D1225] rounded-xl p-5"
                        >
                            <h3 className="font-semibold text-lg">
                                {item.difficulty}
                            </h3>

                            <p className="text-gray-400 mt-3 text-sm">
                                Total Attempts: {item.total}
                            </p>

                            <p className="text-green-400 mt-2 text-sm">
                                Correct: {item.correct}
                            </p>

                            <p className="text-red-400 mt-1 text-sm">
                                Incorrect: {item.incorrect}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-[#151A30] border border-gray-800 rounded-2xl p-7">
                <h2 className="text-xl font-bold mb-6">
                    Recent Activity
                </h2>

                {analytics.recentActivity.length === 0 ? (
                    <p className="text-gray-400">
                        No practice activity recorded yet.
                    </p>
                ) : (
                    <div className="space-y-4">
                        {analytics.recentActivity.map((item) => (
                            <div
                                key={item._id}
                                className="border-b border-gray-800 pb-4 flex flex-col sm:flex-row sm:justify-between gap-3"
                            >
                                <div>
                                    <p className="font-medium">
                                        {item.question?.question || "Question"}
                                    </p>

                                    <p className="text-sm text-gray-400 mt-1">
                                        {item.subject} • {item.difficulty}
                                    </p>

                                    <p className="text-xs text-gray-500 mt-1">
                                        {new Date(item.attemptedAt).toLocaleString()}
                                    </p>
                                </div>

                                <span className={
                                    item.isCorrect
                                        ? "text-green-400 text-sm"
                                        : "text-red-400 text-sm"
                                }>
                                    {item.isCorrect ? "Correct" : "Incorrect"}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </div>

        </div>
    );
}

export default PerformanceAnalytics;

