"use client";

import { useState, useEffect, useRef } from "react";
import InteractiveBackground from "@/components/InteractiveBackground";
import CodeEditor from "@/components/CodeEditor";
import QuestsDashboard from "@/components/QuestsDashboard";
import MomentsDashboard from "@/components/MomentsDashboard";
import SettingsDashboard from "@/components/SettingsDashboard";
import { usePyodide } from "@/hooks/usePyodide";
import { saveQuestSubmission, recordMistake, updateAndGetStreak, getCompletedQuests, getXPData, addXP } from "@/utils/memory";
import { checkAndUnlockMoments } from "@/utils/moments";
import { Analytics } from "@vercel/analytics/next"
import DocsDashboard from "@/components/DocsDashboard";

export default function Home() {
  const DEFAULT_CODE = 'print("Welcome to OhMyPy! ✨")\n\nname = "Coder"\nprint(f"Welcome to your safe space, {name}!")';
  const [code, setCode] = useState(DEFAULT_CODE);
  const [outputHistory, setOutputHistory] = useState([]);
  const [mode, setMode] = useState("teacher");
  const [currentView, setCurrentView] = useState("playground");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeQuest, setActiveQuest] = useState(null);
  const [playgroundSource, setPlaygroundSource] = useState("quests"); // ADD THIS LINE
  const [isWaitingForInput, setIsWaitingForInput] = useState(false);
  const [livePromptVal, setLivePromptVal] = useState("");
  const sharedBufferRef = useRef(null);
  const [showMobileWarning, setShowMobileWarning] = useState(false);
  const [mcqStatus, setMcqStatus] = useState("idle"); 
  const [selectedOption, setSelectedOption] = useState(null);
  const [achievementPopup, setAchievementPopup] = useState(null);
  const [editorFontSize, setEditorFontSize] = useState(14);
  const [streak, setStreak] = useState(0); 
  const [xpData, setXpData] = useState({ xp: 0, level: 1 });
  const [hasSeenModes, setHasSeenModes] = useState(true); // Default true to avoid hydration mismatch
  const [showAboutModal, setShowAboutModal] = useState(false);
  // CHATBOT STATE
  const [hintQuery, setHintQuery] = useState("");
  const [customTopic, setCustomTopic] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const { runCode, isReady, isRunning, pyodideWorker } = usePyodide();
  const lastCheckedCode = useRef("");
  const isAskingAIRef = useRef(false);

  // ==========================================
  // NAVIGATION HELPERS
  // ==========================================
  const resetPlaygroundState = () => {
    setMcqStatus("idle");
    setHintQuery("");
  };

  const navigateToPlayground = () => {
    if (activeQuest) {
      setActiveQuest(null);
      resetPlaygroundState();
      setCode(localStorage.getItem("ohmypy_playground_cache") || DEFAULT_CODE);
    }
    setCurrentView("playground");
    setIsSidebarOpen(false);
  };

  const navigateToQuests = () => {
    if (activeQuest) {
      setActiveQuest(null);
      resetPlaygroundState();
      setCode(localStorage.getItem("ohmypy_playground_cache") || DEFAULT_CODE);
    }
    setCurrentView("quests");
    setIsSidebarOpen(false);
  };

  const navigateToMoments = () => {
    if (activeQuest) {
      setActiveQuest(null);
      resetPlaygroundState();
      setCode(localStorage.getItem("ohmypy_playground_cache") || DEFAULT_CODE);
    }
    setCurrentView("moments");
    setIsSidebarOpen(false);
  };

  const navigateToSettings = () => {
    if (activeQuest) {
      setActiveQuest(null);
      resetPlaygroundState();
      setCode(localStorage.getItem("ohmypy_playground_cache") || DEFAULT_CODE);
    }
    setCurrentView("settings");
    setIsSidebarOpen(false);
  };

  const navigateToDocs = () => {
    if (activeQuest) {
      setActiveQuest(null);
      resetPlaygroundState();
      setCode(localStorage.getItem("ohmypy_playground_cache") || DEFAULT_CODE);
    }
    setCurrentView("docs");
    setIsSidebarOpen(false);
  };

  // ==========================================
  // LIFECYCLE & CACHING
  // ==========================================
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedCode = localStorage.getItem("ohmypy_playground_cache");
      if (savedCode) setCode(savedCode);

      const savedFontSize = localStorage.getItem("ohmypy_font_size");
      if (savedFontSize) setEditorFontSize(parseInt(savedFontSize, 10));

      setStreak(updateAndGetStreak());
      setXpData(getXPData());

      // NEW: Check if they've interacted with the mode selector before
      const seenModes = localStorage.getItem("ohmypy_has_seen_modes");
      if (!seenModes) {
        setHasSeenModes(false);
      }

      // NEW: Pyaara's First "Hello World" Greeting
      const hasVisited = localStorage.getItem("ohmypy_has_visited");
      if (!hasVisited) {
        setOutputHistory([{
          id: Date.now(),
          text: "Hey Coder! ✨ I'm Pyaara, your AI buddy. I'll be helping you squash bugs and learn Python. Right now I'm in 'Teacher' mode, but if you want me to roast your code or act like an Anime protagonist, click the dropdown menu up top! Let's write some code 😎."
        }]);
        localStorage.setItem("ohmypy_has_visited", "true");
      }
    }
  }, []);
  

  useEffect(() => {
    if (typeof window !== "undefined") {
      if (window.SharedArrayBuffer) {
        sharedBufferRef.current = new SharedArrayBuffer(1024);
      } else {
        sharedBufferRef.current = null;
      }
    }
  }, []);
 
  // ==========================================
  // MOBILE WARNING TIMER
  // ==========================================
  useEffect(() => {
    if (typeof window !== "undefined") {
      // If screen is smaller than 768px (standard mobile/tablet break)
      if (window.innerWidth < 768) {
        const timer = setTimeout(() => {
          setShowMobileWarning(true);
        }, 60000); // 60,000 ms = 60 seconds
        return () => clearTimeout(timer); // Cleanup if they leave early
      }
    }
  }, []);
  const handleResetPlayground = () => {
    if (window.confirm("Are you sure you want to clear your scratchpad?")) {
      localStorage.removeItem("ohmypy_playground_cache");
      setCode(DEFAULT_CODE);
      addOutput("Playground reset to default! 🧹");
    }
  };

  const handleFontSizeChange = (newSize) => {
    setEditorFontSize(newSize);
    localStorage.setItem("ohmypy_font_size", newSize);
  };
  const handleModeChange = (e) => {
    setMode(e.target.value);
    if (!hasSeenModes) {
      setHasSeenModes(true);
      localStorage.setItem("ohmypy_has_seen_modes", "true");
    }
  };

  // ==========================================
  // OUTPUT HELPERS
  // ==========================================
  const addOutput = (newText) => {
    setOutputHistory((prev) => {
      const updatedHistory = [...prev, { id: Date.now() + Math.random(), text: newText }];
      return updatedHistory.slice(-3); 
    });
  };

  const addFinalAIOutput = (newText) => {
    setOutputHistory((prev) => {
      const filtered = prev.filter(msg => !msg.text.includes("let me figure this out") && !msg.text.includes("reading the error"));
      const updatedHistory = [...filtered, { id: Date.now() + Math.random(), text: newText }];
      return updatedHistory.slice(-3);
    });
  };

  const cleanPythonError = (rawError) => {
    if (!rawError) return "";
    const marker = 'File "main.py"';
    if (rawError.includes(marker)) {
      return rawError.substring(rawError.indexOf(marker));
    }
    return rawError; 
  };

  const evaluateMoments = () => {
    const newMoment = checkAndUnlockMoments();
    if (newMoment) {
      setAchievementPopup(newMoment);
      try {
        const chime = new Audio("https://actions.google.com/sounds/v1/cartoon/magic_chime_chord.ogg");
        chime.volume = 0.5; 
        chime.play().catch(e => console.warn("Audio blocked", e));
      } catch (e) {}
      setTimeout(() => setAchievementPopup(null), 6000); 
    }
  };

  // ==========================================
  // EXECUTION & PYAARA LOGIC
  // ==========================================
  const askOhMyPyForHelp = async (brokenCode, rawMessage, questData = null, explicitMode = null) => {
    if (isAskingAIRef.current) return;
    isAskingAIRef.current = true;
    
    addOutput("Arre 😭 let me figure this out... ✨");
    
    try {
      let mistakeData = null;
      if (!explicitMode) {
        mistakeData = recordMistake(rawMessage);
      }
      const handleGenerateCustomQuest = async () => {
    if (!customTopic.trim()) return;
    setIsGenerating(true);
    
    try {
      // Make sure this matches whatever you named your route! (e.g., /api/quests)
      const res = await fetch("/api/quest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: customTopic })
      });
      
      const data = await res.json();
      if (data.quest) {
        onStartQuest(data.quest); // This sends it straight to page.js!
      } else {
        alert("Pyaara got confused making that quest. Try a simpler topic!");
      }
    } catch (error) {
      alert("Network error while asking Pyaara.");
    } finally {
      setIsGenerating(false);
      setCustomTopic(""); // Reset input
    }
  };
      const aiResponse = await fetch("/api/ohmypy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          code: brokenCode, 
          error: rawMessage, 
          mode: explicitMode || mode, 
          mistakeContext: mistakeData, 
          questContext: questData 
        })
      });
      const aiData = await aiResponse.json();
      
      if (aiData.error) {
        addFinalAIOutput(`❌ AI Error: ${aiData.error}\n\nRaw Output:\n${cleanPythonError(rawMessage)}`);
      } else if (!aiData.explanation) {
        addFinalAIOutput(`Arre 😭 Pyaara's brain got confused.\n\nRaw Output:\n${cleanPythonError(rawMessage)}`);
      } else {
        addFinalAIOutput(aiData.explanation);
      }

      evaluateMoments();
    } catch (fetchError) {
      addFinalAIOutput(`Network issue 😭 couldn't reach Pyaara.\n\nRaw Output:\n${cleanPythonError(rawMessage)}`);
    } finally {
      isAskingAIRef.current = false;
    }
  };

  const handleAskHint = async () => {
    if (!hintQuery.trim()) return;
    addOutput(`> You: ${hintQuery}`);
    await askOhMyPyForHelp(code, hintQuery, activeQuest, "hint");
    setHintQuery("");
  };

  const handleMcqSelect = async (option) => {
    setSelectedOption(option);
    if (option === activeQuest.correctOption) {
      setMcqStatus("correct");
      
      const isFirstTime = !getCompletedQuests()[activeQuest.id];
      saveQuestSubmission(activeQuest.id, option);
      
      if (isFirstTime) {
        const xpResult = addXP(activeQuest.xpReward || 10);
        setXpData({ xp: xpResult.xp, level: xpResult.level });
        if (xpResult.leveledUp) {
          setAchievementPopup({ icon: "🌟", title: `Level ${xpResult.level} Reached!`, description: "You're getting so much stronger! Pyaara is proud 😭✨" });
        }
      }
      
      evaluateMoments();
      addOutput(`🎉 ${activeQuest.successMessage || "Quest Complete! ✨"}`);
    } else {
      setMcqStatus("incorrect");
    }
  };

  const handleMcqReset = () => {
    setMcqStatus("idle");
    setSelectedOption(null);
  };

  const handleSendTerminalInput = () => {
    if (!sharedBufferRef.current || !livePromptVal) return;
    const ia = new Int32Array(sharedBufferRef.current);
    for (let i = 0; i < livePromptVal.length; i++) {
      ia[i + 1] = livePromptVal.charCodeAt(i);
    }
    ia[livePromptVal.length + 1] = 0; 
    Atomics.store(ia, 0, 1);
    Atomics.notify(ia, 0, 1);
    addOutput(`> Input typed: ${livePromptVal}`);
    setLivePromptVal("");
    setIsWaitingForInput(false);
  };

  const handleRunCode = async () => {
    if (!isReady) return;
    addOutput("Running execution stack... ⏳");

    if (!sharedBufferRef.current) {
      const result = await runCode(code, false, ""); 
      
      if (activeQuest) {
        if (result.error && result.error.trim() !== "") {
          await askOhMyPyForHelp(code, result.error, activeQuest);
        } else {
          const actualOutput = (result.results || result.output || "").trim();
const expectedOutput = (activeQuest.expectedOutput || "").trim();

let isCorrect = false;
let mismatchError = "";

// ✨ THE FIX: Handle dynamic input quests
if (expectedOutput === "DYNAMIC") {
  // Check if their code contains all the required keywords
  const missingSyntax = (activeQuest.requiredSyntax || []).filter(syntax => !code.includes(syntax));
  
  if (missingSyntax.length === 0) {
    isCorrect = true;
  } else {
    isCorrect = false;
    mismatchError = `LogicError: You are missing required code keywords! Make sure you are using: ${missingSyntax.join(", ")}`;
  }
} 
// Normal strict output checking
else {
  if (actualOutput === expectedOutput) {
    isCorrect = true;
  } else {
    isCorrect = false;
    mismatchError = `LogicError: Output mismatch.\nExpected: '${expectedOutput}'\nGot: '${actualOutput}'`;
  }
}

if (isCorrect) {
  // SUCCESS! Run your normal win sequence
  const isFirstTime = !getCompletedQuests()[activeQuest.id];
  saveQuestSubmission(activeQuest.id, code);
  
  if (isFirstTime) {
    const xpResult = addXP(activeQuest.xpReward || 10);
    setXpData({ xp: xpResult.xp, level: xpResult.level });
    if (xpResult.leveledUp) {
      setAchievementPopup({ icon: "🌟", title: `Level ${xpResult.level} Reached!`, description: "You're getting so much stronger! Pyaara is proud 😭✨" });
    }
  }
  
  evaluateMoments();
  addOutput(`🎉 ${activeQuest.successMessage || "Quest Complete! ✨"}`);
} else {
  // FAILURE! Wake up Pyaara
  addOutput(`> Your Output:\n${actualOutput || "[Nothing printed]"}`); // Sanity check for the user
  await askOhMyPyForHelp(code, mismatchError, activeQuest);
}
        }
      } else {
        if (result.error && result.error.trim() !== "") {
          // ALWAYS WAKE PYAARA FOR PLAYGROUND ERRORS
          await askOhMyPyForHelp(code, result.error, null);
        } else {
          addOutput(result.output || "✨ Code executed successfully with zero output returns.");
        }
      }
      return; 
    }

    new Int32Array(sharedBufferRef.current).fill(0);
    const worker = pyodideWorker; 
    if (!worker) return;
    const messageId = Date.now();
    
    // INFINITE LOOP TRAP (4 seconds max execution time)
    const timeoutId = setTimeout(async () => {
      worker.removeEventListener("message", handleWorkerResponse);
      const loopError = "TimeoutError: Infinite loop detected! Your code took too long to run and froze the engine. Check your 'while' loops for a missing break or increment!";
      
      if (activeQuest) {
        await askOhMyPyForHelp(code, loopError, activeQuest);
      } else {
        // ALWAYS WAKE PYAARA FOR PLAYGROUND INFINITE LOOPS
        await askOhMyPyForHelp(code, loopError, null);
      }
    }, 4000);
    
    const handleWorkerResponse = async (e) => {
      if (e.data.id === messageId) {
        if (e.data.status === "WAITING_FOR_INPUT") {
          clearTimeout(timeoutId); // Pause the infinite loop trap while waiting for user typing
          setIsWaitingForInput(true);
          addOutput("⚠️ Python is waiting for input! Provide a value in the command field below.");
          return;
        }

        if (e.data.status === "COMPLETE") {
          clearTimeout(timeoutId); // Code finished successfully, clear the trap
          worker.removeEventListener("message", handleWorkerResponse);
          const result = e.data;

          if (activeQuest) {
            if (result.error && result.error.trim() !== "") {
              await askOhMyPyForHelp(code, result.error, activeQuest);
            } else {
              const actualOutput = (result.results || result.output || "").trim();
const expectedOutput = (activeQuest.expectedOutput || "").trim();

let isCorrect = false;
let mismatchError = "";

// ✨ THE FIX: Handle dynamic input quests
if (expectedOutput === "DYNAMIC") {
  // Check if their code contains all the required keywords
  const missingSyntax = (activeQuest.requiredSyntax || []).filter(syntax => !code.includes(syntax));
  
  if (missingSyntax.length === 0) {
    isCorrect = true;
  } else {
    isCorrect = false;
    mismatchError = `LogicError: You are missing required code keywords! Make sure you are using: ${missingSyntax.join(", ")}`;
  }
} 
// Normal strict output checking
else {
  if (actualOutput === expectedOutput) {
    isCorrect = true;
  } else {
    isCorrect = false;
    mismatchError = `LogicError: Output mismatch.\nExpected: '${expectedOutput}'\nGot: '${actualOutput}'`;
  }
}

if (isCorrect) {
  // SUCCESS! Run your normal win sequence
  const isFirstTime = !getCompletedQuests()[activeQuest.id];
  saveQuestSubmission(activeQuest.id, code);
  
  if (isFirstTime) {
    const xpResult = addXP(activeQuest.xpReward || 10);
    setXpData({ xp: xpResult.xp, level: xpResult.level });
    if (xpResult.leveledUp) {
      setAchievementPopup({ icon: "🌟", title: `Level ${xpResult.level} Reached!`, description: "You're getting so much stronger! Pyaara is proud 😭✨" });
    }
  }
  
  evaluateMoments();
  addOutput(`🎉 ${activeQuest.successMessage || "Quest Complete! ✨"}`);
} else {
  // FAILURE! Wake up Pyaara
  addOutput(`> Your Output:\n${actualOutput || "[Nothing printed]"}`); // Sanity check for the user
  await askOhMyPyForHelp(code, mismatchError, activeQuest);
}
            }
          } else {
            if (result.error && result.error.trim() !== "") {
              // ALWAYS WAKE PYAARA FOR PLAYGROUND WORKER ERRORS
              await askOhMyPyForHelp(code, result.error, null);
            } else {
              addOutput(result.results || "✨ Code executed successfully with zero output returns.");
            }
          }
        }
      }
    };

    worker.addEventListener("message", handleWorkerResponse);
    worker.postMessage({ id: messageId, pythonCode: code, isCheckOnly: false, sharedBuffer: sharedBufferRef.current });
  };

  useEffect(() => {
    if (currentView === "playground" && !activeQuest && code) {
      localStorage.setItem("ohmypy_playground_cache", code);
    }
  }, [code, currentView, activeQuest]);

  useEffect(() => {
    if (!isReady || !code.trim() || currentView !== "playground" || activeQuest?.type === "predict-output") return;
    if (code === lastCheckedCode.current) return;

    const debounceTimer = setTimeout(async () => {
      if (isRunning || isAskingAIRef.current) return; 
      
      lastCheckedCode.current = code;
      const result = await runCode(code, true, ""); 
      if (result.error && result.error.trim() !== "") {
         // ALWAYS WAKE PYAARA FOR PLAYGROUND OBSERVER ERRORS
         await askOhMyPyForHelp(code, result.error, null);
      }
    }, 12000); 

    return () => clearTimeout(debounceTimer);
  }, [code, isReady, currentView, activeQuest, isRunning]);

  return (
    <main className="relative h-[100dvh] w-screen overflow-hidden bg-obsidian flex flex-col p-4 md:p-6 gap-4">
      
      {/* MOBILE-OPTIMIZED BACKGROUND ELEMENTS */}
      <div className="absolute inset-0 bg-grid-pattern z-0 pointer-events-none" />
      <div className="absolute top-[-10%] left-[-10%] w-[300px] h-[300px] md:w-[50vw] md:h-[50vw] bg-fuchsia-600/30 md:bg-fuchsia-600/20 blur-[70px] md:blur-[120px] rounded-full animate-pulse-slow z-0 pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[350px] h-[350px] md:w-[60vw] md:h-[60vw] bg-cyan-500/30 md:bg-cyan-500/20 blur-[70px] md:blur-[120px] rounded-full animate-pulse-slow z-0 pointer-events-none" style={{ animationDelay: '3s' }} />
      <div className="absolute top-[30%] left-[30%] w-[250px] h-[250px] md:w-[40vw] md:h-[40vw] bg-violet-600/25 md:bg-violet-600/15 blur-[70px] md:blur-[150px] rounded-full animate-pulse-slow z-0 pointer-events-none" style={{ animationDelay: '6s' }} />
      
      <InteractiveBackground />

      {/* ACHIEVEMENT POPUP WITH DYNAMIC RARITY GLOW */}
      {achievementPopup && (
        <div className={`fixed bottom-10 right-10 z-[100] bg-black/90 backdrop-blur-xl border p-6 rounded-2xl animate-slide-up flex gap-5 items-center max-w-sm transition-all duration-500
          ${achievementPopup.rarity === 'legendary' ? 'border-amber-500/50 shadow-[0_0_40px_rgba(251,191,36,0.3)]' : 
            achievementPopup.rarity === 'rare' ? 'border-cyan-500/50 shadow-[0_0_40px_rgba(34,211,238,0.3)]' : 
            'border-fuchsia-500/50 shadow-[0_0_40px_rgba(217,70,239,0.3)]'}`}
        >
          <div className="text-5xl drop-shadow-md animate-bounce">{achievementPopup.icon || "🌟"}</div>
          <div className="flex-1">
            <div className={`text-[10px] font-bold uppercase tracking-widest mb-1 flex items-center gap-1
              ${achievementPopup.rarity === 'legendary' ? 'text-amber-400' : 
                achievementPopup.rarity === 'rare' ? 'text-cyan-400' : 'text-fuchsia-400'}`}
            >
              <span>✨</span> {achievementPopup.rarity ? `${achievementPopup.rarity} MOMENT UNLOCKED` : 'LEVEL UP'}
            </div>
            <h4 className="text-white font-bold text-lg leading-tight">{achievementPopup.title}</h4>
            <p className="text-white/70 text-sm mt-1 leading-snug">{achievementPopup.description}</p>
          </div>
          <button onClick={() => setAchievementPopup(null)} className="absolute top-3 right-4 text-white/30 hover:text-white">✕</button>
        </div>
      )}

      {isSidebarOpen && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity" onClick={() => setIsSidebarOpen(false)} />
      )}
      <div className={`absolute top-0 left-0 h-full w-64 glass-panel rounded-none rounded-r-3xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col p-6 ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold text-white tracking-tight">Menu</h2>
          <button onClick={() => setIsSidebarOpen(false)} className="text-white/50 hover:text-white text-xl font-bold">×</button>
        </div>
        <nav className="flex flex-col gap-2 h-full">
          <button onClick={navigateToPlayground} className={`text-left px-4 py-3 rounded-xl transition-colors ${currentView === "playground" ? "bg-white/10 text-white font-bold" : "text-white/60 hover:bg-white/5 hover:text-white"}`}>💻 Coding Playground</button>
          <button onClick={navigateToQuests} className={`text-left px-4 py-3 rounded-xl transition-colors ${currentView === "quests" ? "bg-white/10 text-white font-bold" : "text-white/60 hover:bg-white/5 hover:text-white"}`}>🎯 Daily Quests</button>
         <button onClick={navigateToDocs} className={`text-left px-4 py-3 rounded-xl transition-colors ${currentView === "docs" ? "bg-white/10 text-white font-bold" : "text-white/60 hover:bg-white/5 hover:text-white"}`}>📖 How To Not Anger Python</button>
          <button onClick={navigateToMoments} className={`text-left px-4 py-3 rounded-xl transition-colors ${currentView === "moments" ? "bg-white/10 text-white font-bold" : "text-white/60 hover:bg-white/5 hover:text-white"}`}>🏆 OhMyPy Moments</button>
          <button onClick={navigateToSettings} className={`text-left px-4 py-3 rounded-xl transition-colors ${currentView === "settings" ? "bg-white/10 text-white font-bold" : "text-white/60 hover:bg-white/5 hover:text-white"}`}>⚙️ Settings</button>
          {/* ADD THIS MOBILE-ONLY MODE SELECTOR */}
          <div className="lg:hidden mt-4 px-4 flex flex-col gap-2">
            <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Pyaara's Mood</span>
            <select 
              value={mode} 
              onChange={handleModeChange} 
              className={`appearance-none bg-white/5 hover:bg-white/10 transition-colors border text-white text-sm font-medium py-2 px-3 rounded-xl outline-none focus:border-fuchsia-500/50 cursor-pointer w-full
                ${!hasSeenModes ? 'border-fuchsia-400 animate-pulse shadow-[0_0_15px_rgba(217,70,239,0.3)]' : 'border-white/10'}
              `}
            >
              <option value="teacher" className="bg-[#0B0914] text-white">👨‍🏫 Teacher</option>
              <option value="chill" className="bg-[#0B0914] text-white">😎 Chill</option>
              <option value="funny" className="bg-[#0B0914] text-white">😂 Funny</option>
              <option value="savage" className="bg-[#0B0914] text-white">🔥 Savage</option>
              <option value="anime" className="bg-[#0B0914] text-white">🌸 Anime Senpai</option>
              <option value="mentor" className="bg-[#0B0914] text-white">🧙‍♂️ Mentor</option>
            </select>
          </div>
          <div className="mt-auto pt-6 border-t border-white/5 flex flex-col items-center justify-center gap-1 opacity-50 hover:opacity-100 transition-opacity">
            <span className="text-[9px] uppercase tracking-widest text-white/50 font-bold">Powered by</span>
            <span className="text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-cyan-400">Pyaara 😼</span>
          </div>
        </nav>
      </div>

      <header className="glass-panel relative z-10 w-full h-16 shrink-0 flex items-center justify-between px-4 lg:px-6 rounded-2xl gap-4">
        
        <div className="flex items-center gap-4 shrink-0">
          <button onClick={() => setIsSidebarOpen(true)} className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white/70 hover:text-white">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          </button>
          {/* CLICKABLE LOGO WRAPPER */}
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => setShowAboutModal(true)}
            title="About OhMyPy"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-fuchsia-500/30 to-cyan-500/30 border border-white/20 flex items-center justify-center group-hover:border-fuchsia-400 group-hover:shadow-[0_0_15px_rgba(217,70,239,0.3)] transition-all">
              <span className="font-mono text-sm font-bold text-white">{"{ }"}</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white hidden sm:block group-hover:text-fuchsia-300 transition-colors">OhMyPy</h1>
          </div>
        </div>

        <div className="hidden lg:flex flex-1 justify-center min-w-0">
          <div className="flex items-center bg-white/5 border border-white/10 p-1 rounded-full shadow-inner">
            <button onClick={navigateToPlayground} className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap ${currentView === "playground" ? "bg-white/20 text-white shadow-md" : "text-white/50 hover:text-white/80"}`}>Playground</button>
            <button onClick={navigateToQuests} className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap ${currentView === "quests" ? "bg-white/20 text-white shadow-md" : "text-white/50 hover:text-white/80"}`}>Quests 🎯</button>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-4 shrink-0">
          
          <div className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 shadow-inner">
            <span className="text-sm">🔥</span>
            <span className="text-xs font-bold font-mono text-orange-400">{streak}</span>
          </div>

          <div className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 shadow-inner">
            <span className="text-sm">⭐</span>
            <span className="text-xs font-bold font-mono text-violet-400">Lvl {xpData?.level || 1} ({(xpData?.xp || 0) % 100}/100 XP)</span>
          </div>

          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
            <div className={`w-2 h-2 rounded-full ${isReady ? 'bg-cyan-400 animate-pulse' : 'bg-fuchsia-500 animate-bounce'}`} />
            <span className="text-xs font-mono text-white/50">{isReady ? "Ready" : "Booting..."}</span>
          </div>

          <div className="relative hidden lg:block">
            <select 
                value={mode} 
                onChange={handleModeChange} 
                className={`appearance-none hover:bg-white/15 transition-colors border text-white text-sm font-medium py-1.5 pl-4 pr-8 rounded-full outline-none focus:ring-2 focus:ring-fuchsia-500/50 cursor-pointer
                  ${!hasSeenModes ? 'bg-fuchsia-900/40 border-fuchsia-400 animate-pulse shadow-[0_0_15px_rgba(217,70,239,0.3)]' : 'bg-white/10 border-white/20'}
                `}
              >
                <option value="teacher" className="bg-[#0B0914] text-white">👨‍🏫 Teacher</option>
                <option value="chill" className="bg-[#0B0914] text-white">😎 Chill</option>
                <option value="funny" className="bg-[#0B0914] text-white">😂 Funny</option>
                <option value="savage" className="bg-[#0B0914] text-white">🔥 Savage</option>
                <option value="anime" className="bg-[#0B0914] text-white">🌸 Anime Senpai</option>
                <option value="mentor" className="bg-[#0B0914] text-white">🧙‍♂️ Mentor</option>
              </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-white/50 text-xs">▼</div>
          </div>

          <button onClick={handleRunCode} disabled={!isReady || isRunning || currentView !== "playground" || activeQuest?.type === "predict-output"} className={`transition-all duration-300 px-5 py-1.5 rounded-full text-sm font-bold text-white border border-white/20 whitespace-nowrap ${(!isReady || isRunning || currentView !== "playground" || activeQuest?.type === "predict-output") ? 'bg-white/5 opacity-50 cursor-not-allowed' : 'bg-white/10 hover:bg-white/20 hover:border-white/40'}`}>
            {isRunning ? "Running..." : "Run Code ▶"}
          </button>
        </div>
      </header>

      <div className="relative z-10 flex-1 w-full flex flex-col lg:flex-row gap-4 overflow-hidden">
        
        <section className="glass-panel flex-[3] flex flex-col rounded-3xl overflow-hidden relative group">
          <div className="h-10 border-b border-white/5 flex items-center justify-between px-4 bg-white/[0.02]">
            <div className="flex items-center gap-2">
              {activeQuest && (
                <button 
                  onClick={() => playgroundSource === "docs" ? navigateToDocs() : navigateToQuests()} 
                  className="text-[10px] md:text-xs text-white/50 hover:text-white flex items-center gap-1 transition-colors bg-white/5 px-2 py-1 rounded"
                >
                  ← <span className="hidden sm:inline">{playgroundSource === "docs" ? "Back to Curriculum" : "Back to Quests"}</span><span className="sm:hidden">Back</span>
                </button>
              )}
              <span className="text-xs font-mono text-white/40 flex items-center gap-3">
                {currentView === "playground" ? (activeQuest ? `quest_${activeQuest.id}.py` : "main.py") : currentView === "quests" ? "quest_board.py" : currentView === "docs" ? "survival_guide.py" : currentView === "moments" ? "trophy_room.py" : "settings.py"}

                {(currentView === "playground" && !activeQuest) && (
                  <button onClick={handleResetPlayground} title="Reset Playground" className="text-white/20 hover:text-red-400 transition-colors p-1 rounded hover:bg-white/5">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                  </button>
                )}
              </span>
            </div>
            
            {(currentView === "playground" && activeQuest) && (
              <button onClick={navigateToPlayground} className="text-[9px] md:text-[10px] uppercase tracking-wider font-bold text-red-400/60 hover:text-red-400 transition-colors px-2 py-1 rounded bg-white/5 hover:bg-white/10 shrink-0">
                Exit <span className="hidden sm:inline">to Normal Editor</span>
              </button>
            )}
          </div>
          
          <div className="flex-1 w-full relative flex flex-col overflow-y-auto max-h-[calc(100vh-120px)] custom-scrollbar">
            {currentView === "playground" ? (
              <>
                {activeQuest && (
                  <div className="bg-fuchsia-900/30 border-b border-fuchsia-500/20 p-4 px-6 flex flex-col gap-1 shrink-0">
                    <span className="text-[10px] uppercase tracking-wider text-fuchsia-300 font-bold">Objective</span>
                    <span className="text-[18px] text-white/90 font-medium leading-relaxed">{activeQuest.objective}</span>
                    
                    {activeQuest && !activeQuest.isVerified && (
                      <div className="mt-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 flex flex-col gap-1">
                        <span className="text-md uppercase tracking-widest text-red-400 font-bold flex items-center gap-1">
                          <span>⚠️</span> BETA FEATURE: SANITY WARNING
                        </span>
                        <span className="text-md text-red-200/70 italic leading-relaxed">
                          Pyaara is an AI in the testing phase and is highly prone to mistakes, hallucinations, and pedantic formatting rules (like failing you over a single space). If this quest doesn't make sense, skip it before you lose your sanity!
                        </span>
                      </div>
                    )}
                  </div>
                )}

                <div className="flex-1 w-full relative flex flex-col">
                  {activeQuest && activeQuest.type === "predict-output" ? (
                    <div className="p-8 flex flex-col gap-6 max-w-xl mx-auto mt-4">
                      <div className="p-6 rounded-2xl bg-black/40 border border-white/10 font-mono text-sm text-amber-200 whitespace-pre-wrap leading-relaxed shadow-inner">
                        {activeQuest.startingCode}
                      </div>

                      {mcqStatus === "idle" && (
                        <div className="grid grid-cols-2 gap-4">
                          {activeQuest.options?.map((opt) => (
                            <button key={opt} onClick={() => handleMcqSelect(opt)} className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-fuchsia-500/50 hover:shadow-[0_0_15px_rgba(217,70,239,0.2)] transition-all text-white font-mono text-lg font-bold shadow-lg">
                              {opt}
                            </button>
                          ))}
                        </div>
                      )}

                      {mcqStatus === "correct" && (
                        <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center shadow-lg">
                          <h3 className="text-xl font-bold text-emerald-400 mb-3">🎉 Nailed it!</h3>
                          <p className="text-emerald-100/90 text-sm mb-6 leading-relaxed">{activeQuest.explanation}</p>
                          <button 
                            onClick={() => playgroundSource === "docs" ? navigateToDocs() : navigateToQuests()} 
                            className="px-6 py-2.5 bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/50 text-emerald-300 font-bold rounded-xl transition-all text-sm"
                          >
                            {playgroundSource === "docs" ? "Back to Curriculum 📖" : "Back to Quests 🎯"}
                          </button>
                        </div>
                      )}

                      {mcqStatus === "incorrect" && (
                        <div className="p-6 rounded-2xl bg-red-500/10 border border-red-500/30 text-center shadow-lg flex flex-col items-center gap-4">
                          <h3 className="text-xl font-bold text-red-400">Oops! Not quite.</h3>
                          <p className="text-red-200/80 text-sm">You selected: <span className="font-mono font-bold text-red-300">{selectedOption}</span></p>
                          <button onClick={handleMcqReset} className="px-6 py-2.5 bg-white/5 hover:bg-white/10 border border-white/20 text-white font-bold rounded-xl transition-all text-sm">Try Again ↻</button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <>
                      <div className="flex-1 w-full relative min-h-[350px] shrink-0">
                        <CodeEditor value={code} onChange={(newCode) => setCode(newCode || "")} fontSize={editorFontSize} />
                      </div>
                      
                      {isWaitingForInput && (
                        <div className="h-16 shrink-0 border-t border-fuchsia-500/30 bg-fuchsia-950/20 p-3 px-6 flex items-center gap-4 animate-pulse-slow">
                          <div className="text-xs font-mono text-fuchsia-300 uppercase tracking-widest font-bold">Input Required:</div>
                          <input 
                            type="text" value={livePromptVal} onChange={(e) => setLivePromptVal(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSendTerminalInput()}
                            placeholder="Type input data value here and hit Enter..."
                            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-1.5 text-white font-mono text-sm outline-none focus:border-fuchsia-400 transition-colors"
                            autoFocus
                          />
                          <button onClick={handleSendTerminalInput} className="px-4 py-1.5 bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-bold text-xs rounded-xl transition-colors">Send ⏎</button>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </>
            ) : currentView === "quests" ? (
              
              <QuestsDashboard onStartQuest={(quest) => {
                setActiveQuest(quest);
                setCode(quest.startingCode);
                setMcqStatus("idle");
                setOutputHistory([]);
                setPlaygroundSource("quests"); // <-- ADD THIS
                setCurrentView("playground");
                addOutput(`Quest Loaded: ${quest.title}`);
              }} />
              ) : currentView === "docs" ? (
              <DocsDashboard onStartPractice={(practiceQuest) => {
                setActiveQuest(practiceQuest);
                setCode(practiceQuest.startingCode);
                setMcqStatus("idle");
                setOutputHistory([]);
                setPlaygroundSource("docs"); // <-- ADD THIS
                setCurrentView("playground");
                addOutput(`Mini Practice Loaded: ${practiceQuest.title}`);
              }} />// NEW COMPONENT RENDER
            ) : currentView === "moments" ? (
              <MomentsDashboard />
            ) : (
              <SettingsDashboard fontSize={editorFontSize} onFontSizeChange={handleFontSizeChange} />
            )}
          </div>
        </section>

        {/* Right Side: Rolling AI Outputs */}
        <section className="glass-panel flex-[2] flex flex-col rounded-3xl overflow-hidden relative">
          <div className="h-10 border-b border-white/5 flex items-center justify-between px-4 bg-white/[0.02]">
            <span className="text-xs font-mono text-white/80">Output History</span>
            {outputHistory.length > 0 && (
              <button onClick={() => setOutputHistory([])} className="text-[10px] uppercase tracking-wider font-bold text-white/40 hover:text-white/80 transition-colors px-2 py-1 rounded bg-white/5 hover:bg-white/10">Clear All</button>
            )}
          </div>
          
          <div className="flex-1 p-6 overflow-auto flex flex-col gap-4 custom-scrollbar">
            {outputHistory.length === 0 ? (
              <div className="flex flex-col items-center justify-center mt-12 gap-4">
                <p className="text-white/30 text-sm font-mono text-center">Waiting for code to run... ✨</p>
                <button onClick={navigateToQuests} className="px-4 py-2 rounded-xl bg-gradient-to-r from-fuchsia-500/10 to-cyan-500/10 border border-white/10 text-white/70 hover:text-white hover:border-white/30 transition-all text-sm font-medium flex items-center gap-2">
                  Or try a Daily Quest 🎯
                </button>
              </div>
            ) : (
              outputHistory.map((msg, index) => (
                <div key={msg.id} className={`p-4 rounded-2xl border transition-all duration-300 ${index === outputHistory.length - 1 ? 'bg-white/10 border-white/20 shadow-lg' : 'bg-white/5 border-white/5 opacity-60'}`}>
                  <pre className="text-white/80 font-mono text-sm whitespace-pre-wrap font-sans">{msg.text}</pre>
                </div>
              ))
            )}
          </div>

          {/* CHATBOT FEATURE: ASK FOR HINT */}
          {currentView === "playground" && activeQuest && (
            <div className="p-4 border-t border-white/10 bg-white/[0.02] shrink-0 flex items-center gap-3">
              <input 
                type="text" 
                value={hintQuery}
                onChange={(e) => setHintQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAskHint()}
                placeholder="Ask Pyaara for a hint... 😼"
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white text-sm outline-none focus:border-fuchsia-400 transition-colors"
              />
              <button onClick={handleAskHint} className="px-5 py-2 bg-fuchsia-600/80 hover:bg-fuchsia-500 text-white font-bold text-sm rounded-xl transition-colors">
                Ask
              </button>
            </div>
          )}
        </section>
        <Analytics />
      </div>
      {/* 📱 60-SECOND MOBILE WARNING POPUP */}
      {showMobileWarning && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] bg-fuchsia-950/90 backdrop-blur-xl border border-fuchsia-500/50 p-4 px-5 rounded-2xl shadow-2xl flex items-start gap-4 w-[90vw] max-w-sm animate-slide-up">
          <div className="text-2xl drop-shadow-md animate-bounce">💻</div>
          <div className="flex-1">
            <h4 className="text-fuchsia-300 font-bold text-sm tracking-wide mb-1">Pro Tip!</h4>
            <p className="text-fuchsia-100/80 text-xs leading-relaxed">
              OhMyPy works on your phone, but for the ultimate coding experience, try opening this on your Laptop or PC!
            </p>
          </div>
          <button onClick={() => setShowMobileWarning(false)} className="text-fuchsia-500/50 hover:text-fuchsia-300 transition-colors">✕</button>
        </div>
      )}

      {/* ✨ CUBE ANIMATED SIGNATURE FOOTER */}
      <div className="fixed bottom-2 right-4 md:right-6 z-50 flex items-center gap-1.5 text-[10px] lg:text-xs font-mono text-white/100 opacity-80 hover:opacity-100 transition-opacity duration-300">
        <span>Made with broken code & big dreams by</span>
        <div className="h-[14px] md:h-[16px] overflow-hidden relative w-[45px]">
          <div className="animate-cube-flip flex flex-col text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-cyan-400 font-bold">
            <span className="h-[14px] md:h-[16px] flex items-center">Somya</span>
            <span className="h-[14px] md:h-[16px] flex items-center">Suha</span>
            <span className="h-[14px] md:h-[16px] flex items-center">SaMi</span>
            <span className="h-[14px] md:h-[16px] flex items-center">SM</span>
            <span className="h-[14px] md:h-[16px] flex items-center">Somya</span> {/* Duplicate to make the loop seamless! */}
          </div>
        </div>
      </div>

      {/* INLINE CSS FOR THE CUBE ANIMATION */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes cube-flip {
          0%, 20% { transform: translateY(0); }
          25%, 45% { transform: translateY(calc(-100% / 5)); }
          50%, 70% { transform: translateY(calc(-200% / 5)); }
          75%, 95% { transform: translateY(calc(-300% / 5)); }
          100% { transform: translateY(calc(-400% / 5)); }
        }
        .animate-cube-flip {
          animation: cube-flip 12s infinite cubic-bezier(0.4, 0, 0.2, 1);
        }
      `}} />
      {/* ✨ ABOUT OHMYPY MODAL */}
      {showAboutModal && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center px-4">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setShowAboutModal(false)} />
          
          {/* Modal Box */}
          <div className="relative w-full max-w-2xl bg-black/80 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl flex flex-col gap-6 animate-slide-up overflow-y-auto max-h-[85vh] custom-scrollbar">
            
            <button 
              onClick={() => setShowAboutModal(false)} 
              className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors p-2 rounded-full hover:bg-white/10"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>

            <div className="flex flex-col gap-2">
              <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-cyan-400 tracking-tight">OhMyPy</h2>
              <p className="text-white/70 font-mono text-sm">A gamified, empathetic safe space to learn Python.</p>
            </div>

            <div className="flex flex-col gap-6 mt-4">
              <section>
                <h3 className="text-fuchsia-300 font-bold uppercase tracking-widest text-xs mb-2">The Spark</h3>
                <p className="text-white/80 leading-relaxed text-sm md:text-base">
                  Watching my younger sister navigate her first code editor was an eye-opener. The computer didn't gently correct her—it threw a wall of terrifying red text at her just for missing a single quote. I realized how hostile coding feels to a beginner. I wanted to build a space where making a mistake didn't feel like a punishment.
                </p>
              </section>

              <section>
                <h3 className="text-cyan-300 font-bold uppercase tracking-widest text-xs mb-2">The Vibe</h3>
                <p className="text-white/80 leading-relaxed text-sm md:text-base">
                  I chose approachability over academic perfection. OhMyPy is built so bugs don't feel like failures, but just a chat with a quirky friend. That's why I built Pyaara: an AI buddy who explains errors using analogies, not jargon, and switches from 'Teacher' to 'Anime Senpai' to keep your sanity intact.
                </p>
              </section>

              <section>
                <h3 className="text-amber-300 font-bold uppercase tracking-widest text-xs mb-2">The Tribe</h3>
                <p className="text-white/80 leading-relaxed text-sm md:text-base">
                  This is for the discouraged beginners. The ones who got hit by a <code className="bg-white/10 text-amber-200 px-1.5 py-0.5 rounded font-mono text-xs">SyntaxError</code>, felt they weren't "smart enough," and closed their laptops. You don't need to be a genius to code. You just need the right companion to untangle the logic and laugh at the bugs.
                </p>
              </section>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col items-center text-center gap-3">
              <p className="text-white/60 italic text-sm">"Dream of a better space, then write the code to make it your reality."</p>
              <p className="text-[10px] md:text-xs font-mono text-white/50 uppercase tracking-widest mt-2">
                Made with broken code & big dreams by <span className="text-fuchsia-400 font-bold">Somya</span>.
              </p>
            </div>

          </div>
        </div>
      )}
    </main>
  );
}