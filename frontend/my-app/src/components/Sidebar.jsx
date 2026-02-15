import React from "react";
import { Link, useNavigate } from "react-router-dom"; // Added useNavigate
import {
  FaTasks,
  FaStar,
  FaCheckCircle,
  FaTimesCircle,
  FaSignOutAlt,
  FaPlus,
} from "react-icons/fa";

const menuItems = [
  { label: "All Task", path: "/dashboard/all", icon: <FaTasks /> },
  { label: "Important Task", path: "/dashboard/important", icon: <FaStar /> },
  { label: "Complete Task", path: "/dashboard/complete", icon: <FaCheckCircle /> },
  { label: "Incomplete Task", path: "/dashboard/incomplete", icon: <FaTimesCircle /> },
];

const Sidebar = () => {
  const navigate = useNavigate(); // Hook
  // Dynamic user info from localStorage
  const [user, setUser] = React.useState({ name: "User", email: "" });

  React.useEffect(() => {
    const name = localStorage.getItem("name");
    const email = localStorage.getItem("email");
    if (name && name !== "undefined") {
      setUser({ name, email });
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("name");
    localStorage.removeItem("email");
    navigate("/login");
  };

  return (
    <div className="flex flex-col bg-slate-900 text-white p-4 min-h-screen">

      {/* ===== User ===== */}
      <div className="mb-8 flex justify-center md:justify-start">
        {/* Small screens: Initials in a circle */}
        <div className="md:hidden flex items-center justify-center w-10 h-10 bg-blue-600 rounded-full text-white font-bold text-lg">
          {user.name[0]}
        </div>

        {/* Medium+ screens: Full name + email */}
        <div className="hidden md:block ms-2">
          <p className="font-semibold text-lg">{user.name}</p>
          <p className="text-sm text-gray-400 truncate w-32">{user.email}</p>
        </div>
      </div>

      {/* ===== Create Task Link ===== */}
      <div className="mb-4 mt-12">
        <Link
          to="/dashboard/create"
          className="flex items-center justify-center md:justify-start gap-3 hover:bg-slate-800 p-3 rounded bg-slate-800"
        >
          <FaPlus className="text-xl md:text-lg" />
          <span className="hidden md:block">Create Task</span>
        </Link>
      </div>

      {/* ===== Menu ===== */}
      <ul className="space-y-3 flex-1">
        {menuItems.map((item, index) => (
          <li key={index}>
            <Link
              to={item.path}
              className="flex items-center justify-center md:justify-start gap-3 hover:bg-slate-800 p-3 rounded"
            >
              <span className="text-xl md:text-lg">{item.icon}</span>
              <span className="hidden md:block">{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>

      {/* ===== Logout ===== */}
      <button
        onClick={handleLogout}
        className="flex items-center justify-center md:justify-start gap-3 hover:bg-red-600 p-3 rounded mt-auto"
      >
        <FaSignOutAlt className="text-2xl md:text-lg" />
        <span className="hidden md:block">Logout</span>
      </button>

    </div>
  );
};

export default Sidebar;
