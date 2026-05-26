"use client";

import { useState, useEffect, useRef } from "react";
import InteractiveBackground from "@/components/InteractiveBackground";
import CodeEditor from "@/components/CodeEditor";
import { usePyodide } from "@/hooks/usePyodide";
import { getMistakeHistory, recordMistake } from "@/utils/memory";

export default function Home() {
  const [code, setCode] = useState('print("Welcome to OhMyPy! ✨")\n\nname = "Coder"\nprint(f"Welcome to your safe space, {name}!")');
  const [outputHistory, setOutputHistory] = useState([]);
  const [mode, setMode] = useState("teacher");
  const [currentView, setCurrentView] = useState("playground");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const { runCode, isReady, isRunning } = usePyodide();
  const lastCheckedCode = useRef("");

  const addOutput = (newText) => {
    setOutputHistory((prev) => {
      const updatedHistory = [...prev, { id: Date.now(), text: newText }];
      return updatedHistory.slice(-3); 
    });
  };

  const askOhMyPyForHelp = async (brokenCode, rawError) => {
    addOutput("Arre 😭 I see a little mistake. Let me figure this out... ✨");

    try {
      const mistakeData = recordMistake(rawError);
      
      const aiResponse = await fetch("/api/ohmypy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: brokenCode, error: rawError, mode: mode, mistakeContext: mistakeData })
      });

      const aiData = await aiResponse.json();

      if (aiData.error) {
        addOutput(`Oops, my AI brain is sleeping 😭: ${aiData.error}\n\nHere is the raw error:\n${rawError}`);
      } else {
        addOutput(aiData.explanation);
      }
    } catch (fetchError) {
      addOutput(`Network issue 😭 I couldn't reach the backend.\n\nRaw Error:\n${rawError}`);
    }
  };

  const handleRunCode = async () => {
    if (!isReady) return;
    addOutput("Running locally in your browser... ⏳");
    const result = await runCode(code, false); 
    if (result.error) {
      await askOhMyPyForHelp(code, result.error);
    } else {
      addOutput(result.output || "✨ Code ran successfully, but printed nothing.");
    }
  };

  useEffect(() => {
    if (!isReady || !code.trim()) return;
    if (code === lastCheckedCode.current) return;

    const debounceTimer = setTimeout(async () => {
      lastCheckedCode.current = code; 
      const result = await runCode(code, true); 
      if (result.error) {
         await askOhMyPyForHelp(code, result.error);
      }
    }, 7000); // 7 SECONDS THINKING TIME

    return () => clearTimeout(debounceTimer);
  }, [code, isReady, mode]);

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-obsidian flex flex-col p-4 md:p-6 gap-4">
      
      {/* Background Layers */}
      <div className="absolute inset-0 bg-grid-pattern z-0" />
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-fuchsia-600/20 blur-[120px] rounded-full animate-pulse-slow z-0" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-cyan-500/20 blur-[120px] rounded-full animate-pulse-slow z-0" style={{ animationDelay: '3s' }} />
      <div className="absolute top-[30%] left-[30%] w-[40vw] h-[40vw] bg-violet-600/15 blur-[150px] rounded-full animate-pulse-slow z-0" style={{ animationDelay: '6s' }} />
      <InteractiveBackground />

      {/* Sidebar Navigation */}
      {isSidebarOpen && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity" onClick={() => setIsSidebarOpen(false)} />
      )}
      <div className={`absolute top-0 left-0 h-full w-64 glass-panel rounded-none rounded-r-3xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col p-6 ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold text-white tracking-tight">Menu</h2>
          <button onClick={() => setIsSidebarOpen(false)} className="text-white/50 hover:text-white text-xl font-bold">×</button>
        </div>
        <nav className="flex flex-col gap-2">
          <button onClick={() => { setCurrentView("playground"); setIsSidebarOpen(false); }} className={`text-left px-4 py-3 rounded-xl transition-colors ${currentView === "playground" ? "bg-white/10 text-white font-bold" : "text-white/60 hover:bg-white/5 hover:text-white"}`}>💻 Coding Playground</button>
          <button onClick={() => { setCurrentView("quests"); setIsSidebarOpen(false); }} className={`text-left px-4 py-3 rounded-xl transition-colors ${currentView === "quests" ? "bg-white/10 text-white font-bold" : "text-white/60 hover:bg-white/5 hover:text-white"}`}>🎯 Daily Quests</button>
          <button className="text-left px-4 py-3 rounded-xl text-white/40 hover:bg-white/5 hover:text-white/80 transition-colors mt-auto">⚙️ Settings</button>
        </nav>
      </div>

      {/* Header Bar */}
      <header className="glass-panel relative z-10 w-full h-16 shrink-0 flex items-center justify-between px-6 rounded-2xl">
        <div className="flex items-center gap-4">
          <button onClick={() => setIsSidebarOpen(true)} className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white/70 hover:text-white">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-fuchsia-500/30 to-cyan-500/30 border border-white/20 flex items-center justify-center">
            <span className="font-mono text-sm font-bold text-white">{"{ }"}</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white hidden sm:block">OhMyPy</h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
            <div className={`w-2 h-2 rounded-full ${isReady ? 'bg-cyan-400 animate-pulse' : 'bg-fuchsia-500 animate-bounce'}`} />
            <span className="text-xs font-mono text-white/50">{isReady ? "Engine Ready" : "Booting..."}</span>
          </div>

          <div className="relative hidden md:block">
            <select value={mode} onChange={(e) => setMode(e.target.value)} className="appearance-none bg-white/10 hover:bg-white/15 transition-colors border border-white/20 text-white text-sm font-medium py-1.5 pl-4 pr-8 rounded-full outline-none focus:ring-2 focus:ring-fuchsia-500/50 cursor-pointer">
              <option value="teacher" className="bg-[#0B0914] text-white">👨‍🏫 Teacher</option>
              <option value="chill" className="bg-[#0B0914] text-white">😎 Chill</option>
              <option value="funny" className="bg-[#0B0914] text-white">😂 Funny</option>
              <option value="savage" className="bg-[#0B0914] text-white">🔥 Savage</option>
              <option value="anime" className="bg-[#0B0914] text-white">🌸 Anime Senpai</option>
              <option value="mentor" className="bg-[#0B0914] text-white">🧙‍♂️ Mentor</option>
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-white/50 text-xs">▼</div>
          </div>

          <button onClick={handleRunCode} disabled={!isReady || isRunning || currentView !== "playground"} className={`transition-all duration-300 px-5 py-1.5 rounded-full text-sm font-bold text-white border border-white/20 ${(!isReady || isRunning || currentView !== "playground") ? 'bg-white/5 opacity-50 cursor-not-allowed' : 'bg-white/10 hover:bg-white/20 hover:border-white/40'}`}>
            {isRunning ? "Running..." : "Run Code ▶"}
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="relative z-10 flex-1 w-full flex flex-col lg:flex-row gap-4 overflow-hidden">
        
        {/* Left Panel */}
        <section className="glass-panel flex-[3] flex flex-col rounded-3xl overflow-hidden relative group">
          <div className="h-10 border-b border-white/5 flex items-center px-4 bg-white/[0.02]">
            <span className="text-xs font-mono text-white/40">main.py</span>
          </div>
          <div className="flex-1 w-full relative">
            {currentView === "playground" ? (
              <CodeEditor value={code} onChange={(newCode) => setCode(newCode || "")} />
            ) : (
              <div className="flex items-center justify-center h-full text-white/50 font-mono">Quests UI coming soon! 🎯</div>
            )}
          </div>
        </section>

        {/* Right Panel */}
        <section className="glass-panel flex-[2] flex flex-col rounded-3xl overflow-hidden relative">
          <div className="h-10 border-b border-white/5 flex items-center justify-between px-4 bg-white/[0.02]">
            <div className="flex items-center gap-4">
              <span className="text-xs font-mono text-white/80">Output History</span>
            </div>
            {outputHistory.length > 0 && (
              <button onClick={() => setOutputHistory([])} className="text-[10px] uppercase tracking-wider font-bold text-white/40 hover:text-white/80 transition-colors px-2 py-1 rounded bg-white/5 hover:bg-white/10">Clear All</button>
            )}
          </div>
          
          <div className="flex-1 p-6 overflow-auto flex flex-col gap-4">
            {outputHistory.length === 0 ? (
              <div className="flex flex-col items-center justify-center mt-12 gap-4">
                <p className="text-white/30 text-sm font-mono text-center">Waiting for code to run... ✨</p>
                <button onClick={() => setCurrentView("quests")} className="px-4 py-2 rounded-xl bg-gradient-to-r from-fuchsia-500/10 to-cyan-500/10 border border-white/10 text-white/70 hover:text-white hover:border-white/30 transition-all text-sm font-medium flex items-center gap-2">
                  Or try a Daily Quest 🎯
                </button>
              </div>
            ) : (
              outputHistory.map((msg, index) => (
                <div key={msg.id} className={`p-4 rounded-2xl border ${index === outputHistory.length - 1 ? 'bg-white/10 border-white/20 shadow-lg' : 'bg-white/5 border-white/5 opacity-60'}`}>
                  <pre className="text-white/80 font-mono text-sm whitespace-pre-wrap font-sans">{msg.text}</pre>
                </div>
              ))
            )}
          </div>
        </section>

      </div>
    </main>
  );
}