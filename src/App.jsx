import { Routes, Route } from "react-router-dom";
import AdminDashboard from "./pages/AdminDashboard";
import UserPortal from "./pages/UserPortal";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <Routes>
        <Route path="/" element={<UserPortal />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </div>
  );
}
