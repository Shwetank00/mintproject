import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Leaf, LogOut } from "lucide-react";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md border-b border-white/20 z-40 px-6 flex justify-between items-center shadow-sm">
      <Link to="/" className="flex items-center gap-2 group">
        <div className="bg-karbon-100 p-2 rounded-lg group-hover:scale-110 transition-transform">
            <Leaf className="text-karbon-600" size={24} />
        </div>
        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-karbon-700 to-karbon-500">
          SplitMint
        </span>
      </Link>

      {user && (
        <div className="flex items-center gap-6">
          <span className="text-slate-600 font-medium hidden sm:block">
            Hey, {user.name}
          </span>
          <button
            onClick={handleLogout}
            className="text-slate-400 hover:text-red-500 transition-colors"
            title="Logout"
          >
            <LogOut size={20} />
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
