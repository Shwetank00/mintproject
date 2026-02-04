import React, { useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { Plus, Users, ArrowRight, TrendingUp, Wallet, Activity } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [groups, setGroups] = useState([]);
  const [showCreate, setShowCreate] = useState(false);
  const [newGroupName, setNewGroupName] = useState("");
  const [newMembers, setNewMembers] = useState("");
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      fetchGroups();
    }
  }, [user]);

  const fetchGroups = async () => {
    try {
      const res = await api.get(`/groups/user/${user.id}`);
      setGroups(res.data);
    } catch (err) {
      console.error("Failed to fetch groups", err);
    }
  };

  const createGroup = async (e) => {
    e.preventDefault();
    const membersArray = newMembers.split(",").map((m) => m.trim()).filter(m => m);
    try {
      await api.post("/groups", {
        name: newGroupName,
        creatorId: user.id,
        members: membersArray,
      });
      setShowCreate(false);
      setNewGroupName("");
      setNewMembers("");
      fetchGroups();
    } catch (err) {
      alert(err.response?.data?.error || "Failed to create group");
    }
  };

  return (
    <div className="pt-24 px-6 max-w-7xl mx-auto pb-20">
      {/* Hero Welcome */}
      <div className="mb-12 flex flex-col md:flex-row items-end justify-between gap-6 animate-in slide-in-from-top-4 duration-500">
        <div>
          <h1 className="text-4xl lg:text-6xl font-black text-slate-900 tracking-tight">
            Hello, <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-fuchsia-600 to-rose-600 animate-pulse-glow">{user?.name}</span>
          </h1>
          <p className="text-slate-500 text-xl mt-2 font-medium">Ready to split expenses like a pro?</p>
        </div>
        <button
          onClick={() => setShowCreate(true)}
          className="btn-primary flex items-center gap-3 shadow-fuchsia-500/40 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:scale-105 transition-transform"
        >
          <Plus size={24} strokeWidth={3} /> <span className="text-lg">New Group</span>
        </button>
      </div>

     {/* Stats Row */}
     <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="glass-panel p-6 flex items-center gap-4 hover:scale-105 transition-transform duration-300 border-l-4 border-l-violet-500 bg-gradient-to-br from-white/60 to-violet-50/60">
            <div className="bg-violet-100 text-violet-600 p-4 rounded-2xl shadow-inner">
                <Wallet size={32} />
            </div>
            <div>
                <p className="text-slate-500 font-bold text-xs uppercase tracking-wider">Total Owed</p>
                <h3 className="text-3xl font-black text-slate-900">₹12,450</h3>
            </div>
        </div>
        <div className="glass-panel p-6 flex items-center gap-4 hover:scale-105 transition-transform duration-300 border-l-4 border-l-cyan-400 bg-gradient-to-br from-white/60 to-cyan-50/60">
            <div className="bg-cyan-100 text-cyan-600 p-4 rounded-2xl shadow-inner">
                <Activity size={32} />
            </div>
            <div>
                <p className="text-slate-500 font-bold text-xs uppercase tracking-wider">Monthly Spend</p>
                <h3 className="text-3xl font-black text-slate-900">₹8,320</h3>
            </div>
        </div>
        <div className="relative overflow-hidden rounded-3xl p-6 text-white shadow-2xl shadow-fuchsia-500/30 bg-gradient-to-br from-fuchsia-600 to-rose-600 animate-float">
             <div className="relative z-10">
                <p className="text-fuchsia-100 font-bold text-xs uppercase tracking-wider mb-1">Pending Settlements</p>
                <h3 className="text-4xl font-black">3 Groups</h3>
            </div>
            <div className="absolute right-[-20px] top-[-20px] opacity-20 transform rotate-12">
                 <TrendingUp size={140} />
            </div>
        </div>
     </div>

      {showCreate && (
        <div className="mb-12 class-panel p-8 animate-in zoom-in-95 duration-300 max-w-2xl mx-auto relative border-violet-200 shadow-[0_0_60px_rgba(139,92,246,0.25)] bg-white/90 backdrop-blur-3xl rounded-3xl">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-rose-500 rounded-t-3xl"></div>
          <h3 className="font-bold text-2xl mb-6 text-slate-900 flex items-center gap-2">
            <Plus className="text-fuchsia-500" /> Create a New Group
          </h3>
          <form onSubmit={createGroup} className="flex flex-col md:flex-row gap-4">
            <input
              placeholder="Group Name"
              className="input-field border-2 focus:border-fuchsia-500 rounded-xl"
              value={newGroupName}
              onChange={(e) => setNewGroupName(e.target.value)}
              autoFocus
            />
            <input
              placeholder="Members (comma separated)"
              className="input-field border-2 focus:border-fuchsia-500 rounded-xl"
              value={newMembers}
              onChange={(e) => setNewMembers(e.target.value)}
            />
            <button className="btn-primary whitespace-nowrap md:w-auto w-full bg-gradient-to-r from-violet-600 to-fuchsia-600">Create Group</button>
          </form>
        </div>
      )}

      <h3 className="font-black text-2xl text-slate-800 mb-8 flex items-center gap-3">
        <Users className="text-fuchsia-500" size={28} /> Your Groups
      </h3>

      {groups.length === 0 ? (
          <div className="text-center py-24 bg-white/40 rounded-[2rem] border-2 border-dashed border-slate-300">
              <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                 <Users className="text-slate-400" size={40} />
              </div>
              <p className="text-slate-500 text-xl font-medium">You don't have any groups yet.</p>
              <button 
                  onClick={() => setShowCreate(true)}
                  className="text-fuchsia-600 font-bold hover:underline mt-3 text-lg inline-block"
              >
                  Create one now
              </button>
          </div>
      ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {groups.map((group) => (
              <Link key={group._id} to={`/group/${group._id}`} className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-[2rem] blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
                <div className="relative bg-white/80 backdrop-blur-xl p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-white/50 group-hover:-translate-y-2 transition-all duration-300 h-full flex flex-col hover:border-violet-200">
                  <div className="flex justify-between items-start mb-8">
                    <div className="bg-gradient-to-br from-violet-100 to-fuchsia-50 text-violet-600 p-4 rounded-2xl transition-transform group-hover:scale-110 shadow-inner">
                      <Users size={32} />
                    </div>
                    <div className="bg-white/80 shadow-sm border border-slate-100 text-slate-600 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                        {group.members.length} Members
                    </div>
                  </div>
                  
                  <h3 className="text-3xl font-black text-slate-800 mb-3 font-display group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-violet-600 group-hover:to-fuchsia-600 transition-all">
                      {group.name}
                  </h3>
                  
                  <div className="mt-auto pt-6 border-t border-slate-100 flex justify-between items-end">
                    <div>
                        <p className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-1">Total Expenses</p>
                        <span className="font-black text-2xl text-slate-900">
                        ₹{group.expenses.reduce((acc, curr) => acc + curr.amount, 0).toLocaleString()}
                        </span>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-fuchsia-500 group-hover:text-white transition-colors shadow-sm">
                        <ArrowRight size={20} className="transform group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
      )}
    </div>
  );
};

export default Dashboard;
