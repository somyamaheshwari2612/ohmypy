"use client";

import { useState, useEffect } from "react";
import { getCompletedQuests } from "@/utils/memory";
import { CHALLENGES } from "@/utils/challenges"; 

export default function QuestsDashboard({ onStartQuest }) {
  const [completedState, setCompletedState] = useState({});
  const [localQuests, setLocalQuests] = useState(CHALLENGES);
  const [isGenerating, setIsGenerating] = useState(false);
  const [customTopic, setCustomTopic] = useState("");
  const [activeFilter, setActiveFilter] = useState("All"); // <-- NEW FILTER STATE

  const FILTERS = ["All", "Beginner", "Intermediate", "Completed", "AI Generated"];

  useEffect(() => {
    setCompletedState(getCompletedQuests());
    
    const savedGenQuests = localStorage.getItem("ohmypy_generated_quests");
    if (savedGenQuests) {
      try {
        const parsedGenQuests = JSON.parse(savedGenQuests);
        setLocalQuests([...parsedGenQuests, ...CHALLENGES]);
      } catch (e) {
        console.error("Failed to parse saved quests.");
      }
    }
  }, []);

  const handleGenerateCustomQuest = async () => {
    if (!customTopic.trim()) return;
    setIsGenerating(true);
    try {
      const res = await fetch("/api/quest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: customTopic.trim() })
      });
      const data = await res.json();
      
      if (data.quest) {
        setLocalQuests(prev => [data.quest, ...prev]);
        const savedGenQuests = JSON.parse(localStorage.getItem("ohmypy_generated_quests") || "[]");
        savedGenQuests.unshift(data.quest);
        localStorage.setItem("ohmypy_generated_quests", JSON.stringify(savedGenQuests));
        setActiveFilter("AI Generated"); // Auto-switch to see the new quest
        setCustomTopic("");
      }
    } catch (error) {
      console.error("Failed to generate quest", error);
    } finally {
      setIsGenerating(false);
    }
  };

  // --- FILTER LOGIC ---
  const filteredQuests = localQuests.filter(quest => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Beginner") return quest.difficulty.toLowerCase() === "beginner";
    if (activeFilter === "Intermediate") return quest.difficulty.toLowerCase() === "intermediate";
    if (activeFilter === "Completed") return !!completedState[quest.id];
    if (activeFilter === "AI Generated") return !quest.isVerified;
    return true;
  });

  return (
    <div className="w-full h-full p-6 lg:p-10 overflow-y-auto custom-scrollbar flex flex-col items-center">
      
      <div className="text-center mt-4 mb-8">
        <h2 className="text-3xl font-bold text-white tracking-tight drop-shadow-md">Daily Quests 🎯</h2>
        <p className="text-white/50 text-sm mt-2 font-mono">Select a challenge to test your Python skills.</p>
      </div>

      {/* CUSTOM QUEST GENERATOR */}
      <div className="mb-8 p-6 bg-fuchsia-950/20 border border-fuchsia-500/30 rounded-2xl flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xl">✨</span>
          <h3 className="text-white font-bold text-lg">Ask Pyaara for a Custom Quest</h3>
        </div>
        <p className="text-white/60 text-sm">Want to practice something specific? Tell Pyaara what you want to learn.</p>
        
        <div className="flex gap-3 flex-col sm:flex-row">
          <input 
            type="text" 
            value={customTopic}
            onChange={(e) => setCustomTopic(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleGenerateCustomQuest()}
            placeholder="e.g., For loops, Math, String slicing..."
            disabled={isGenerating}
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm outline-none focus:border-fuchsia-400 transition-colors disabled:opacity-50"
          />
          <button 
            onClick={handleGenerateCustomQuest} 
            disabled={isGenerating || !customTopic.trim()}
            className="px-6 py-2.5 bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-bold text-sm rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
          >
            {isGenerating ? "Crafting... ⏳" : "Generate"}
          </button>
        </div>
      </div>

      {/* NEW FILTER UI PILL BAR */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-10 w-full max-w-3xl">
        {FILTERS.map(filter => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${
              activeFilter === filter 
                ? "bg-white/20 text-white border border-white/40 shadow-md" 
                : "bg-white/5 text-white/50 border border-white/10 hover:bg-white/10 hover:text-white/80"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl pb-10">
        {filteredQuests.length === 0 ? (
          <div className="col-span-1 md:col-span-2 text-center text-white/40 py-10 font-mono text-sm">
            No quests found in this category. 😭
          </div>
        ) : (
          filteredQuests.map((quest) => {
            const isCompleted = !!completedState[quest.id];
            
            return (
              <div key={quest.id} className="glass-panel p-6 rounded-3xl flex flex-col relative group transition-all duration-300 hover:bg-white/[0.04] border border-white/5 hover:border-white/10 shadow-lg">
                
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      {quest.title}
                      {isCompleted && <span className="text-emerald-400 text-xs font-bold bg-emerald-400/10 px-2 py-0.5 rounded-full">✓ Passed</span>}
                    </h3>
                    <div className="flex items-center flex-wrap gap-2 mt-2">
                      <span className="text-[10px] uppercase tracking-wider text-white/40 font-bold bg-white/5 px-2 py-1 rounded">{quest.type.replace('-', ' ')}</span>
                      <span className="text-[10px] uppercase tracking-wider text-amber-300 font-bold bg-amber-500/10 px-2 py-1 rounded">⭐ +{quest.xpReward || 10} XP</span>
                      {!quest.isVerified && <span className="text-[10px] uppercase tracking-wider text-fuchsia-300 font-bold bg-fuchsia-500/10 px-2 py-1 rounded">✨ AI Generated</span>}
                    </div>
                  </div>
                  <span className={`text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full ${
                    quest.difficulty === "Beginner" || quest.difficulty === "beginner" ? "bg-emerald-500/20 text-emerald-300" :
                    "bg-amber-500/20 text-amber-300"
                  }`}>
                    {quest.difficulty}
                  </span>
                </div>

                <p className="text-sm text-white/60 flex-1 leading-relaxed">{quest.objective}</p>
                
                {isCompleted && (
                  <div className="mt-4 p-3 rounded-xl bg-white/5 border border-white/10 font-mono text-xs text-white/50 truncate">
                    <span className="text-fuchsia-400">💾 Saved:</span> {completedState[quest.id]?.answerCode || completedState[quest.id]}
                  </div>
                )}

                <button 
                  onClick={() => onStartQuest(quest)}
                  className={`mt-6 w-full py-3 rounded-xl font-bold text-sm transition-all duration-300 ${
                    isCompleted 
                      ? "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white border border-white/5" 
                      : "bg-fuchsia-600/80 hover:bg-fuchsia-500 text-white shadow-lg shadow-fuchsia-500/20"
                  }`}
                >
                  {isCompleted ? "Review / Retry Quest ↻" : "Accept Quest ▶"}
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}