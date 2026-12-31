
import { useEffect, useState } from "react";
import {
    getTodayChallenge,
    completeTodayChallenge,
    getChallengeHistory
} from "../services/api";

import {
    FaCalendarCheck,
    FaFire,
    FaTrophy,
    FaCheckCircle,
    FaClock,
    FaHistory
} from "react-icons/fa";

function DailyChallenge() {
    const [challenge, setChallenge] = useState(null);
    const [completed, setCompleted] = useState(false);
    const [currentStreak, setCurrentStreak] = useState(0);
    const [totalCompleted, setTotalCompleted] = useState(0);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        loadChallenge();
    }, []);

    const loadChallenge = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getTodayChallenge();

            setChallenge(data.challenge);
            setCompleted(data.completed);
            setCurrentStreak(data.currentStreak);
            setTotalCompleted(data.totalCompleted);

            const historyData = await getChallengeHistory();
            setHistory(historyData);

        } catch (err) {
            setError(err.message || "Unable to load daily challenge");
        } finally {
            setLoading(false);
        }
    };

    const handleComplete = async () => {
        try {
            setSubmitting(true);

            await completeTodayChallenge();

            setCompleted(true);
            setCurrentStreak((previous) => previous + 1);
            setTotalCompleted((previous) => previous + 1);

            const historyData = await getChallengeHistory();
            setHistory(historyData);

        } catch (err) {
            setError(err.message || "Unable to complete challenge");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="text-center text-white py-20">
                Loading Daily Challenge...
            </div>
        );
    }

    if (error && !challenge) {
        return (
            <div className="text-red-400 text-center py-20">
                {error}
            </div>
        );
    }

    return (
        <div className="text-white space-y-8">

            {/* Page Heading */}
            <div>
                <p className="text-purple-400 font-semibold mb-2">
                    DAILY PRACTICE
                </p>

                <h1 className="text-3xl font-bold">
                    Daily Challenge
                </h1>

                <p className="text-gray-400 mt-2">
                    Solve one question every day and build your consistency.
                </p>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                <div className="bg-[#151A30] p-6 rounded-2xl border border-gray-800">
                    <FaFire className="text-orange-400 text-2xl mb-3" />
                    <p className="text-gray-400 text-sm">Current Streak</p>
                    <h2 className="text-3xl font-bold mt-1">
                        {currentStreak} Days
                    </h2>
                </div>

                <div className="bg-[#151A30] p-6 rounded-2xl border border-gray-800">
                    <FaTrophy className="text-yellow-400 text-2xl mb-3" />
                    <p className="text-gray-400 text-sm">Challenges Completed</p>
                    <h2 className="text-3xl font-bold mt-1">
                        {totalCompleted}
                    </h2>
                </div>

                <div className="bg-[#151A30] p-6 rounded-2xl border border-gray-800">
                    <FaCalendarCheck className="text-purple-400 text-2xl mb-3" />
                    <p className="text-gray-400 text-sm">Today's Status</p>
                    <h2 className="text-xl font-bold mt-2">
                        {completed ? "Completed" : "Pending"}
                    </h2>
                </div>

            </div>

            {/* Today's Question */}
            <div className="bg-[#151A30] rounded-2xl p-8 border border-gray-800">

                <div className="flex items-center gap-2 text-purple-400 mb-5">
                    <FaCalendarCheck />
                    <span className="font-semibold">Today's Question</span>
                </div>

                {challenge?.question && (
                    <>
                        <div className="flex flex-wrap gap-3 mb-5">
                            <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-sm">
                                {challenge.question.subject}
                            </span>

                            <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm">
                                {challenge.question.difficulty}
                            </span>
                        </div>

                        <h2 className="text-xl font-semibold leading-relaxed">
                            {challenge.question.question}
                        </h2>

                        <button
                            onClick={handleComplete}
                            disabled={completed || submitting}
                            className={`mt-8 px-6 py-3 rounded-xl font-semibold flex items-center gap-2 ${
                                completed
                                    ? "bg-green-600/20 text-green-400 cursor-not-allowed"
                                    : "bg-purple-600 hover:bg-purple-700 text-white"
                            }`}
                        >
                            <FaCheckCircle />

                            {completed
                                ? "Challenge Completed"
                                : submitting
                                ? "Saving..."
                                : "Mark as Completed"}
                        </button>
                    </>
                )}

            </div>

            {/* Challenge History */}
            <div className="bg-[#151A30] rounded-2xl p-8 border border-gray-800">

                <div className="flex items-center gap-3 mb-6">
                    <FaHistory className="text-purple-400 text-xl" />
                    <h2 className="text-xl font-bold">
                        Challenge History
                    </h2>
                </div>

                {history.length === 0 ? (
                    <p className="text-gray-400">
                        No completed challenges yet.
                    </p>
                ) : (
                    <div className="space-y-4">
                        {history.map((item) => (
                            <div
                                key={item._id}
                                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-800 pb-4"
                            >
                                <div>
                                    <p className="font-medium">
                                        {item.challenge?.question?.question ||
                                            "Daily Challenge"}
                                    </p>

                                    <p className="text-sm text-gray-400 mt-1">
                                        {item.challenge?.challengeDate}
                                    </p>
                                </div>

                                <span className="text-green-400 text-sm flex items-center gap-2">
                                    <FaCheckCircle />
                                    Completed
                                </span>
                            </div>
                        ))}
                    </div>
                )}

            </div>

        </div>
    );
}

export default DailyChallenge;
