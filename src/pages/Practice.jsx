
import { useState, useEffect } from "react";
import { getQuestions, recordAttempt } from "../services/api";

function Practice() {
    const [questions, setQuestions] = useState([]);
    const [practiceQuestion, setPracticeQuestion] = useState(null);

    const [selectedSubject, setSelectedSubject] = useState("");
    const [selectedDifficulty, setSelectedDifficulty] = useState("");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [resultMessage, setResultMessage] = useState("");
    const [attemptRecorded, setAttemptRecorded] = useState(false);

    // Fetch questions from backend
    useEffect(() => {
        const fetchQuestions = async () => {
            try {
                setLoading(true);

                const data = await getQuestions();

                setQuestions(data);
                setError("");
            } catch (err) {
                console.error("Error loading practice questions:", err);
                setError("Unable to load questions. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchQuestions();
    }, []);

    // Generate Random Practice Question
    const generatePracticeQuestion = () => {
        const filteredQuestions = questions.filter((q) => {
            const subjectMatch =
                !selectedSubject || q.subject === selectedSubject;

            const difficultyMatch =
                !selectedDifficulty || q.difficulty === selectedDifficulty;

            return subjectMatch && difficultyMatch;
        });

        if (filteredQuestions.length === 0) {
            setPracticeQuestion(null);
            setError("No questions found for the selected filters.");
            setResultMessage("");
            return;
        }

        const randomQuestion =
            filteredQuestions[
                Math.floor(Math.random() * filteredQuestions.length)
            ];

        setPracticeQuestion(randomQuestion);
        setAttemptRecorded(false);
        setResultMessage("");
        setError("");
    };

    // Record user's practice result
    const handleAttempt = async (isCorrect) => {
        if (!practiceQuestion || submitting || attemptRecorded) return;

        try {
            setSubmitting(true);
            setError("");
            setResultMessage("");

            await recordAttempt(practiceQuestion._id, isCorrect);

            setAttemptRecorded(true);

            setResultMessage(
                isCorrect
                    ? "Great job! Your correct attempt has been recorded."
                    : "Your attempt has been recorded. Keep practising!"
            );

        } catch (err) {
            setError(err.message || "Unable to save your attempt.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen text-white">

            {/* Page Heading */}
            <div className="mb-10">
                <p className="text-purple-400 font-semibold mb-2">
                    IMPROVE YOUR SKILLS
                </p>

                <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
                    Practice Mode
                </h1>

                <p className="text-gray-400 text-lg mt-3">
                    Challenge yourself with random interview questions.
                </p>
            </div>

            {/* Practice Card */}
            <div className="max-w-4xl bg-[#11182B] border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl">

                <div className="flex items-center gap-4 mb-8">
                    <div className="bg-purple-500/20 p-4 rounded-2xl text-3xl">
                        🚀
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold">
                            Random Practice Session
                        </h2>

                        <p className="text-gray-400 mt-1">
                            Select your preferences and test your knowledge.
                        </p>
                    </div>
                </div>

                {loading && (
                    <p className="text-blue-300 mb-5">
                        Loading practice questions...
                    </p>
                )}

                {error && (
                    <p className="text-red-400 mb-5">
                        {error}
                    </p>
                )}

                {/* Subject and Difficulty Filters */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">

                    {/* Subject Dropdown */}
                    <div>
                        <label className="block text-gray-300 mb-2 font-medium">
                            Select Subject
                        </label>

                        <select
                            value={selectedSubject}
                            onChange={(e) => setSelectedSubject(e.target.value)}
                            className="w-full p-4 rounded-xl bg-[#1B243A] border border-white/10 text-white outline-none focus:border-purple-500 transition"
                        >
                            <option value="">All Subjects</option>
                            <option value="DSA">DSA</option>
                            <option value="DBMS">DBMS</option>
                            <option value="OS">Operating Systems</option>
                            <option value="CN">Computer Networks</option>
                            <option value="OOPs">OOPs</option>
                            <option value="Aptitude">Aptitude</option>
                        </select>
                    </div>

                    {/* Difficulty Dropdown */}
                    <div>
                        <label className="block text-gray-300 mb-2 font-medium">
                            Select Difficulty
                        </label>

                        <select
                            value={selectedDifficulty}
                            onChange={(e) => setSelectedDifficulty(e.target.value)}
                            className="w-full p-4 rounded-xl bg-[#1B243A] border border-white/10 text-white outline-none focus:border-purple-500 transition"
                        >
                            <option value="">All Difficulties</option>
                            <option value="Easy">Easy</option>
                            <option value="Medium">Medium</option>
                            <option value="Hard">Hard</option>
                        </select>
                    </div>

                </div>

                {/* Generate Button */}
                <button
                    onClick={generatePracticeQuestion}
                    disabled={loading || questions.length === 0 || submitting}
                    className="w-full md:w-auto bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4 rounded-xl text-lg font-bold hover:scale-105 transition duration-300 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    🚀 Generate Practice Question
                </button>

            </div>

            {/* Question Card */}
            <div className="mt-8 max-w-4xl bg-gradient-to-br from-[#17213B] to-[#21183D] border border-purple-500/20 p-8 md:p-10 rounded-3xl shadow-xl">

                <p className="text-purple-400 font-semibold mb-5">
                    PRACTICE QUESTION
                </p>

                {practiceQuestion ? (
                    <>
                        <div className="flex flex-wrap gap-3 mb-5">
                            <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-sm">
                                {practiceQuestion.subject}
                            </span>

                            <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm">
                                {practiceQuestion.difficulty}
                            </span>
                        </div>

                        <h2 className="text-2xl md:text-3xl font-semibold leading-relaxed">
                            {practiceQuestion.question}
                        </h2>

                        {/* Result Buttons */}
                        <div className="mt-8 flex flex-col sm:flex-row gap-4">

                            <button
                                onClick={() => handleAttempt(true)}
                                disabled={submitting || attemptRecorded}
                                className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                ✓ I Solved It
                            </button>

                            <button
                                onClick={() => handleAttempt(false)}
                                disabled={submitting || attemptRecorded}
                                className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                ✕ I Couldn't Solve It
                            </button>

                        </div>

                        {submitting && (
                            <p className="text-blue-300 mt-5">
                                Saving your result...
                            </p>
                        )}

                        {resultMessage && (
                            <p className="text-green-400 mt-5">
                                {resultMessage}
                            </p>
                        )}

                    </>
                ) : (
                    <h2 className="text-xl text-gray-400">
                        Your practice question will appear here. Click Generate Practice Question to begin.
                    </h2>
                )}

            </div>

            {/* Tips Section */}
            <div className="mt-10">
                <h2 className="text-2xl font-bold mb-6">
                    Tips for Better Preparation
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                    <div className="bg-[#11182B] border border-white/10 p-6 rounded-2xl hover:border-blue-500/40 transition">
                        <h3 className="text-xl font-bold mb-3 text-blue-400">
                            💡 Think First
                        </h3>

                        <p className="text-gray-400 leading-relaxed">
                            Try solving questions without looking at your notes.
                        </p>
                    </div>

                    <div className="bg-[#11182B] border border-white/10 p-6 rounded-2xl hover:border-purple-500/40 transition">
                        <h3 className="text-xl font-bold mb-3 text-purple-400">
                            ⚡ Explain Clearly
                        </h3>

                        <p className="text-gray-400 leading-relaxed">
                            Focus on explaining your approach and reasoning.
                        </p>
                    </div>

                    <div className="bg-[#11182B] border border-white/10 p-6 rounded-2xl hover:border-pink-500/40 transition">
                        <h3 className="text-xl font-bold mb-3 text-pink-400">
                            🎯 Stay Consistent
                        </h3>

                        <p className="text-gray-400 leading-relaxed">
                            Practice regularly to improve your confidence.
                        </p>
                    </div>

                </div>
            </div>

        </div>
    );
}

export default Practice;
