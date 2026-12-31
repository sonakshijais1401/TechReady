
import { useEffect, useState } from "react";

import {
  getFavorites,
  removeFavorite
} from "../services/api";

function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch favorites from MongoDB
  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        setLoading(true);

        const data = await getFavorites();

        setFavorites(data);
        setError("");
      } catch (err) {
        setError(err.message || "Unable to load favorites.");
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, []);

  // Remove Favorite from MongoDB
  const handleRemoveFavorite = async (favoriteId) => {
    try {
      await removeFavorite(favoriteId);

      setFavorites((prevFavorites) =>
        prevFavorites.filter((fav) => fav._id !== favoriteId)
      );
    } catch (err) {
      setError(err.message || "Unable to remove favorite.");
    }
  };

  return (
    <div className="min-h-screen text-white">

      {/* Page Heading */}
      <div className="mb-10">
        <p className="text-purple-400 font-semibold mb-2">
          YOUR SAVED COLLECTION
        </p>

        <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
          Favorite Questions
        </h1>

        <p className="text-gray-400 text-lg mt-3">
          Keep your important interview questions in one place.
        </p>
      </div>

      {/* Favorites Count */}
      {!loading && !error && (
        <div className="mb-8 bg-[#11182B] border border-white/10 rounded-2xl p-5 inline-flex items-center gap-4">
          <div className="bg-pink-500/20 text-pink-400 p-3 rounded-xl text-2xl">
            ♥
          </div>

          <div>
            <p className="text-gray-400 text-sm">
              Saved Questions
            </p>

            <h2 className="text-2xl font-bold">
              {favorites.length}
            </h2>
          </div>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="bg-[#11182B] border border-white/10 rounded-2xl p-10 text-center">
          <p className="text-xl text-blue-300">
            Loading your favorite questions...
          </p>
        </div>
      )}

      {/* Error Message */}
      {!loading && error && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-6">
          <p className="text-red-400 text-lg">
            {error}
          </p>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && favorites.length === 0 && (
        <div className="bg-[#11182B] border border-white/10 rounded-3xl p-12 text-center max-w-3xl">
          <div className="text-5xl mb-5">
            💜
          </div>

          <h2 className="text-2xl font-bold mb-3">
            No favorite questions yet
          </h2>

          <p className="text-gray-400">
            Visit the Home page and save questions that you want to revise later.
          </p>
        </div>
      )}

      {/* Favorite Questions */}
      {!loading && !error && favorites.length > 0 && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

          {favorites.map((fav, index) => (
            <div
              key={fav._id}
              className="bg-[#11182B] border border-white/10 rounded-3xl p-7 shadow-xl hover:border-purple-500/40 transition duration-300"
            >

              {/* Question Number */}
              <div className="flex items-center justify-between mb-5">
                <span className="text-purple-400 font-bold">
                  QUESTION {index + 1}
                </span>

                <span className="bg-pink-500/10 text-pink-400 px-3 py-1 rounded-full text-sm">
                  ♥ Saved
                </span>
              </div>

              {/* Question Text */}
              <p className="text-xl leading-relaxed text-gray-200">
                {fav.question}
              </p>

              {/* Remove Button */}
              <button
                onClick={() => handleRemoveFavorite(fav._id)}
                className="mt-7 bg-red-500/10 border border-red-500/30 text-red-400 px-5 py-3 rounded-xl font-semibold hover:bg-red-500 hover:text-white transition duration-300"
              >
                Remove Favorite
              </button>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default Favorites;
