import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const linkClass = (path) =>
    `px-4 py-2 rounded-lg text-sm font-medium ${
      location.pathname === path
        ? "bg-indigo-600 text-white"
        : "text-gray-600 hover:bg-gray-100"
    }`;

  return (
    <div className="w-full bg-white shadow-sm border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-xl font-bold text-indigo-600">
          Support Portal
        </h1>

        <div className="flex gap-2">
          <Link to="/" className={linkClass("/")}>
            User
          </Link>
          <Link to="/admin" className={linkClass("/admin")}>
            Admin
          </Link>
        </div>
      </div>
    </div>
  );
}
