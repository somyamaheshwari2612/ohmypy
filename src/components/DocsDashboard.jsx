"use client";
import { useState, useEffect } from "react";
import { 
  ARC_1_AWAKENING, ARC_2_DECISION_DRAMA, ARC_3_LOOP_KINGDOM, 
  ARC_4_FUNCTION_SORCERY, ARC_5_COLLECTIONS_UNIVERSE, ARC_6_REAL_TINY_APPS 
} from "@/data/arcs";
import { getCompletedQuests } from "@/utils/memory";

const ALL_ARCS = [
  ARC_1_AWAKENING, ARC_2_DECISION_DRAMA, ARC_3_LOOP_KINGDOM, 
  ARC_4_FUNCTION_SORCERY, ARC_5_COLLECTIONS_UNIVERSE, ARC_6_REAL_TINY_APPS
];

// MAGIC TRICK: This variable lives outside the component.
// It survives unmounts, meaning when you come back from the Playground, it remembers where you were!
let cachedTopic = null;

// Flatten the curriculum so we can easily find Next/Prev
const flatCurriculum = [];
ALL_ARCS.forEach(arc => {
  arc.modules.forEach(mod => {
    mod.topics.forEach(t => flatCurriculum.push(t));
    if (mod.miniQuest) flatCurriculum.push(mod.miniQuest);
  });
});

