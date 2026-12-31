
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import Practice from "./pages/Practice";
import Login from "./pages/Login";
import Register from "./pages/Register";

import PrivateRoute from "./routes/PrivateRoute";
import DashboardLayout from "./components/DashboardLayout";
import DailyChallenge from "./pages/DailyChallenge";
import PerformanceAnalytics from "./pages/PerformanceAnalytics";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Authentication Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Main Dashboard Layout */}
        <Route element={<DashboardLayout />}>

          {/* Dashboard Homepage */}
          <Route index element={<Dashboard />} />

          {/* Question Bank */}
          <Route element={<PrivateRoute />}>
    <Route path="questions" element={<Home />} />
    <Route path="practice" element={<Practice />} />
    <Route path="favorites" element={<Favorites />} />
    <Route path="daily-challenge" element={<DailyChallenge />} />
    <Route path="analytics" element={<PerformanceAnalytics />} />
</Route>

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
