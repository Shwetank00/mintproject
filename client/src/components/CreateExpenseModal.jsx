import React, { useState, useEffect } from "react";
import { X, Check, Zap, DollarSign, Users } from "lucide-react";
import api from "../services/api";
import MintSense from "./MintSense";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { motion, AnimatePresence } from "framer-motion";

const CreateExpenseModal = ({ group, onClose, onExpenseAdded }) => {
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [payer, setPayer] = useState(group.members[0]?.name || "");
  const [splitType, setSplitType] = useState("EQUAL"); // EQUAL, PERCENT, EXACT
  const [splits, setSplits] = useState([]);
  const [error, setError] = useState("");

  // Initialize splits
  useEffect(() => {
    if (group?.members) {
        const initialSplits = group.members.map((m) => ({
          member: m.name,
          percent: 0,
          exactAmount: 0,
        }));
        setSplits(initialSplits);
    }
  }, [group]);

  // Handle MintSense Parsing
  const handleMintSense = (data) => {
    if (data.description) setDesc(data.description);
    if (data.amount) setAmount(data.amount);
    if (data.splitType) setSplitType(data.splitType);
  };

  const handleSplitChange = (index, field, value) => {
    const newSplits = [...splits];
    newSplits[index][field] = parseFloat(value) || 0;
    setSplits(newSplits);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const totalAmount = parseFloat(amount);
    if (isNaN(totalAmount) || totalAmount <= 0) {
      setError("Please enter a valid amount");
      return;
    }

    let finalSplits = [];

    if (splitType === "EQUAL") {
      finalSplits = splits.map(s => ({ member: s.member }));
    } else if (splitType === "PERCENT") {
      const totalPercent = splits.reduce((acc, curr) => acc + curr.percent, 0);
      if (Math.abs(totalPercent - 100) > 0.1) {
        setError(`Percentages must equal 100% (Current: ${totalPercent}%)`);
        return;
      }
      finalSplits = splits.map(s => ({ 
        member: s.member, 
        percent: s.percent 
      }));
    } else if (splitType === "EXACT") {
       const totalExact = splits.reduce((acc, curr) => acc + curr.exactAmount, 0);
       if (Math.abs(totalExact - totalAmount) > 0.1) {
         setError(`Split amounts must equal ₹${totalAmount} (Current: ₹${totalExact})`);
         return;
       }
       finalSplits = splits.map(s => ({ 
         member: s.member, 
         exactAmount: s.exactAmount 
       }));
    }

    try {
      const payload = {
        description: desc,
        amount: totalAmount,
        payer,
        groupId: group._id,
        splits: finalSplits,
        splitType
      };
      
      console.log("Submitting Expense Payload:", payload); // Debug log

      await api.post("/expenses", payload);
      onExpenseAdded();
      onClose();
    } catch (err) {
       console.error("Add Expense Error:", err);
       setError(err.response?.data?.error || "Failed to add expense");
    }
  };

  return (
    <AnimatePresence>
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4"
        >
        <motion.div 
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            className="bg-white/90 backdrop-blur-xl rounded-3xl w-full max-w-xl shadow-[0_0_50px_rgba(139,92,246,0.3)] border border-white/50 overflow-hidden flex flex-col max-h-[90vh]"
        >
            
            {/* Header */}
            <div className="p-6 border-b border-white/20 flex justify-between items-center bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10">
            <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-fuchsia-600 flex items-center gap-2">
                <Zap className="text-fuchsia-500 fill-fuchsia-500" /> Add Expense
            </h2>
            <button onClick={onClose} className="p-2 hover:bg-black/5 rounded-full transition-colors">
                <X size={24} className="text-slate-500" />
            </button>
            </div>

            <div className="p-6 overflow-y-auto custom-scrollbar">
            <MintSense onParsed={handleMintSense} />

            {error && (
                <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 text-sm font-bold border border-red-200 flex items-center gap-2"
                >
                   <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" /> {error}
                </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
                {/* Main Inputs */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2 space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Description</label>
                        <Input
                            placeholder="What's this for? (e.g. Sushi Night)"
                            value={desc}
                            onChange={(e) => setDesc(e.target.value)}
                            required
                            className="bg-white"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Amount</label>
                        <div className="relative">
                            <span className="absolute left-4 top-3.5 text-slate-400 font-bold">₹</span>
                            <Input
                                className="pl-10 text-lg font-bold text-slate-900 bg-white"
                                type="number"
                                placeholder="0.00"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                required
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Paid By</label>
                        <div className="relative">
                            <select
                                className="flex h-12 w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-base outline-none focus:ring-4 focus:ring-fuchsia-500/20 focus:border-fuchsia-500 transition-all appearance-none cursor-pointer"
                                value={payer}
                                onChange={(e) => setPayer(e.target.value)}
                            >
                                {group.members.map((m) => (
                                    <option key={m.name} value={m.name}>
                                    {m.name}
                                    </option>
                                ))}
                            </select>
                            <div className="absolute right-4 top-4 pointer-events-none text-slate-500">
                                <Users size={16} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Split Type Selector */}
                <div className="bg-slate-50 p-1.5 rounded-2xl flex gap-1 border border-slate-200">
                    {["EQUAL", "PERCENT", "EXACT"].map(type => (
                    <button
                        key={type}
                        type="button"
                        onClick={() => setSplitType(type)}
                        className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all relative overflow-hidden ${
                        splitType === type 
                        ? "bg-white text-slate-900 shadow-md ring-1 ring-black/5" 
                        : "text-slate-500 hover:text-slate-700 hover:bg-slate-200/50"
                        }`}
                    >
                        {type.charAt(0) + type.slice(1).toLowerCase()}
                        {splitType === type && (
                            <motion.div 
                                layoutId="activeTab"
                                className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-violet-500 to-fuchsia-500"
                            />
                        )}
                    </button>
                    ))}
                </div>

                {/* Dynamic Splits */}
                <div className="space-y-3 bg-white/50 p-4 rounded-2xl border border-white/60 shadow-inner">
                {splits.map((split, i) => (
                    <motion.div 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        key={split.member} 
                        className="flex items-center justify-between gap-4 p-2 rounded-xl hover:bg-white/60 transition-colors"
                    >
                        <div className="flex items-center gap-3 w-1/3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-100 to-fuchsia-100 flex items-center justify-center text-xs font-bold text-violet-600 border border-white">
                                {split.member.charAt(0)}
                            </div>
                            <span className="text-slate-700 font-bold text-sm truncate">{split.member}</span>
                        </div>
                    
                    {splitType === "EQUAL" && (
                        <span className="text-slate-400 text-sm font-medium italic flex items-center gap-1">
                             <Check size={14} /> Auto-split
                        </span>
                    )}

                    {splitType === "PERCENT" && (
                        <div className="flex items-center gap-2 w-28">
                            <Input 
                                type="number" 
                                className="h-9 text-center text-sm font-bold border-slate-200 focus:border-violet-500"
                                placeholder="0"
                                value={split.percent}
                                onChange={(e) => handleSplitChange(i, "percent", e.target.value)}
                            />
                            <span className="text-slate-400 text-sm font-bold">%</span>
                        </div>
                    )}

                    {splitType === "EXACT" && (
                        <div className="flex items-center gap-2 w-36">
                            <span className="text-slate-400 text-sm font-bold">₹</span>
                            <Input 
                                type="number" 
                                className="h-9 text-right text-sm font-bold border-slate-200 focus:border-violet-500"
                                placeholder="0.00"
                                value={split.exactAmount}
                                onChange={(e) => handleSplitChange(i, "exactAmount", e.target.value)}
                            />
                        </div>
                    )}
                    </motion.div>
                ))}
                </div>

                <Button type="submit" size="lg" className="w-full text-lg shadow-xl shadow-fuchsia-500/20 hover:shadow-fuchsia-500/40 transform hover:-translate-y-1 transition-all">
                    Generate Expense
                </Button>
            </form>
            </div>
        </motion.div>
        </motion.div>
    </AnimatePresence>
  );
};

export default CreateExpenseModal;
