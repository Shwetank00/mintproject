import React, { useState } from "react";
import { Sparkles } from "lucide-react";
import api from "../services/api";

const MintSense = ({ onParsed }) => {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAI = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    try {
      const res = await api.post("/expenses/mintsense", { prompt });
      onParsed(res.data);
    } catch (err) {
      console.error("AI Failed", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-xl mb-6 border border-indigo-100 shadow-inner">
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Sparkles className="absolute left-3 top-3 text-indigo-500" size={18} />
          <input
            type="text"
            placeholder="Ask MintSense: 'Pizza for 500 paid by Alice'"
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 text-sm bg-white"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAI()}
          />
        </div>
        <button
          onClick={handleAI}
          disabled={loading}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium flex items-center gap-2"
        >
          {loading ? "Thinking..." : "Magic"}
        </button>
      </div>
    </div>
  );
};

export default MintSense;
