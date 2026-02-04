import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { Leaf, ArrowRight, Wallet } from "lucide-react";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.error || "Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Left Side - Visual */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-karbon-900 to-karbon-800 relative overflow-hidden items-center justify-center p-12 text-white">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1951&q=80')] opacity-10 bg-cover bg-center"></div>
        <div className="relative z-10 max-w-lg">
          <div className="mb-6 flex items-center gap-3">
             <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md">
               <Leaf size={32} className="text-mint-light" />
             </div>
             <h1 className="text-4xl font-bold">SplitMint</h1>
          </div>
          <h2 className="text-5xl font-extrabold mb-6 leading-tight">Welcome Back.</h2>
          <p className="text-lg text-slate-300 mb-8">
            Continue managing your group expenses and settlements with ease.
          </p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 relative animate-in slide-in-from-right-8 duration-500">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold text-slate-900">Sign in</h2>
            <p className="text-slate-500 mt-2">Access your dashboard.</p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl flex items-center gap-3 text-sm font-medium border border-red-100">
              <span className="bg-red-100 p-1 rounded-full">!</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
              <input
                type="email"
                className="input-field"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                 <label className="block text-sm font-medium text-slate-700">Password</label>
                 <a href="#" className="text-xs font-semibold text-karbon-600 hover:text-karbon-700">Forgot password?</a>
              </div>
              <input
                type="password"
                className="input-field"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="btn-primary w-full flex justify-center items-center py-4 text-lg shadow-xl shadow-karbon-500/20"
            >
               {loading ? "Signing in..." : "Sign In"} <ArrowRight className="ml-2" size={18} />
            </button>
          </form>

          <p className="text-center text-slate-600">
            Don't have an account?{" "}
            <Link to="/register" className="text-karbon-600 font-bold hover:text-karbon-700 hover:underline transition-all">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
