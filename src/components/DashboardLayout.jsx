
import { NavLink, Outlet, useNavigate } from "react-router-dom";

import {
  FaBrain,
  FaHome,
  FaBookOpen,
  FaPlayCircle,
  FaHeart,
  FaCalendarCheck,
  FaChartLine,
  FaSignOutAlt,
  FaUserCircle
} from "react-icons/fa";

import { useAuth } from "../context/AuthContext";

function DashboardLayout() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navItems = [
  { name: "Dashboard", path: "/", icon: FaHome },
  { name: "Question Bank", path: "/questions", icon: FaBookOpen },
  { name: "Practice", path: "/practice", icon: FaPlayCircle },
  { name: "Favorites", path: "/favorites", icon: FaHeart },
  { name: "Daily Challenge", path: "/daily-challenge", icon: FaCalendarCheck },
  { name: "Performance Analytics", path: "/analytics", icon: FaChartLine }
];

  return (
    <div className="min-h-screen bg-[#080B18] text-white flex">

      {/* Sidebar */}
      <aside className="w-64 min-h-screen bg-[#101426] border-r border-white/10 flex flex-col p-6">

        {/* Logo */}
        <div className="flex items-center gap-3 mb-12">
          <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-3 rounded-xl">
            <FaBrain className="text-2xl" />
          </div>

          <div>
            <h1 className="text-xl font-bold">TechReady</h1>
            <p className="text-xs text-gray-400">Interview Preparation</p>
          </div>
        </div>

        {/* Navigation */}
        <p className="text-gray-500 text-xs font-bold tracking-widest mb-4">
          MENU
        </p>

        <nav className="space-y-2">

          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-blue-600/30 to-purple-600/30 text-purple-300 border border-purple-500/30"
                      : "text-gray-400 hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                <Icon />
                {item.name}
              </NavLink>
            );
          })}

        </nav>

       

        {/* User and Logout */}
        <div className="mt-auto pt-6 border-t border-white/10">

          <div className="flex items-center gap-3 mb-5">
            <FaUserCircle className="text-3xl text-purple-400" />

            <div className="min-w-0">
              <p className="font-semibold truncate">
                {user?.name || "User"}
              </p>
              <p className="text-xs text-gray-400">
                Interview Prep
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-3 text-gray-400 hover:text-red-400 transition w-full px-4 py-2"
          >
            <FaSignOutAlt />
            Logout
          </button>

        </div>

      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        <header className="h-20 border-b border-white/10 flex items-center justify-between px-8">
          <h2 className="text-xl font-semibold text-gray-200">
            Interview Preparation Dashboard
          </h2>

          <span className="text-sm text-gray-400">
            Welcome back, {user?.name || "User"}!
          </span>
        </header>

        <div className="p-8">
          <Outlet />
        </div>
      </main>

    </div>
  );
}

export default DashboardLayout;
