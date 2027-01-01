
import {
  FaMoon,
  FaHome,
  FaHeart,
  FaPlayCircle,
  FaSignOutAlt,
  FaUserCircle
} from "react-icons/fa";

import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="flex justify-between items-center px-10 py-5 backdrop-blur-md bg-white/10 border-b border-white/10 sticky top-0 z-50 text-white">

      <h1 className="text-3xl font-bold">
        Interview Randomizer
      </h1>

      <div className="flex gap-8 text-lg items-center">

        <Link
          to="/"
          className="flex items-center gap-2 hover:text-blue-400 transition duration-300"
        >
          <FaHome />
          Home
        </Link>

        <Link
          to="/favorites"
          className="flex items-center gap-2 hover:text-yellow-400 transition duration-300"
        >
          <FaHeart />
          Favorites
        </Link>

        <Link
          to="/practice"
          className="flex items-center gap-2 hover:text-green-400 transition duration-300"
        >
          <FaPlayCircle />
          Practice
        </Link>

        <button className="hover:text-purple-400">
          <FaMoon />
        </button>

        {user ? (
          <>
            <span className="flex items-center gap-2 text-blue-300">
              <FaUserCircle />
              {user.name}
            </span>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 hover:text-red-400 transition duration-300"
            >
              <FaSignOutAlt />
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-blue-400">
              Login
            </Link>

            <Link to="/register" className="hover:text-purple-400">
              Register
            </Link>
          </>
        )}

      </div>
    </nav>
  );
}

export default Navbar;

