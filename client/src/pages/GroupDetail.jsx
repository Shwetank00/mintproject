import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import { Plus, Receipt, IndianRupee, ArrowRightLeft, Users, Search, Activity, PieChart as PieIcon, Check, ArrowRight } from "lucide-react";
import CreateExpenseModal from "../components/CreateExpenseModal";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";

const GroupDetail = () => {
  const { id } = useParams();
  const [group, setGroup] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchGroup();
  }, [id]);

  const fetchGroup = async () => {
    try {
      const res = await api.get(`/groups/${id}`);
      setGroup(res.data);
    } catch (err) {
      console.error("Failed to fetch group", err);
    }
  };

  if (!group) return <div className="pt-24 text-center">Loading...</div>;

  // Filter Expenses
  const filteredExpenses = group.expenses.filter(e => 
    e.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
    e.payer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Data for Charts
  const chartData = group.members
    .map((m) => {
      const totalPaid = group.expenses
        .filter((e) => e.payer === m.name)
        .reduce((acc, curr) => acc + curr.amount, 0);
      return { name: m.name, value: totalPaid };
    })
    .filter((d) => d.value > 0);

  const COLORS = ["#10B981", "#3B82F6", "#F59E0B", "#EF4444", "#8B5CF6"];

  return (
    <div className="pt-24 px-6 max-w-7xl mx-auto pb-20">
      {/* Premium Header */}
      <header className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6 animate-in fade-in-50 duration-500">
        <div>
           <div className="flex items-center gap-3 mb-2">
              <span className="bg-karbon-100 text-karbon-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Group</span>
              <span className="text-slate-400 text-sm">{new Date(group.createdAt).toLocaleDateString()}</span>
           </div>
          <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight font-display">{group.name}</h1>
          <div className="flex items-center gap-3 mt-4">
            <div className="flex -space-x-2">
                {group.members.map((m, i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 border-2 border-white flex items-center justify-center text-xs font-bold text-slate-600" title={m.name}>
                        {m.name.charAt(0)}
                    </div>
                ))}
            </div>
            <span className="text-slate-500 text-sm font-medium">{group.members.length} members</span>
          </div>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="btn-primary flex items-center gap-2 shadow-karbon-500/40"
        >
          <Plus size={20} /> <span className="font-bold">Add Expense</span>
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Expenses */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-indigo-500"></div>
            
            <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
               <h2 className="text-xl font-bold flex items-center gap-3 text-slate-800">
                <div className="bg-blue-50 p-2 rounded-xl text-blue-500">
                    <Receipt size={24} /> 
                </div>
                Recent Activity
              </h2>
              <div className="relative w-full sm:w-auto">
                 <Search className="absolute left-3 top-3 text-slate-400" size={16} />
                 <input 
                    placeholder="Search expenses..." 
                    className="input-field py-2 pl-10 text-sm w-full sm:w-64 bg-slate-50 border-transparent focus:bg-white"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                 />
              </div>
            </div>
            
            <div className="space-y-4">
              {filteredExpenses.length === 0 ? (
                <div className="text-center py-12">
                    <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Receipt className="text-slate-300" size={32} />
                    </div>
                    <p className="text-slate-500 font-medium">No expenses found.</p>
                </div>
              ) : (
                filteredExpenses
                  .slice()
                  .reverse()
                  .map((exp) => (
                    <div
                      key={exp._id}
                      className="group flex justify-between items-center p-5 hover:bg-slate-50 rounded-2xl transition-all border border-transparent hover:border-slate-100"
                    >
                      <div className="flex gap-5 items-center">
                        <div className="bg-slate-100 group-hover:bg-white group-hover:shadow-md p-3 rounded-2xl text-slate-500 font-bold text-xs uppercase w-14 text-center transition-all">
                          <span className="text-lg block text-slate-800">{new Date(exp.date).getDate()}</span>
                          {new Date(exp.date).toLocaleString("default", { month: "short" })}
                        </div>
                        <div>
                          <p className="font-bold text-slate-800 text-lg group-hover:text-karbon-600 transition-colors">
                            {exp.description}
                          </p>
                          <p className="text-sm text-slate-500 flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-karbon-400 inline-block"></span>
                            Paid by <span className="font-medium text-slate-700">{exp.payer}</span>
                          </p>
                        </div>
                      </div>
                      <span className="font-extrabold text-slate-900 text-lg">
                        ₹{exp.amount.toLocaleString()}
                      </span>
                    </div>
                  ))
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Settlement & Stats */}
        <div className="space-y-8">
          {/* Settlement Plan */}
          <div className="glass-panel p-8 relative overflow-hidden">
             <div className="absolute -right-6 -top-6 w-24 h-24 bg-gradient-to-br from-karbon-400 to-teal-300 rounded-full blur-2xl opacity-20"></div>
            <h2 className="text-lg font-bold mb-6 flex items-center gap-3 text-slate-800 relative z-10">
               <div className="bg-karbon-100 p-2 rounded-xl text-karbon-600">
                  <ArrowRightLeft size={20} />
               </div>
               Settlements
            </h2>
            {group.settlements && group.settlements.length > 0 ? (
              <div className="space-y-4 relative z-10">
                {group.settlements.map((s, i) => (
                  <div key={i} className="flex items-center justify-between text-sm bg-white/50 p-3 rounded-xl border border-white/50 shadow-sm">
                    <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-700">{s.from}</span>
                        <ArrowRight size={14} className="text-slate-400" />
                        <span className="font-bold text-slate-700">{s.to}</span>
                    </div>
                    <span className="font-bold text-karbon-600 bg-karbon-50 px-2 py-1 rounded-lg">
                      ₹{s.amount}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 relative z-10">
                  <div className="w-12 h-12 bg-karbon-50 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Check className="text-karbon-500" size={24} />
                  </div>
                  <p className="text-slate-500 text-sm font-medium">All settled up!</p>
              </div>
            )}
          </div>

          {/* Chart */}
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 min-h-[300px] flex flex-col">
            <h2 className="text-lg font-bold mb-6 flex items-center gap-3 text-slate-800">
               <div className="bg-purple-50 p-2 rounded-xl text-purple-500">
                  <PieIcon size={20} />
               </div>
               Spending Share
            </h2>
            <div className="flex-grow">
                <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                    <Pie
                    data={chartData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    >
                    {chartData.map((entry, index) => (
                        <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                        strokeWidth={0}
                        />
                    ))}
                    </Pie>
                    <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                        itemStyle={{ color: '#1e293b', fontWeight: 'bold' }}
                    />
                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
                </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <CreateExpenseModal
          group={group}
          onClose={() => setShowModal(false)}
          onExpenseAdded={fetchGroup}
        />
      )}
    </div>
  );
};

export default GroupDetail;
