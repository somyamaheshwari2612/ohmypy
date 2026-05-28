"use client";

import { useState, useEffect } from "react";
import { MOMENTS_CATALOG } from "@/utils/moments";

export default function MomentsDashboard() {
  const [unlockedIds, setUnlockedIds] = useState([]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("ohmypy_unlocked_moments");
      if (saved) setUnlockedIds(JSON.parse(saved));
    }
  }, []);

  const getRarityColors = (rarity) => {
    if (rarity === "legendary") return "bg-amber-500/10 border-amber-500/30 text-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.15)]";
    if (rarity === "rare") return "bg-cyan-500/10 border-cyan-500/30 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.15)]";
    return "bg-fuchsia-500/10 border-fuchsia-500/30 text-fuchsia-300";
  };

  return (
    <div className="w-full h-full p-6 lg:p-10 overflow-y-auto custom-scrollbar flex flex-col items-center">
      <div className="text-center mt-4 mb-10">
        <h2 className="text-3xl font-bold text-white tracking-tight drop-shadow-md">Trophy Room 🏆</h2>
        <p className="text-white/50 text-sm mt-2 font-mono">
          Unlocked {unlockedIds.length} of {MOMENTS_CATALOG.length} OhMyPy Moments
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 w-full max-w-6xl pb-10">
        {MOMENTS_CATALOG.map((moment) => {
          const isUnlocked = unlockedIds.includes(moment.id);
          const rarityStyle = getRarityColors(moment.rarity);

          return (
            <div 
              key={moment.id} 
              className={`p-6 rounded-3xl flex flex-col relative transition-all duration-500 border 
                ${isUnlocked ? `bg-[#0B0914] ${rarityStyle}` : 'bg-white/[0.02] border-white/5 opacity-50 grayscale'}`}
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`text-4xl ${isUnlocked ? 'drop-shadow-lg' : 'opacity-30'}`}>
                  {isUnlocked ? moment.icon : "🔒"}
                </div>
                {isUnlocked && (
                  <span className={`text-[9px] uppercase tracking-widest font-bold px-2 py-1 rounded-full border ${rarityStyle}`}>
                    {moment.rarity}
                  </span>
                )}
              </div>

              <h3 className={`text-lg font-bold ${isUnlocked ? 'text-white' : 'text-white/30'}`}>
                {isUnlocked ? moment.title : "Unknown Moment"}
              </h3>
              
              <p className={`text-sm mt-2 flex-1 leading-relaxed ${isUnlocked ? 'text-white/70' : 'text-white/20'}`}>
                {isUnlocked ? moment.description : "Keep coding, breaking things, and experimenting to unlock this mystery."}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}