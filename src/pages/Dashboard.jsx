
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getQuestions, getFavorites } from "../services/api";
import { useAuth } from "../context/AuthContext";

import {
  FaBookOpen,
  FaHeart,
  FaPlayCircle,
  FaCalendarCheck,
  FaChartLine,
  FaArrowRight
} from "react-icons/fa";

function Dashboard() {
  const { user } = useAuth();

  const [questionCount, setQuestionCount] = useState(0);
  const [favoriteCount, setFavoriteCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const questions = await getQuestions();
        setQuestionCount(questions.length);

        if (user) {
          const favorites = await getFavorites();
          setFavoriteCount(favorites.length);
        }
      } catch (error) {
        console.error("Dashboard loading error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user]);

  const stats = [
    {
      title: "Available Questions",
      value: loading ? "..." : questionCount,
      icon: FaBookOpen,
      color: "text-blue-400",
      bg: "bg-blue-500/10"
    },
    {
      title: "Saved Favorites",
      value: loading ? "..." : favoriteCount,
      icon: FaHeart,
      color: "text-pink-400",
      bg: "bg-pink-500/10"
    },
    {
      title: "Subjects",
      value: "6",
      icon: FaChartLine,
      color: "text-purple-400",
      bg: "bg-purple-500/10"
    }
  ];

  return (
    <div className="text-white">

      {/* Welcome Section */}
      <div className="mb-10">
        <p className="text-purple-400 font-semibold mb-2">
          YOUR PREPARATION OVERVIEW
        </p>

        <h1 className="text-4xl md:text-5xl font-extrabold">
          Welcome back,{" "}
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
            {user?.name || "Learner"}!
          </span>
        </h1>

        <p className="text-gray-400 text-lg mt-3">
          Every question you practice brings you closer to your dream job.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 mb-12">

        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="bg-[#11182B] border border-white/10 rounded-2xl p-6 hover:border-purple-500/40 transition duration-300"
            >
              <div className="flex items-center justify-between mb-5">
                <p className="text-gray-400 font-medium">
                  {stat.title}
                </p>

                <div className={`${stat.bg} ${stat.color} p-3 rounded-xl`}>
                  <Icon className="text-xl" />
                </div>
              </div>

              <h2 className="text-4xl font-bold">
                {stat.value}
              </h2>
            </div>
          );
        })}

      </div>

      {/* Quick Actions */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-6">
          Continue Your Preparation
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Question Bank */}
          <Link
            to="/questions"
            className="group bg-gradient-to-br from-blue-600/20 to-blue-900/20 border border-blue-500/20 rounded-3xl p-7 hover:border-blue-400/60 transition duration-300"
          >
            <div className="flex justify-between items-center mb-6">
              <div className="bg-blue-500/20 text-blue-400 p-4 rounded-2xl text-2xl">
                <FaBookOpen />
              </div>

              <FaArrowRight className="text-gray-400 group-hover:text-blue-400 group-hover:translate-x-2 transition" />
            </div>

            <h3 className="text-2xl font-bold mb-3">
              Explore Question Bank
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Explore 500 interview questions across six subjects and different difficulty levels.
            </p>
          </Link>

          {/* Practice */}
          <Link
            to="/practice"
            className="group bg-gradient-to-br from-purple-600/20 to-purple-900/20 border border-purple-500/20 rounded-3xl p-7 hover:border-purple-400/60 transition duration-300"
          >
            <div className="flex justify-between items-center mb-6">
              <div className="bg-purple-500/20 text-purple-400 p-4 rounded-2xl text-2xl">
                <FaPlayCircle />
              </div>

              <FaArrowRight className="text-gray-400 group-hover:text-purple-400 group-hover:translate-x-2 transition" />
            </div>

            <h3 className="text-2xl font-bold mb-3">
              Start Practicing
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Select your preferred subject and difficulty and test your knowledge.
            </p>
          </Link>

          {/* Favorites */}
          <Link
            to="/favorites"
            className="group bg-gradient-to-br from-pink-600/20 to-pink-900/20 border border-pink-500/20 rounded-3xl p-7 hover:border-pink-400/60 transition duration-300"
          >
            <div className="flex justify-between items-center mb-6">
              <div className="bg-pink-500/20 text-pink-400 p-4 rounded-2xl text-2xl">
                <FaHeart />
              </div>

              <FaArrowRight className="text-gray-400 group-hover:text-pink-400 group-hover:translate-x-2 transition" />
            </div>

            <h3 className="text-2xl font-bold mb-3">
              Saved Favorites
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Revisit your saved interview questions whenever you want.
            </p>
          </Link>

          {/* Daily Challenge */}
          <Link
            to="/daily-challenge"
            className="group bg-gradient-to-br from-green-600/20 to-green-900/20 border border-green-500/20 rounded-3xl p-7 hover:border-green-400/60 transition duration-300"
          >
            <div className="flex justify-between items-center mb-6">
              <div className="bg-green-500/20 text-green-400 p-4 rounded-2xl text-2xl">
                <FaCalendarCheck />
              </div>

              <FaArrowRight className="text-gray-400 group-hover:text-green-400 group-hover:translate-x-2 transition" />
            </div>

            <h3 className="text-2xl font-bold mb-3">
              Daily Challenge
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Solve a new interview question every day and build your preparation streak.
            </p>
          </Link>

          {/* Performance Analytics */}
          <Link
            to="/analytics"
            className="group bg-gradient-to-br from-orange-600/20 to-orange-900/20 border border-orange-500/20 rounded-3xl p-7 hover:border-orange-400/60 transition duration-300"
          >
            <div className="flex justify-between items-center mb-6">
              <div className="bg-orange-500/20 text-orange-400 p-4 rounded-2xl text-2xl">
                <FaChartLine />
              </div>

              <FaArrowRight className="text-gray-400 group-hover:text-orange-400 group-hover:translate-x-2 transition" />
            </div>

            <h3 className="text-2xl font-bold mb-3">
              Performance Analytics
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Track your practice activity, accuracy and subject-wise performance.
            </p>
          </Link>

        </div>
      </div>

    </div>
  );
}

export default Dashboard;
