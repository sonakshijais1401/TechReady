
import { useState, useEffect } from "react";
import { getQuestions, addFavorite } from "../services/api";

function Home() {
  const [questions, setQuestions] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState("");
  const [currentQuestion, setCurrentQuestion] = useState("");
  const [timeLeft, setTimeLeft] = useState(30);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [favoriteMessage, setFavoriteMessage] = useState("");
  const [savingFavorite, setSavingFavorite] = useState(false);

  // Fetch questions from backend
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        setLoading(true);

        const data = await getQuestions();

        setQuestions(data);
        setError("");
      } catch (err) {
        setError("Unable to load questions. Please try again.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  // Generate Question
  const generateQuestion = () => {
    setFavoriteMessage("");

    if (loading) return;

    if (error) {
      setCurrentQuestion("Unable to load questions. Please try again.");
      return;
    }

    if (!selectedSubject || !selectedDifficulty) {
      setCurrentQuestion("Please select subject and difficulty");
      return;
    }

    const filteredQuestions = questions.filter(
      (q) =>
        q.subject === selectedSubject &&
        q.difficulty === selectedDifficulty &&
        q.question.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (filteredQuestions.length > 0) {
      const randomQuestion =
        filteredQuestions[
          Math.floor(Math.random() * filteredQuestions.length)
        ];

      setCurrentQuestion(randomQuestion.question);
      setTimeLeft(30);
    } else {
      setCurrentQuestion("No questions found");
    }
  };

  // Timer Logic
  useEffect(() => {
    if (
      !currentQuestion ||
      currentQuestion === "No questions found" ||
      currentQuestion === "Please select subject and difficulty" ||
      currentQuestion === "Unable to load questions. Please try again."
    ) {
      return;
    }

    if (timeLeft === 0) {
      generateQuestion();
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, currentQuestion]);

  // Save Favorite to MongoDB
  const saveFavorite = async () => {
    if (
      !currentQuestion ||
      currentQuestion === "No questions found" ||
      currentQuestion === "Please select subject and difficulty" ||
      currentQuestion === "Unable to load questions. Please try again."
    ) {
      return;
    }

    try {
      setSavingFavorite(true);
      setFavoriteMessage("");

      await addFavorite(currentQuestion);

      setFavoriteMessage("⭐ Question added to favorites!");
    } catch (error) {
      if (error.message === "Question is already in favorites") {
        setFavoriteMessage("This question is already in your favorites!");
      } else {
        setFavoriteMessage(error.message || "Unable to save favorite.");
      }
    } finally {
      setSavingFavorite(false);
    }
  };

  return (
    <div className="min-h-screen text-white">

      {/* Page Heading */}
      <div className="mb-10">
        <p className="text-purple-400 font-semibold mb-2">
          YOUR LEARNING SPACE
        </p>

        <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
          Interview Randomizer
        </h1>

        <p className="text-gray-400 mt-3 text-lg">
          Practice smarter. Prepare better. Crack your next interview.
        </p>
      </div>

      {/* Loading and Error Messages */}
      {loading && (
        <p className="text-xl mb-6 text-blue-300">
          Loading questions...
        </p>
      )}

      {error && (
        <p className="text-red-400 text-lg mb-6">
          {error}
        </p>
      )}

      {/* Question Generator Card */}
      <div className="max-w-4xl bg-[#11182B] border border-white/10 rounded-3xl p-6 md:p-10 shadow-2xl">

        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2">
            Generate Your Question
          </h2>

          <p className="text-gray-400">
            Choose a subject and difficulty level to get started.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <label className="block text-gray-300 mb-2 font-medium">
            Search Questions
          </label>

          <input
            type="text"
            placeholder="Search for a question..."
            className="w-full p-4 rounded-xl bg-[#1B243A] border border-white/10 text-white placeholder-gray-500 outline-none focus:border-purple-500 transition"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Dropdowns */}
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
              <option value="">Select Subject</option>
              <option value="DSA">DSA</option>
              <option value="OS">Operating Systems</option>
              <option value="DBMS">DBMS</option>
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
              <option value="">Select Difficulty</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

        </div>

        {/* Generate Button */}
        <button
          onClick={generateQuestion}
          disabled={loading}
          className="w-full md:w-auto bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4 rounded-xl text-lg font-bold hover:scale-105 hover:shadow-lg hover:shadow-purple-500/20 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Generate Question
        </button>

      </div>

      {/* Timer */}
      {currentQuestion &&
        currentQuestion !== "No questions found" &&
        currentQuestion !== "Please select subject and difficulty" &&
        currentQuestion !== "Unable to load questions. Please try again." && (
          <div className="mt-8 inline-flex items-center gap-3 bg-purple-500/10 border border-purple-500/30 px-6 py-3 rounded-xl">
            <span className="text-purple-300 text-xl">⏱</span>

            <span className="text-xl font-bold">
              Time Left: {timeLeft}s
            </span>
          </div>
        )}

      {/* Question Card */}
      <div className="mt-8 max-w-4xl bg-gradient-to-br from-[#17213B] to-[#21183D] border border-purple-500/20 p-8 md:p-10 rounded-3xl shadow-xl">

        <p className="text-purple-400 font-semibold mb-5">
          YOUR INTERVIEW QUESTION
        </p>

        <h2 className="text-2xl md:text-3xl font-semibold leading-relaxed">
          {currentQuestion || "Your question will appear here. Generate a question to begin your practice."}
        </h2>

        {/* Save Favorite Button */}
        {currentQuestion &&
          currentQuestion !== "No questions found" &&
          currentQuestion !== "Please select subject and difficulty" &&
          currentQuestion !== "Unable to load questions. Please try again." && (
            <button
              onClick={saveFavorite}
              disabled={savingFavorite}
              className="mt-8 bg-gradient-to-r from-pink-500 to-purple-600 px-6 py-3 rounded-xl font-bold hover:scale-105 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {savingFavorite ? "Saving..." : "♥ Save to Favorites"}
            </button>
          )}

        {/* Favorite Message */}
        {favoriteMessage && (
          <p className="mt-4 text-yellow-300">
            {favoriteMessage}
          </p>
        )}

      </div>

    </div>
  );
}

export default Home;