export default function DocsDashboard({ onStartPractice }) {
  const [selectedTopic, setSelectedTopic] = useState(cachedTopic);
  const [completedPractices, setCompletedPractices] = useState({});

  useEffect(() => {
    setCompletedPractices(getCompletedQuests());
  }, [selectedTopic]);

  const handleTopicSelect = (topic) => {
    cachedTopic = topic; // Save it to the permanent cache
    setSelectedTopic(topic);
  };

  // View 1: Topic or Boss Battle Details
  if (selectedTopic) {
    const isBossBattle = !!selectedTopic.successMessage;
    
    // Find Next and Previous Topics
    const currentIndex = flatCurriculum.findIndex(t => t.id === selectedTopic.id);
    const prevTopic = currentIndex > 0 ? flatCurriculum[currentIndex - 1] : null;
    const nextTopic = currentIndex < flatCurriculum.length - 1 ? flatCurriculum[currentIndex + 1] : null;

    return (
      <div className="w-full h-full p-4 md:p-8 overflow-y-auto custom-scrollbar flex flex-col items-center pb-24">
        <div className="w-full max-w-4xl flex flex-col gap-6 relative">
          <button onClick={() => handleTopicSelect(null)} className="self-start text-xs text-white/50 hover:text-white flex items-center gap-2 transition-colors bg-white/5 px-3 py-1.5 rounded-lg mb-2">
            ← Back to Roadmap
          </button>

          <div className={`glass-panel p-6 md:p-8 rounded-3xl border shadow-lg relative overflow-hidden ${isBossBattle ? 'border-amber-500/40 shadow-[0_0_40px_rgba(245,158,11,0.1)]' : 'border-fuchsia-500/20'}`}>
            <h2 className={`text-2xl md:text-3xl font-bold mb-6 drop-shadow-md ${isBossBattle ? 'text-amber-400' : 'text-white'}`}>
              {isBossBattle ? '⚔️ Boss Battle: ' : ''}{selectedTopic.title}
            </h2>
            
            {/* Standard Topic UI */}
            {!isBossBattle && (
              <div className="text-white/80 text-sm md:text-base leading-relaxed flex flex-col gap-6">
                <div>
                  <h4 className="text-fuchsia-300 font-bold mb-2 uppercase tracking-widest text-xs">What Is This?</h4>
                  <p>{selectedTopic.whatIsThis}</p>
                </div>
                
                <div>
                  <h4 className="text-fuchsia-300 font-bold mb-2 uppercase tracking-widest text-xs">Why Python Cares</h4>
                  <p>{selectedTopic.whyPythonCares}</p>
                </div>
                
                <div className="p-5 md:p-6 rounded-2xl bg-black/40 border border-white/10 shadow-inner">
                  <h3 className="text-cyan-400 font-bold mb-4 uppercase tracking-widest text-xs">✨ Basic Example</h3>
                  <pre className="text-amber-200 font-mono text-xs md:text-sm whitespace-pre-wrap mb-4 bg-[#0B0914] p-4 rounded-xl border border-white/5 custom-scrollbar overflow-x-auto">{selectedTopic.basicExample.code}</pre>
                  <p className="text-white/70">{selectedTopic.basicExample.explanation}</p>
                </div>

                <div className="p-5 md:p-6 rounded-2xl bg-red-950/30 border border-red-500/20 shadow-inner flex flex-col gap-2">
                  <h3 className="text-red-400 font-bold uppercase tracking-widest text-xs flex items-center gap-2"><span>🚨</span> {selectedTopic.villainArc.name}</h3>
                  <p className="text-red-200/80">{selectedTopic.villainArc.description}</p>
                </div>

                <div className="p-4 rounded-xl bg-fuchsia-900/20 border border-fuchsia-500/20 text-fuchsia-100">
                  <strong>🧠 Mental Shortcut:</strong> {selectedTopic.mentalShortcut}
                </div>
                
                <div>
                  <h4 className="text-fuchsia-300 font-bold mb-2 uppercase tracking-widest text-xs">Real World Use</h4>
                  <p className="italic text-white/60">{selectedTopic.realWorldUse}</p>
                </div>
              </div>
            )}

            {/* Boss Battle UI */}
            {isBossBattle && (
              <div className="text-white/80 text-sm md:text-base leading-relaxed flex flex-col gap-6">
                <p className="text-lg">{selectedTopic.objective}</p>
                <div className="p-4 rounded-xl bg-amber-900/20 border border-amber-500/20 text-amber-100 italic">
                  <strong>Reward:</strong> {selectedTopic.xpReward} XP upon completion!
                </div>
              </div>
            )}
          </div>

          {/* Interactive Practices */}
          <div className="glass-panel p-6 md:p-8 rounded-3xl border border-cyan-500/20 shadow-[0_0_30px_rgba(34,211,238,0.05)] mt-4">
            <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><span>💻</span> {isBossBattle ? 'Enter the Arena' : 'Mini Practices'}</h3>
            <p className="text-white/50 text-sm mb-6">Test your code safely in the Playground.</p>
            
            <div className="grid grid-cols-1 gap-4">
              {(isBossBattle ? [selectedTopic] : selectedTopic.miniPractices).map(practice => {
                const isSolved = completedPractices[practice.id];
                return (
                  <div key={practice.id} className={`p-5 rounded-2xl border flex flex-col gap-3 transition-all ${isSolved ? 'bg-emerald-900/20 border-emerald-500/30' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}>
                    <div className="flex justify-between items-start">
                      <h4 className={`${isSolved ? 'text-emerald-400' : 'text-cyan-300'} font-bold text-md`}>{practice.title}</h4>
                      {isSolved && <span className="text-emerald-400 text-xl drop-shadow-md" title="Completed!">✅</span>}
                    </div>
                    {!isBossBattle && <p className="text-white/70 text-sm flex-1">{practice.objective}</p>}
                    <button 
                      onClick={() => onStartPractice(practice)}
                      className={`mt-2 w-full py-3 rounded-xl font-bold text-sm transition-all shadow-lg ${isSolved ? 'bg-emerald-600/20 hover:bg-emerald-600/40 text-emerald-300 border border-emerald-500/30' : isBossBattle ? 'bg-amber-600 hover:bg-amber-500 text-white' : 'bg-cyan-600/80 hover:bg-cyan-500 text-white'}`}
                    >
                      {isSolved ? "Practice Again ↻" : "Launch Editor 🚀"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ROADMAP NAVIGATION BUTTONS */}
          <div className="flex justify-between items-center mt-6 w-full">
            {prevTopic ? (
              <button onClick={() => handleTopicSelect(prevTopic)} className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-all text-sm font-bold flex items-center gap-2 max-w-[45%]">
                ← <span className="truncate">{prevTopic.title.replace(/^\d+\.\s*/, '')}</span>
              </button>
            ) : <div />}
            
            {nextTopic && (
              <button onClick={() => handleTopicSelect(nextTopic)} className="px-5 py-3 rounded-xl bg-gradient-to-r from-fuchsia-600/80 to-cyan-600/80 hover:from-fuchsia-500 hover:to-cyan-500 text-white transition-all shadow-lg text-sm font-bold flex items-center gap-2 max-w-[45%]">
                <span className="truncate">{nextTopic.title.replace(/^\d+\.\s*/, '')}</span> →
              </button>
            )}
          </div>

        </div>
      </div>
    );
  }

  // View 2: The Main Roadmap
  return (
    <div className="w-full h-full p-6 lg:p-10 overflow-y-auto custom-scrollbar flex flex-col items-center">
      <div className="text-center mt-4 mb-10 max-w-2xl">
        <h2 className="text-3xl font-bold text-white tracking-tight drop-shadow-md">
          The Python Curriculum 🐍
        </h2>
        <p className="text-white/60 text-sm mt-3 font-mono leading-relaxed">
          From absolute beginner to building your own mini-apps. Follow the path, learn the concepts, and defeat the Boss Battles.
        </p>
        
        <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10 inline-block text-left max-w-xl shadow-inner">
          <p className="text-white/80 text-xs leading-relaxed flex items-start gap-3">
            <span className="text-lg">⚠️</span> 
            <span>
              <strong className="text-white/80">Developer Note:</strong> This curriculum is designed for approachability and mental models, not academic perfection. This material should not be treated as absolute truth. We highly advise cross-referencing with the <a href="https://docs.python.org/3/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors underline decoration-cyan-500/30 underline-offset-2">official Python documentation</a> and practicing on other platforms to deepen your understanding.
            </span>
          </p>
        </div>
      </div>

      <div className="w-full max-w-4xl flex flex-col gap-10 pb-20">
        {ALL_ARCS.map((arc) => (
          <div key={arc.arcId} className="flex flex-col gap-4">
            <div className="border-b border-white/10 pb-2 mb-2">
              <h2 className="text-2xl font-bold text-fuchsia-300">{arc.arcTitle}</h2>
              <p className="text-white/40 text-sm mt-1">{arc.arcGoal}</p>
            </div>

            {arc.modules.map((module) => (
              <div key={module.moduleId} className="glass-panel p-5 rounded-2xl border border-white/5 flex flex-col gap-3">
                <h3 className="text-lg font-bold text-cyan-300 mb-2">{module.moduleTitle}</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {module.topics.map((topic, index) => {
                    const allPractices = topic.miniPractices || [];
                    const isFullySolved = allPractices.length > 0 && allPractices.every(p => completedPractices[p.id]);

                    return (
                      <button 
                        key={topic.id} 
                        onClick={() => handleTopicSelect(topic)}
                        className={`p-4 rounded-xl border transition-all flex items-center justify-between group text-left
                          ${isFullySolved ? 'bg-emerald-900/10 border-emerald-500/30' : 'bg-black/20 border-white/5 hover:border-cyan-500/50 hover:bg-white/5'}`}
                      >
                        <div className="flex items-center gap-3 truncate pr-4">
                          <span className={`text-sm font-bold ${isFullySolved ? 'text-emerald-400' : 'text-white/40'}`}>{index + 1}.</span>
                          <span className={`text-sm font-medium truncate transition-colors ${isFullySolved ? 'text-emerald-100' : 'text-white/80 group-hover:text-cyan-200'}`}>
                            {topic.title.replace(/^\d+\.\s*/, '')}
                          </span>
                        </div>
                        {isFullySolved && <span className="text-emerald-400 text-sm shrink-0">✅</span>}
                      </button>
                    );
                  })}
                  
                  {module.miniQuest && (
                    <button 
                      onClick={() => handleTopicSelect(module.miniQuest)}
                      className={`p-4 rounded-xl border transition-all flex items-center justify-between group text-left col-span-1 md:col-span-2
                        ${completedPractices[module.miniQuest.id] ? 'bg-emerald-900/20 border-emerald-500/50' : 'bg-amber-900/10 border-amber-500/30 hover:bg-amber-900/30 hover:border-amber-400/60'}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-lg">⚔️</span>
                        <span className={`text-sm font-bold uppercase tracking-wider transition-colors ${completedPractices[module.miniQuest.id] ? 'text-emerald-300' : 'text-amber-300 group-hover:text-amber-200'}`}>
                          Boss Battle: {module.miniQuest.title.split(': ')[1] || module.miniQuest.title}
                        </span>
                      </div>
                      {completedPractices[module.miniQuest.id] && <span className="text-emerald-400 text-sm shrink-0">✅ Defeated</span>}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}