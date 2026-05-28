"use client";

import { useState, useEffect } from "react";
import { getUnlockedMoments } from "@/utils/moments";
import { getMistakeHistory, getCompletedQuests, resetXP } from "@/utils/memory";

export default function SettingsDashboard({ fontSize, onFontSizeChange }) {
  const [stats, setStats] = useState({
    mistakes: {},
    questsDone: 0,
    momentsUnlocked: 0
  });

  const refreshStats = () => {
    if (typeof window !== "undefined") {
      setStats({
        mistakes: getMistakeHistory(),
        questsDone: Object.keys(getCompletedQuests()).length,
        momentsUnlocked: getUnlockedMoments().length
      });
    }
  };

  useEffect(() => {
    refreshStats();
  }, []);

  const handleWipeMemory = () => {
    if (window.confirm("Are you sure? This will make the AI forget your specific coding habits and villain arcs!")) {
      localStorage.removeItem("ohmypy_mistake_history");
      refreshStats();
    }
  };

const handleWipeQuests = () => {
    if (window.confirm("Are you sure? This will delete all your completed quest checkmarks, code, AND reset your Level to 1!")) {
      localStorage.removeItem("ohmypy_completed_quests");
      resetXP(); // <-- Wipe XP too!
      refreshStats();
      // Optional: Force page reload to reset the top header states cleanly
      window.location.reload(); 
    }
  };

  const handleWipeMoments = () => {
    if (window.confirm("Are you sure? This will lock all your earned OhMyPy Moments!")) {
      localStorage.removeItem("ohmypy_unlocked_moments");
      refreshStats();
    }
  };

  

  return (
    <div className="w-full h-full p-6 lg:p-10 overflow-y-auto custom-scrollbar flex flex-col gap-8 max-w-4xl mx-auto">
      
      <div className="text-center mt-4">
        <h2 className="text-3xl font-bold text-white tracking-tight drop-shadow-md">Settings & Data ⚙️</h2>
        <p className="text-white/50 text-sm mt-2 font-mono">Manage your environment and view the AI's memory matrix.</p>
      </div>

      {/* SECTION 1: PERSONALIZATION */}
      <div className="bg-black/40 border border-white/10 rounded-3xl p-6 shadow-lg">
        <h3 className="text-xl font-bold text-cyan-400 mb-4 flex items-center gap-2">
          <span>🎨</span> Personalization
        </h3>
        <p className="text-sm text-white/60 mb-6">Customize your coding environment to fit your style.</p>
        
        <div className="flex flex-col gap-2 p-4 rounded-xl bg-white/5 border border-white/5">
          <div className="flex justify-between items-center mb-2">
            <label className="text-white font-bold text-sm">Editor Font Size</label>
            <span className="text-fuchsia-400 font-mono text-sm bg-fuchsia-500/10 px-3 py-1 rounded-lg border border-fuchsia-500/20">
              {fontSize}px
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-white/40 text-xs font-bold">A</span>
            <input 
              type="range" 
              min="10" 
              max="24" 
              step="1"
              value={fontSize} 
              onChange={(e) => onFontSizeChange(parseInt(e.target.value, 10))}
              className="flex-1 h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-fuchsia-500"
            />
            <span className="text-white/80 text-lg font-bold">A</span>
          </div>
        </div>
      </div>

      {/* SECTION 2: AI BRAIN TRANSPARENCY */}
      <div className="bg-black/40 border border-white/10 rounded-3xl p-6 shadow-lg">
        <h3 className="text-xl font-bold text-fuchsia-400 mb-4 flex items-center gap-2">
          <span>🧠</span> AI Memory Matrix
        </h3>
        <p className="text-sm text-white/60 mb-6">This is exactly what OhMyPy remembers about your coding habits.</p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white/5 border border-white/5 rounded-2xl p-4 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-white mb-1">{stats.questsDone}</span>
            <span className="text-xs uppercase tracking-wider text-white/40 font-bold">Quests Done</span>
          </div>
          <div className="bg-white/5 border border-white/5 rounded-2xl p-4 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-cyan-400 mb-1">{stats.momentsUnlocked}</span>
            <span className="text-xs uppercase tracking-wider text-white/40 font-bold">Moments</span>
          </div>
          
          {Object.entries(stats.mistakes).length === 0 ? (
            <div className="col-span-2 bg-white/5 border border-white/5 rounded-2xl p-4 flex items-center justify-center text-sm text-white/40 font-mono">
              No errors tracked yet! ✨
            </div>
          ) : (
            Object.entries(stats.mistakes).map(([errorName, count]) => (
              <div key={errorName} className="bg-red-500/10 border border-red-500/20 rounded-2xl p-4 flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-bold text-red-400 mb-1">{count}</span>
                <span className="text-[10px] uppercase tracking-wider text-red-300/70 font-bold">{errorName}</span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* SECTION 3: THE DANGER ZONE */}
      <div className="bg-red-950/20 border border-red-500/30 rounded-3xl p-6 shadow-lg">
        <h3 className="text-xl font-bold text-red-500 mb-4 flex items-center gap-2">
          <span>⚠️</span> The Danger Zone
        </h3>
        <p className="text-sm text-white/60 mb-6">Permanently delete your local data. This action cannot be undone.</p>
        
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
            <div>
              <h4 className="text-white font-bold text-sm">Wipe AI Memory Tracker</h4>
              <p className="text-xs text-white/40 mt-1">Clears your tracked SyntaxErrors, TypeErrors, etc.</p>
            </div>
            <button onClick={handleWipeMemory} className="px-4 py-2 bg-red-500/20 hover:bg-red-500/40 text-red-400 text-xs font-bold rounded-lg transition-colors border border-red-500/30">
              Clear Memory
            </button>
          </div>

          <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
            <div>
              <h4 className="text-white font-bold text-sm">Reset Quests Progress</h4>
              <p className="text-xs text-white/40 mt-1">Removes all ✅ checkmarks and saved quest codes.</p>
            </div>
            <button onClick={handleWipeQuests} className="px-4 py-2 bg-red-500/20 hover:bg-red-500/40 text-red-400 text-xs font-bold rounded-lg transition-colors border border-red-500/30">
              Reset Quests
            </button>
          </div>

          <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
            <div>
              <h4 className="text-white font-bold text-sm">Relock OhMyPy Moments</h4>
              <p className="text-xs text-white/40 mt-1">Locks all earned collectible achievements.</p>
            </div>
            <button onClick={handleWipeMoments} className="px-4 py-2 bg-red-500/20 hover:bg-red-500/40 text-red-400 text-xs font-bold rounded-lg transition-colors border border-red-500/30">
              Lock Moments
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}