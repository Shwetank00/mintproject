import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { Leaf, ArrowRight, Sparkles } from "lucide-react";

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(formData.name, formData.email, formData.password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.error || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Left Side - Visual */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-karbon-900 to-karbon-800 relative overflow-hidden items-center justify-center p-12 text-white">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1951&q=80')] opacity-10 bg-cover bg-center"></div>
        <div className="relative z-10 max-w-lg">
          <div className="mb-6 flex items-center gap-3">
             <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md">
               <Leaf size={32} className="text-mint-light" />
             </div>
             <h1 className="text-4xl font-bold">SplitMint</h1>
          </div>
          <h2 className="text-5xl font-extrabold mb-6 leading-tight">Master your shared expenses.</h2>
          <p className="text-lg text-slate-300 mb-8">
            Join thousands of users who split bills, track debts, and settle up effortlessly with AI-powered insights.
          </p>
          <div className="flex gap-4">
             <div className="glass-panel bg-white/10 border-white/10 p-4 rounded-xl">
                <Sparkles className="text-mint-400 mb-2" />
                <p className="font-bold">AI Parsing</p>
             </div>
             <div className="glass-panel bg-white/10 border-white/10 p-4 rounded-xl">
                <ArrowRight className="text-mint-400 mb-2" />
                <p className="font-bold">Smart Settlements</p>
             </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 relative">
        <div className="absolute top-6 right-6 lg:hidden">
           <Leaf className="text-karbon-600" />
        </div>
        
        <div className="w-full max-w-md space-y-8 animate-in slide-in-from-right-8 duration-500">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold text-slate-900">Create an account</h2>
            <p className="text-slate-500 mt-2">Start your journey to financial clarity.</p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl flex items-center gap-3 text-sm font-medium border border-red-100">
              <span className="bg-red-100 p-1 rounded-full">!</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
              <input
                type="text"
                className="input-field"
                placeholder="e.g. Alice Smith"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
              <input
                type="email"
                className="input-field"
                placeholder="name@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <input
                type="password"
                className="input-field"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                required
                minLength={6}
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="btn-primary w-full flex justify-center items-center py-4 text-lg shadow-xl shadow-karbon-500/20"
            >
              {loading ? "Creating Account..." : "Sign Up"}
            </button>
          </form>

          <p className="text-center text-slate-600">
            Already have an account?{" "}
            <Link to="/login" className="text-karbon-600 font-bold hover:text-karbon-700 hover:underline transition-all">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
