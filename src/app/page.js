"use client";

import { useState, useEffect, useRef } from "react";
import InteractiveBackground from "@/components/InteractiveBackground";
import CodeEditor from "@/components/CodeEditor";
import QuestsDashboard from "@/components/QuestsDashboard";
import MomentsDashboard from "@/components/MomentsDashboard";
import SettingsDashboard from "@/components/SettingsDashboard";
import { usePyodide } from "@/hooks/usePyodide";
import { saveQuestSubmission, recordMistake, updateAndGetStreak, getCompletedQuests, getXPData, addXP, recordRunEvent } from "@/utils/memory";
import { checkAndUnlockMoments } from "@/utils/moments";
import { Analytics } from "@vercel/analytics/next";
import DocsDashboard from "@/components/DocsDashboard";
import ThemedSelect from "@/components/ThemedSelect";
import {
  DEFAULT_MAIN_CODE,
  getStoredFiles,
  saveFiles,
  getStoredActiveFileId,
  saveActiveFileId,
  sanitizeFileName,
  downloadTextFile,
  createShareableCodeUrl,
  parseSharedDataFromUrl
} from "@/utils/fileManager";

const PERSONALITY_OPTIONS = [
  { value: "teacher", label: "Teacher", icon: "👨‍🏫", subtitle: "Patient & encouraging guide" },
  { value: "chill", label: "Chill", icon: "😎", subtitle: "Zero-stress, relaxed vibes" },
  { value: "funny", label: "Funny", icon: "😂", subtitle: "Tech memes & jokes" },
  { value: "savage", label: "Savage", icon: "🔥", subtitle: "Tough-love roasts for errors" },
  { value: "anime", label: "Anime Senpai", icon: "🌸", subtitle: "Dramatic motivation" },
  { value: "mentor", label: "Mentor", icon: "🧙‍♂️", subtitle: "Philosophical wisdom" },
];

const SIDEBAR_MODE_OPTIONS = [
  { value: "normal", label: "Pure Python (No AI)", icon: "⚡", subtitle: "Fast, distraction-free execution" },
  { value: "teacher", label: "Teacher (Pyaara)", icon: "👨‍🏫", subtitle: "Patient & encouraging guide" },
  { value: "chill", label: "Chill (Pyaara)", icon: "😎", subtitle: "Zero-stress, relaxed vibes" },
  { value: "funny", label: "Funny (Pyaara)", icon: "😂", subtitle: "Tech memes & jokes" },
  { value: "savage", label: "Savage (Pyaara)", icon: "🔥", subtitle: "Tough-love roasts" },
  { value: "anime", label: "Anime Senpai (Pyaara)", icon: "🌸", subtitle: "Dramatic motivation" },
  { value: "mentor", label: "Mentor (Pyaara)", icon: "🧙‍♂️", subtitle: "Philosophical wisdom" },
];

export default function Home() {
  const DEFAULT_CODE = DEFAULT_MAIN_CODE;
  const [code, setCode] = useState(DEFAULT_CODE);
  const [files, setFiles] = useState([]);
  const [activeFileId, setActiveFileId] = useState("main.py");
  const [isNewFileModalOpen, setIsNewFileModalOpen] = useState(false);
  const [newFileNameInput, setNewFileNameInput] = useState("");
  const [copiedNotification, setCopiedNotification] = useState("");

  const [outputHistory, setOutputHistory] = useState([]);
  const [mode, setMode] = useState("teacher");
  const [currentView, setCurrentView] = useState("playground");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeQuest, setActiveQuest] = useState(null);
  const [playgroundSource, setPlaygroundSource] = useState("quests");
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
  const [hasSeenModes, setHasSeenModes] = useState(true);
  const [showAboutModal, setShowAboutModal] = useState(false);
  
  // CHATBOT STATE
  const [hintQuery, setHintQuery] = useState("");

  const { runCode, isReady, isRunning, pyodideWorker } = usePyodide();
  const lastCheckedCode = useRef("");
  const isAskingAIRef = useRef(false);

  // Helper notification toast
  const showToast = (message) => {
    setCopiedNotification(message);
    setTimeout(() => {
      setCopiedNotification("");
    }, 3000);
  };

  // Remember user's mode preference and persona (AI mode by default)
  const updateModePreference = (newMode, notifyMessage) => {
    setMode(newMode);
    localStorage.setItem("ohmypy_mode", newMode);
    if (newMode !== "normal") {
      localStorage.setItem("ohmypy_preferred_persona", newMode);
    }
    if (notifyMessage) {
      showToast(notifyMessage);
    }
  };

  const toggleAiMode = () => {
    if (mode === "normal") {
      const preferredPersona = localStorage.getItem("ohmypy_preferred_persona") || "teacher";
      updateModePreference(
        preferredPersona,
        `Pyaara AI Enabled (${PERSONALITY_OPTIONS.find(p => p.value === preferredPersona)?.label || preferredPersona}) ✨`
      );
    } else {
      updateModePreference("normal", "AI Disabled (Pure Python Mode) ⚡");
    }
  };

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
      // restore playground code from active file
      const currentActive = files.find(f => f.id === activeFileId);
      setCode(currentActive ? currentActive.content : (localStorage.getItem("ohmypy_playground_cache") || DEFAULT_CODE));
    }
    setCurrentView("playground");
    setIsSidebarOpen(false);
  };

  const navigateToQuests = () => {
    if (activeQuest) {
      setActiveQuest(null);
      resetPlaygroundState();
    }
    setCurrentView("quests");
    setIsSidebarOpen(false);
  };

  const navigateToMoments = () => {
    if (activeQuest) {
      setActiveQuest(null);
      resetPlaygroundState();
    }
    setCurrentView("moments");
    setIsSidebarOpen(false);
  };

  const navigateToSettings = () => {
    if (activeQuest) {
      setActiveQuest(null);
      resetPlaygroundState();
    }
    setCurrentView("settings");
    setIsSidebarOpen(false);
  };

  const navigateToDocs = () => {
    if (activeQuest) {
      setActiveQuest(null);
      resetPlaygroundState();
    }
    setCurrentView("docs");
    setIsSidebarOpen(false);
  };

  // ==========================================
  // LIFECYCLE, MULTI-FILE & CACHING
  // ==========================================
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedFiles = getStoredFiles();
      const storedActiveId = getStoredActiveFileId();
      setFiles(storedFiles);

      const targetFile = storedFiles.find(f => f.id === storedActiveId) || storedFiles[0];
      if (targetFile) {
        setActiveFileId(targetFile.id);
        setCode(targetFile.content);
      } else {
        const savedCode = localStorage.getItem("ohmypy_playground_cache");
        if (savedCode) setCode(savedCode);
      }

      // Check URL for shared code
      const sharedData = parseSharedDataFromUrl();
      if (sharedData && sharedData.c) {
        const sharedName = sanitizeFileName(sharedData.f || "shared.py");
        const existingIdx = storedFiles.findIndex(f => f.name === sharedName);
        let updatedFiles;
        let newId;

        if (existingIdx !== -1) {
          newId = storedFiles[existingIdx].id;
          updatedFiles = storedFiles.map(f => f.id === newId ? { ...f, content: sharedData.c } : f);
        } else {
          newId = `file_${Date.now()}`;
          updatedFiles = [...storedFiles, { id: newId, name: sharedName, content: sharedData.c, isEntry: false }];
        }
        setFiles(updatedFiles);
        saveFiles(updatedFiles);
        setActiveFileId(newId);
        saveActiveFileId(newId);
        setCode(sharedData.c);
        showToast(`Loaded shared file: ${sharedName}! ✨`);
        // Clean up hash without reloading
        window.history.replaceState(null, "", window.location.pathname);
      }

      const savedFontSize = localStorage.getItem("ohmypy_font_size");
      if (savedFontSize) setEditorFontSize(parseInt(savedFontSize, 10));

      // Remember user's mode preference; AI mode by default
      const savedMode = localStorage.getItem("ohmypy_mode");
      if (savedMode) {
        setMode(savedMode);
      } else {
        const defaultPersona = localStorage.getItem("ohmypy_preferred_persona") || "teacher";
        setMode(defaultPersona);
        localStorage.setItem("ohmypy_mode", defaultPersona);
      }

      setStreak(updateAndGetStreak());
      setXpData(getXPData());

      const seenModes = localStorage.getItem("ohmypy_has_seen_modes");
      if (!seenModes) {
        setHasSeenModes(false);
      }

      const hasVisited = localStorage.getItem("ohmypy_has_visited");
      if (!hasVisited) {
        setOutputHistory([{
          id: Date.now(),
          text: "Hey Coder! ✨ I'm Pyaara, your AI buddy. I'll be helping you squash bugs and learn Python. Right now I'm in 'Teacher' mode, but if you want normal Python editor mode without AI assistance or want me to roast your code, click the dropdown menu up top! Let's write some code 😎."
        }]);
        localStorage.setItem("ohmypy_has_visited", "true");
      }
    }
  }, []);

  // Update file content in files array and save to localStorage
  const handleCodeChange = (newCode) => {
    const val = newCode || "";
    setCode(val);

    if (currentView === "playground" && !activeQuest && activeFileId) {
      setFiles((prevFiles) => {
        const updated = prevFiles.map(f => f.id === activeFileId ? { ...f, content: val } : f);
        saveFiles(updated);
        return updated;
      });
    }
  };

  // Switch active file
  const handleSelectFile = (fileId) => {
    const target = files.find(f => f.id === fileId);
    if (!target) return;
    setActiveFileId(fileId);
    saveActiveFileId(fileId);
    setCode(target.content);
  };

  // Add new file
  const handleCreateFile = () => {
    let name = sanitizeFileName(newFileNameInput);
    if (!name) name = `script_${files.length + 1}.py`;

    if (files.some(f => f.name.toLowerCase() === name.toLowerCase())) {
      alert("A file with this name already exists!");
      return;
    }

    const newFile = {
      id: `file_${Date.now()}`,
      name: name,
      content: `# ${name}\nprint("Running ${name} ✨")\n`,
      isEntry: false
    };

    const updated = [...files, newFile];
    setFiles(updated);
    saveFiles(updated);
    setActiveFileId(newFile.id);
    saveActiveFileId(newFile.id);
    setCode(newFile.content);
    setIsNewFileModalOpen(false);
    setNewFileNameInput("");
    showToast(`Created ${name} 📄`);
  };

  // Delete file
  const handleDeleteFile = (e, fileToDelete) => {
    e.stopPropagation();
    if (files.length <= 1) {
      alert("You need at least one file in your project!");
      return;
    }
    if (!window.confirm(`Delete ${fileToDelete.name}? This cannot be undone.`)) {
      return;
    }

    const updated = files.filter(f => f.id !== fileToDelete.id);
    setFiles(updated);
    saveFiles(updated);

    if (activeFileId === fileToDelete.id) {
      const nextFile = updated[0];
      setActiveFileId(nextFile.id);
      saveActiveFileId(nextFile.id);
      setCode(nextFile.content);
    }
    showToast(`Deleted ${fileToDelete.name}`);
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      if (window.SharedArrayBuffer) {
        sharedBufferRef.current = new SharedArrayBuffer(1024);
      } else {
        sharedBufferRef.current = null;
      }
    }
  }, []);

  // Mobile warning
  useEffect(() => {
    if (typeof window !== "undefined") {
      if (window.innerWidth < 768) {
        const timer = setTimeout(() => {
          setShowMobileWarning(true);
        }, 60000);
        return () => clearTimeout(timer);
      }
    }
  }, []);

  const handleResetPlayground = () => {
    if (window.confirm("Are you sure you want to reset current file to default?")) {
      setCode(DEFAULT_CODE);
      if (activeFileId) {
        setFiles(prev => {
          const updated = prev.map(f => f.id === activeFileId ? { ...f, content: DEFAULT_CODE } : f);
          saveFiles(updated);
          return updated;
        });
      }
      addOutput("Current file reset to default! 🧹");
    }
  };

  const handleFontSizeChange = (newSize) => {
    setEditorFontSize(newSize);
    localStorage.setItem("ohmypy_font_size", newSize);
  };

  const handleModeChange = (e) => {
    const newMode = e.target.value;
    setMode(newMode);
    localStorage.setItem("ohmypy_mode", newMode);
    if (!hasSeenModes) {
      setHasSeenModes(true);
      localStorage.setItem("ohmypy_has_seen_modes", "true");
    }
    if (newMode === "normal") {
      addOutput("⚙️ Switched to Standard Python Editor (Pure execution, Pyaara AI disabled).");
    } else {
      addOutput(`✨ Switched Pyaara persona to '${newMode.toUpperCase()}'.`);
    }
  };

  // ==========================================
  // DOWNLOAD & SHARE FEATURES (UPDATES 2, 3, 5, 6)
  // ==========================================
  const handleDownloadCode = () => {
    const activeFile = files.find(f => f.id === activeFileId);
    const filename = activeQuest ? `quest_${activeQuest.id}.py` : (activeFile ? activeFile.name : "main.py");
    downloadTextFile(filename, code, "text/x-python;charset=utf-8");
    showToast(`Downloaded ${filename} 📥`);
  };

  const handleDownloadOutput = () => {
    if (outputHistory.length === 0) {
      alert("No output history to download yet! Run your code first.");
      return;
    }
    const fullOutput = outputHistory.map(item => item.text).join("\n\n--------------------\n\n");
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const filename = `ohmypy_output_${timestamp}.txt`;
    downloadTextFile(filename, fullOutput, "text/plain;charset=utf-8");
    showToast("Downloaded output history 📥");
  };

  const handleShareCode = async () => {
    const activeFile = files.find(f => f.id === activeFileId);
    const filename = activeFile ? activeFile.name : "main.py";
    const shareUrl = createShareableCodeUrl(code, filename);

    if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast("Shareable link copied to clipboard! 🔗");
        return;
      } catch (err) {
        console.warn("Clipboard write failed, using prompt fallback", err);
      }
    }
    window.prompt("Copy your shareable code link:", shareUrl);
  };

  const handleShareOutput = async () => {
    if (outputHistory.length === 0) {
      alert("No output history to share yet! Run your code first.");
      return;
    }
    const latestItem = outputHistory[outputHistory.length - 1];
    const textToShare = `OhMyPy Output:\n${latestItem.text}\n\nRun your Python code on OhMyPy!`;

    if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(textToShare);
        showToast("Latest output copied to clipboard! 📋");
        return;
      } catch (err) {
        console.warn("Clipboard failed", err);
      }
    }
    window.prompt("Copy output:", textToShare);
  };

  // ==========================================
  // OUTPUT HELPERS
  // ==========================================
  const addOutput = (newText) => {
    setOutputHistory((prev) => {
      const updatedHistory = [...prev, { id: Date.now() + Math.random(), text: newText }];
      return updatedHistory.slice(-5); 
    });
  };

  const addFinalAIOutput = (newText) => {
    setOutputHistory((prev) => {
      const filtered = prev.filter(msg => !msg.text.includes("let me figure this out") && !msg.text.includes("reading the error"));
      const updatedHistory = [...filtered, { id: Date.now() + Math.random(), text: newText }];
      return updatedHistory.slice(-5);
    });
  };

  const cleanPythonError = (rawError) => {
    if (!rawError) return "";
    const activeFile = files.find(f => f.id === activeFileId);
    const activeName = activeFile ? activeFile.name : "main.py";
    const marker = `File "${activeName}"`;
    if (rawError.includes(marker)) {
      return rawError.substring(rawError.indexOf(marker));
    }
    if (rawError.includes('File "main.py"')) {
      return rawError.substring(rawError.indexOf('File "main.py"'));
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
    // If in normal pure Python editor mode and not explicit hint, do not wake AI!
    if (mode === "normal" && !explicitMode) {
      addOutput(cleanPythonError(rawMessage));
      return;
    }

    if (isAskingAIRef.current) return;
    isAskingAIRef.current = true;
    
    addOutput("Arre 😭 let me figure this out... ✨");
    
    try {
      let mistakeData = null;
      if (!explicitMode) {
        mistakeData = recordMistake(rawMessage);
      }
      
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
    recordRunEvent();
    evaluateMoments();
    addOutput("Running execution stack... ⏳");

    const activeFile = files.find(f => f.id === activeFileId);
    const currentFileName = activeQuest ? `quest_${activeQuest.id}.py` : (activeFile ? activeFile.name : "main.py");
    const executionFiles = activeQuest ? [{ name: currentFileName, content: code }] : files;

    if (!sharedBufferRef.current) {
      const result = await runCode(code, false, "", { files: executionFiles, filename: currentFileName }); 
      
      if (activeQuest) {
        if (result.error && result.error.trim() !== "") {
          if (mode === "normal") {
            addOutput(`❌ Error:\n${cleanPythonError(result.error)}`);
          } else {
            await askOhMyPyForHelp(code, result.error, activeQuest);
          }
        } else {
          const actualOutput = (result.results || result.output || "").trim();
          const expectedOutput = (activeQuest.expectedOutput || "").trim();

          let isCorrect = false;
          let mismatchError = "";

          if (expectedOutput === "DYNAMIC") {
            const missingSyntax = (activeQuest.requiredSyntax || []).filter(syntax => !code.includes(syntax));
            if (missingSyntax.length === 0) {
              isCorrect = true;
            } else {
              isCorrect = false;
              mismatchError = `LogicError: You are missing required code keywords! Make sure you are using: ${missingSyntax.join(", ")}`;
            }
          } else {
            if (actualOutput === expectedOutput) {
              isCorrect = true;
            } else {
              isCorrect = false;
              mismatchError = `LogicError: Output mismatch.\nExpected: '${expectedOutput}'\nGot: '${actualOutput}'`;
            }
          }

          if (isCorrect) {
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
            addOutput(`> Your Output:\n${actualOutput || "[Nothing printed]"}`);
            if (mode === "normal") {
              addOutput(`❌ ${mismatchError}`);
            } else {
              await askOhMyPyForHelp(code, mismatchError, activeQuest);
            }
          }
        }
      } else {
        if (result.error && result.error.trim() !== "") {
          if (mode === "normal") {
            addOutput(`❌ Error:\n${cleanPythonError(result.error)}`);
          } else {
            await askOhMyPyForHelp(code, result.error, null);
          }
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
      
      if (mode === "normal") {
        addOutput(`❌ ${loopError}`);
      } else {
        if (activeQuest) {
          await askOhMyPyForHelp(code, loopError, activeQuest);
        } else {
          await askOhMyPyForHelp(code, loopError, null);
        }
      }
    }, 4000);
    
    const handleWorkerResponse = async (e) => {
      if (e.data.id === messageId) {
        if (e.data.status === "WAITING_FOR_INPUT") {
          clearTimeout(timeoutId);
          setIsWaitingForInput(true);
          addOutput("⚠️ Python is waiting for input! Provide a value in the command field below.");
          return;
        }

        if (e.data.status === "COMPLETE") {
          clearTimeout(timeoutId);
          worker.removeEventListener("message", handleWorkerResponse);
          const result = e.data;

          if (activeQuest) {
            if (result.error && result.error.trim() !== "") {
              if (mode === "normal") {
                addOutput(`❌ Error:\n${cleanPythonError(result.error)}`);
              } else {
                await askOhMyPyForHelp(code, result.error, activeQuest);
              }
            } else {
              const actualOutput = (result.results || result.output || "").trim();
              const expectedOutput = (activeQuest.expectedOutput || "").trim();

              let isCorrect = false;
              let mismatchError = "";

              if (expectedOutput === "DYNAMIC") {
                const missingSyntax = (activeQuest.requiredSyntax || []).filter(syntax => !code.includes(syntax));
                if (missingSyntax.length === 0) {
                  isCorrect = true;
                } else {
                  isCorrect = false;
                  mismatchError = `LogicError: You are missing required code keywords! Make sure you are using: ${missingSyntax.join(", ")}`;
                }
              } else {
                if (actualOutput === expectedOutput) {
                  isCorrect = true;
                } else {
                  isCorrect = false;
                  mismatchError = `LogicError: Output mismatch.\nExpected: '${expectedOutput}'\nGot: '${actualOutput}'`;
                }
              }

              if (isCorrect) {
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
                addOutput(`> Your Output:\n${actualOutput || "[Nothing printed]"}`);
                if (mode === "normal") {
                  addOutput(`❌ ${mismatchError}`);
                } else {
                  await askOhMyPyForHelp(code, mismatchError, activeQuest);
                }
              }
            }
          } else {
            if (result.error && result.error.trim() !== "") {
              if (mode === "normal") {
                addOutput(`❌ Error:\n${cleanPythonError(result.error)}`);
              } else {
                await askOhMyPyForHelp(code, result.error, null);
              }
            } else {
              addOutput(result.results || "✨ Code executed successfully with zero output returns.");
            }
          }
        }
      }
    };

    worker.addEventListener("message", handleWorkerResponse);
    worker.postMessage({
      id: messageId,
      pythonCode: code,
      isCheckOnly: false,
      sharedBuffer: sharedBufferRef.current,
      files: executionFiles,
      filename: currentFileName
    });
  };

  // Idle syntax check (Only if NOT in normal mode)
  useEffect(() => {
    if (!isReady || !code.trim() || currentView !== "playground" || activeQuest?.type === "predict-output") return;
    if (mode === "normal") return; // Suppress proactive AI prompts in normal editor mode
    if (code === lastCheckedCode.current) return;

    const debounceTimer = setTimeout(async () => {
      if (isRunning || isAskingAIRef.current) return; 
      
      lastCheckedCode.current = code;
      const activeFile = files.find(f => f.id === activeFileId);
      const result = await runCode(code, true, "", {
        files,
        filename: activeQuest ? `quest_${activeQuest.id}.py` : (activeFile ? activeFile.name : "main.py")
      }); 
      if (result.error && result.error.trim() !== "") {
         await askOhMyPyForHelp(code, result.error, null);
      }
    }, 12000); 

    return () => clearTimeout(debounceTimer);
  }, [code, isReady, currentView, activeQuest, isRunning, mode, files, activeFileId]);

  const activeFileName = activeQuest ? `quest_${activeQuest.id}.py` : (files.find(f => f.id === activeFileId)?.name || "main.py");

  return (
    <main className="relative h-[100dvh] w-screen overflow-hidden bg-obsidian flex flex-col p-3 md:p-6 gap-3 md:gap-4">
      
      {/* MOBILE-OPTIMIZED BACKGROUND ELEMENTS */}
      <div className="absolute inset-0 bg-grid-pattern z-0 pointer-events-none" />
      <div className="absolute top-[-10%] left-[-10%] w-[300px] h-[300px] md:w-[50vw] md:h-[50vw] bg-fuchsia-600/30 md:bg-fuchsia-600/20 blur-[70px] md:blur-[120px] rounded-full animate-pulse-slow z-0 pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[350px] h-[350px] md:w-[60vw] md:h-[60vw] bg-cyan-500/30 md:bg-cyan-500/20 blur-[70px] md:blur-[120px] rounded-full animate-pulse-slow z-0 pointer-events-none" style={{ animationDelay: '3s' }} />
      <div className="absolute top-[30%] left-[30%] w-[250px] h-[250px] md:w-[40vw] md:h-[40vw] bg-violet-600/25 md:bg-violet-600/15 blur-[70px] md:blur-[150px] rounded-full animate-pulse-slow z-0 pointer-events-none" style={{ animationDelay: '6s' }} />
      
      <InteractiveBackground />

      {/* COPIED / NOTIFICATION FLOATING TOAST */}
      {copiedNotification && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[110] bg-black/90 backdrop-blur-xl border border-cyan-500/50 text-white text-xs md:text-sm font-bold px-4 py-2 rounded-full shadow-[0_0_20px_rgba(34,211,238,0.4)] animate-slide-up flex items-center gap-2">
          <span>✨</span>
          <span>{copiedNotification}</span>
        </div>
      )}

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

      {/* SIDEBAR DRAWER */}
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
          
          {/* MOBILE-ONLY MODE SELECTOR */}
          <div className="lg:hidden mt-4 px-2 flex flex-col gap-2">
            <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold px-2">Editor / AI Mode</span>
            <ThemedSelect
              value={mode}
              onChange={(val) => {
                updateModePreference(val, val === "normal" ? "Standard Python Mode (No AI) ⚡" : `Pyaara style: ${PERSONALITY_OPTIONS.find(p => p.value === val)?.label || val} ✨`);
              }}
              options={SIDEBAR_MODE_OPTIONS}
              variant="full"
            />
          </div>

          <div className="mt-auto pt-6 border-t border-white/5 flex flex-col items-center justify-center gap-1 opacity-50 hover:opacity-100 transition-opacity">
            <span className="text-[9px] uppercase tracking-widest text-white/50 font-bold">Crafted with care</span>
            <span className="text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-cyan-400">OhMyPy ✨</span>
          </div>
        </nav>
      </div>

      {/* HEADER BAR */}
      <header className="glass-panel relative z-10 w-full h-16 shrink-0 flex items-center justify-between px-3 md:px-6 rounded-2xl gap-3">
        
        <div className="flex items-center gap-3 md:gap-4 shrink-0">
          <button onClick={() => setIsSidebarOpen(true)} className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white/70 hover:text-white" title="Open Navigation Menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          </button>
          
          <div 
            className="flex items-center gap-2.5 cursor-pointer group"
            onClick={() => setShowAboutModal(true)}
            title="About OhMyPy"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-fuchsia-500/30 to-cyan-500/30 border border-white/20 flex items-center justify-center group-hover:border-fuchsia-400 group-hover:shadow-[0_0_15px_rgba(217,70,239,0.3)] transition-all">
              <span className="font-mono text-sm font-bold text-white">{"{ }"}</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white hidden sm:block group-hover:text-fuchsia-300 transition-colors">OhMyPy</h1>
          </div>
        </div>

        {/* TOP LEVEL NAVIGATION */}
        <div className="flex flex-1 justify-center items-center gap-2 min-w-0">
          {/* Main Views */}
          <div className="flex items-center bg-white/5 border border-white/10 p-1 rounded-full shadow-inner">
            <button onClick={navigateToPlayground} className={`px-4 md:px-5 py-1.5 rounded-full text-xs md:text-sm font-medium transition-all duration-300 whitespace-nowrap ${currentView === "playground" ? "bg-white/20 text-white shadow-md font-bold" : "text-white/50 hover:text-white/80"}`}>Playground</button>
            <button onClick={navigateToQuests} className={`px-4 md:px-5 py-1.5 rounded-full text-xs md:text-sm font-medium transition-all duration-300 whitespace-nowrap ${currentView === "quests" ? "bg-white/20 text-white shadow-md font-bold" : "text-white/50 hover:text-white/80"}`}>Quests 🎯</button>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-3 shrink-0">
          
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

          {/* RUN CODE BUTTON */}
          <button 
            onClick={handleRunCode} 
            disabled={!isReady || isRunning || currentView !== "playground" || activeQuest?.type === "predict-output"} 
            className={`transition-all duration-300 px-4 md:px-5 py-1.5 rounded-full text-xs md:text-sm font-bold text-white border whitespace-nowrap flex items-center gap-1.5 shadow-md
              ${(!isReady || isRunning || currentView !== "playground" || activeQuest?.type === "predict-output") 
                ? 'bg-white/5 border-white/10 opacity-50 cursor-not-allowed' 
                : 'bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 hover:from-emerald-500/40 hover:to-cyan-500/40 border-emerald-500/40 hover:border-emerald-400'}`}
          >
            <span>{isRunning ? "Running..." : "Run ▶"}</span>
          </button>
        </div>
      </header>

      {/* MAIN TWO-COLUMN WORKSPACE */}
      <div className="relative z-10 flex-1 w-full flex flex-col lg:flex-row gap-3 md:gap-4 overflow-hidden">
        
        {/* LEFT PANEL: CODE EDITOR & MULTI-FILE TABS */}
        <section className="glass-panel flex-[3] flex flex-col rounded-3xl overflow-hidden relative group min-h-0">
          
          {/* TOP BAR / MULTI-FILE TABS BAR */}
          <div className="min-h-10 border-b border-white/5 flex items-center justify-between px-3 md:px-4 bg-white/[0.02] flex-wrap gap-2 py-1">
            
            <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar max-w-full">
              {activeQuest ? (
                <>
                  <button 
                    onClick={() => playgroundSource === "docs" ? navigateToDocs() : navigateToQuests()} 
                    className="text-[10px] md:text-xs text-white/50 hover:text-white flex items-center gap-1 transition-colors bg-white/5 px-2 py-1 rounded"
                  >
                    ← <span className="hidden sm:inline">{playgroundSource === "docs" ? "Back to Curriculum" : "Back to Quests"}</span><span className="sm:hidden">Back</span>
                  </button>
                  <span className="text-xs font-mono text-cyan-300 font-bold bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-lg flex items-center gap-1">
                    <span>📄</span> {activeFileName}
                  </span>
                </>
              ) : currentView === "playground" ? (
                /* MULTI-FILE TAB BAR */
                <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
                  {files.map((file) => {
                    const isActive = file.id === activeFileId;
                    return (
                      <div
                        key={file.id}
                        onClick={() => handleSelectFile(file.id)}
                        className={`group/tab flex items-center gap-2 px-3 py-1 rounded-xl cursor-pointer text-xs font-mono transition-all border
                          ${isActive 
                            ? 'bg-white/15 border-white/30 text-white font-bold shadow-sm' 
                            : 'bg-white/5 border-transparent text-white/50 hover:bg-white/10 hover:text-white/80'}`}
                      >
                        <span className="text-cyan-400 text-[10px]">🐍</span>
                        <span>{file.name}</span>
                        {files.length > 1 && (
                          <button
                            onClick={(e) => handleDeleteFile(e, file)}
                            className="text-white/20 hover:text-red-400 p-0.5 rounded transition-colors"
                            title={`Delete ${file.name}`}
                          >
                            ×
                          </button>
                        )}
                      </div>
                    );
                  })}
                  
                  {/* ADD FILE BUTTON */}
                  <button
                    onClick={() => setIsNewFileModalOpen(true)}
                    className="p-1 px-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 hover:text-white text-xs font-bold transition-all flex items-center gap-1"
                    title="Add new Python file"
                  >
                    <span>+</span>
                    <span className="text-[10px] hidden sm:inline">New File</span>
                  </button>
                </div>
              ) : (
                <span className="text-xs font-mono text-white/40 flex items-center gap-2">
                  <span>📄</span>
                  {currentView === "quests" ? "quest_board.py" : currentView === "docs" ? "survival_guide.py" : currentView === "moments" ? "trophy_room.py" : "settings.py"}
                </span>
              )}
            </div>

            {/* ACTION TOOLBAR: RESET, DOWNLOAD CODE, SHARE CODE */}
            <div className="flex items-center gap-1.5 shrink-0 ml-auto">
              {currentView === "playground" && (
                <>
                  {/* SLEEK AI TOGGLE SWITCH ON CODE EDITOR */}
                  <div className="flex items-center gap-2 px-2.5 py-1 rounded-xl bg-black/40 border border-white/10 hover:border-white/20 transition-all shadow-inner">
                    <span className="text-xs font-mono font-bold flex items-center gap-1.5 select-none">
                      {mode !== "normal" ? (
                        <span className="text-fuchsia-300 flex items-center gap-1 font-bold">
                          <span className="w-2 h-2 rounded-full bg-fuchsia-400 animate-pulse" />
                          AI
                        </span>
                      ) : (
                        <span className="text-white/40 flex items-center gap-1 font-medium">
                          <span className="w-2 h-2 rounded-full bg-cyan-400/50" />
                          No AI
                        </span>
                      )}
                    </span>

                    {/* Interactive Switch */}
                    <button
                      type="button"
                      role="switch"
                      aria-checked={mode !== "normal"}
                      onClick={toggleAiMode}
                      className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none
                        ${mode !== "normal" ? "bg-fuchsia-600 shadow-[0_0_12px_rgba(217,70,239,0.5)]" : "bg-white/20 hover:bg-white/30"}`}
                      title={mode !== "normal" ? "Pyaara AI is ON (Click to turn OFF)" : "AI is OFF - Pure Python (Click to turn ON)"}
                    >
                      <span
                        className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out
                          ${mode !== "normal" ? "translate-x-4" : "translate-x-0"}`}
                      />
                    </button>

                    {/* Themed Personality Selector (Only visible when AI is ON) */}
                    {mode !== "normal" && (
                      <ThemedSelect
                        value={mode}
                        onChange={(val) => {
                          updateModePreference(val, `Pyaara style: ${PERSONALITY_OPTIONS.find(p => p.value === val)?.label || val} ✨`);
                        }}
                        options={PERSONALITY_OPTIONS}
                        variant="compact"
                      />
                    )}
                  </div>

                  {/* CODE DOWNLOAD */}
                  <button
                    onClick={handleDownloadCode}
                    title="Download Current Code (.py)"
                    className="text-white/50 hover:text-cyan-300 text-xs flex items-center gap-1 bg-white/5 hover:bg-white/10 border border-white/10 px-2.5 py-1 rounded-lg transition-all"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                    <span className="text-[11px] font-medium hidden sm:inline">Download</span>
                  </button>

                  {/* SHARE CODE */}
                  <button
                    onClick={handleShareCode}
                    title="Share Code via Link"
                    className="text-white/50 hover:text-fuchsia-300 text-xs flex items-center gap-1 bg-white/5 hover:bg-white/10 border border-white/10 px-2.5 py-1 rounded-lg transition-all"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>
                    <span className="text-[11px] font-medium hidden sm:inline">Share</span>
                  </button>

                  {/* RESET BUTTON */}
                  {!activeQuest && (
                    <button 
                      onClick={handleResetPlayground} 
                      title="Reset Current File" 
                      className="text-white/30 hover:text-red-400 transition-colors p-1.5 rounded-lg hover:bg-white/5"
                    >
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                    </button>
                  )}
                </>
              )}

              {activeQuest && (
                <button 
                  onClick={navigateToPlayground} 
                  className="text-[9px] md:text-[10px] uppercase tracking-wider font-bold text-red-400/70 hover:text-red-400 transition-colors px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10"
                >
                  Exit Quest
                </button>
              )}
            </div>
          </div>
          
          {/* EDITOR BODY */}
          <div className="flex-1 w-full relative flex flex-col overflow-hidden min-h-0">
            {currentView === "playground" ? (
              <div className="flex-1 w-full relative flex flex-col min-h-0">
                {activeQuest && (
                  <div className="bg-fuchsia-900/30 border-b border-fuchsia-500/20 p-3 md:p-4 px-4 md:px-6 flex flex-col gap-1 shrink-0">
                    <span className="text-[10px] uppercase tracking-wider text-fuchsia-300 font-bold">Objective</span>
                    <span className="text-[16px] md:text-[18px] text-white/90 font-medium leading-relaxed">{activeQuest.objective}</span>
                    
                    {!activeQuest.isVerified && (
                      <div className="mt-2 p-2.5 rounded-xl bg-red-500/10 border border-red-500/20 flex flex-col gap-0.5">
                        <span className="text-xs uppercase tracking-widest text-red-400 font-bold flex items-center gap-1">
                          <span>⚠️</span> BETA FEATURE: SANITY WARNING
                        </span>
                        <span className="text-xs text-red-200/70 italic leading-relaxed">
                          Pyaara is in testing and may have strict evaluation quirks. If you get stuck on formatting, skip ahead!
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {activeQuest && activeQuest.type === "predict-output" ? (
                  <div className="p-6 md:p-8 flex flex-col gap-6 max-w-xl mx-auto overflow-y-auto custom-scrollbar">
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
                  <div className="flex-1 w-full relative flex flex-col min-h-0">
                    <div className="flex-1 w-full relative min-h-0">
                      <CodeEditor 
                        value={code} 
                        onChange={handleCodeChange} 
                        fontSize={editorFontSize} 
                      />
                    </div>
                    
                    {isWaitingForInput && (
                      <div className="h-14 shrink-0 border-t border-fuchsia-500/40 bg-[#160B24] p-2 md:p-3 px-4 md:px-6 flex items-center gap-3 shadow-[0_-4px_20px_rgba(217,70,239,0.15)] z-20">
                        <div className="text-xs font-mono text-fuchsia-300 uppercase tracking-widest font-bold whitespace-nowrap flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-fuchsia-400"></span>
                          <span>Input:</span>
                        </div>
                        <input 
                          type="text" 
                          value={livePromptVal} 
                          onChange={(e) => setLivePromptVal(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && handleSendTerminalInput()}
                          placeholder="Type input value and press Enter..."
                          className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-white font-mono text-xs md:text-sm outline-none focus:border-fuchsia-400 focus:bg-white/10 transition-colors"
                          autoFocus
                        />
                        <button onClick={handleSendTerminalInput} className="px-3.5 py-1.5 bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-bold text-xs rounded-xl transition-colors shrink-0">Send ⏎</button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : currentView === "quests" ? (
              <div className="flex-1 w-full overflow-y-auto custom-scrollbar">
                <QuestsDashboard onStartQuest={(quest) => {
                  setActiveQuest(quest);
                  setCode(quest.startingCode);
                  setMcqStatus("idle");
                  setOutputHistory([]);
                  setPlaygroundSource("quests");
                  setCurrentView("playground");
                  addOutput(`Quest Loaded: ${quest.title}`);
                }} />
              </div>
            ) : currentView === "docs" ? (
              <div className="flex-1 w-full overflow-y-auto custom-scrollbar">
                <DocsDashboard onStartPractice={(practiceQuest) => {
                  setActiveQuest(practiceQuest);
                  setCode(practiceQuest.startingCode);
                  setMcqStatus("idle");
                  setOutputHistory([]);
                  setPlaygroundSource("docs");
                  setCurrentView("playground");
                  addOutput(`Mini Practice Loaded: ${practiceQuest.title}`);
                }} />
              </div>
            ) : currentView === "moments" ? (
              <div className="flex-1 w-full overflow-y-auto custom-scrollbar">
                <MomentsDashboard />
              </div>
            ) : (
              <div className="flex-1 w-full overflow-y-auto custom-scrollbar">
                <SettingsDashboard fontSize={editorFontSize} onFontSizeChange={handleFontSizeChange} />
              </div>
            )}
          </div>
        </section>

        {/* RIGHT SIDE: OUTPUT HISTORY / TERMINAL */}
        <section className="glass-panel flex-[2] flex flex-col rounded-3xl overflow-hidden relative min-h-0">
          
          <div className="min-h-10 border-b border-white/5 flex items-center justify-between px-3 md:px-4 bg-white/[0.02] flex-wrap gap-2 py-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-white/80 font-bold">Output History</span>
              <button
                type="button"
                onClick={toggleAiMode}
                className="cursor-pointer transition-transform active:scale-95"
                title={mode === "normal" ? "Currently in No AI mode. Click to enable AI" : "Currently in AI mode. Click to disable AI"}
              >
                {mode === "normal" ? (
                  <span className="text-[10px] uppercase font-bold text-cyan-300 bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-[0_0_10px_rgba(34,211,238,0.2)] transition-colors">
                    <span>⚡</span> No AI
                  </span>
                ) : (
                  <span className="text-[10px] uppercase font-bold text-fuchsia-300 bg-fuchsia-500/15 hover:bg-fuchsia-500/25 border border-fuchsia-500/30 px-2.5 py-0.5 rounded-full flex items-center gap-1 transition-colors">
                    <span>✨</span> AI: {mode}
                  </span>
                )}
              </button>
            </div>

            <div className="flex items-center gap-1.5 ml-auto">
              {outputHistory.length > 0 && (
                <>
                  {/* OUTPUT DOWNLOAD */}
                  <button 
                    onClick={handleDownloadOutput}
                    title="Download Output as text (.txt)"
                    className="text-white/50 hover:text-cyan-300 text-xs flex items-center gap-1 bg-white/5 hover:bg-white/10 border border-white/10 px-2.5 py-1 rounded-lg transition-all"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                    <span className="text-[11px] font-medium hidden sm:inline">Download</span>
                  </button>

                  {/* SHARE OUTPUT */}
                  <button 
                    onClick={handleShareOutput}
                    title="Copy Latest Output to Clipboard"
                    className="text-white/50 hover:text-fuchsia-300 text-xs flex items-center gap-1 bg-white/5 hover:bg-white/10 border border-white/10 px-2.5 py-1 rounded-lg transition-all"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                    <span className="text-[11px] font-medium hidden sm:inline">Share</span>
                  </button>

                  {/* CLEAR ALL */}
                  <button 
                    onClick={() => setOutputHistory([])} 
                    className="text-[10px] uppercase tracking-wider font-bold text-white/40 hover:text-white/80 transition-colors px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10"
                  >
                    Clear
                  </button>
                </>
              )}
            </div>
          </div>
          
          <div className="flex-1 p-4 md:p-6 overflow-auto flex flex-col gap-3 custom-scrollbar">
            {outputHistory.length === 0 ? (
              <div className="flex flex-col items-center justify-center my-auto gap-4 py-8">
                {mode === "normal" ? (
                  <>
                    <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 text-2xl shadow-[0_0_15px_rgba(34,211,238,0.2)]">
                      ⚡
                    </div>
                    <div className="text-center max-w-xs">
                      <p className="text-white/90 text-sm font-semibold">Standard Python Mode (No AI)</p>
                      <p className="text-white/40 text-xs font-mono mt-1">Direct Pyodide execution. Pure output and errors with zero AI commentary.</p>
                    </div>
                    <button
                      onClick={toggleAiMode}
                      className="px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 hover:text-white transition-all text-xs font-medium flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Need help? Switch to Pyaara AI</span>
                      <span>✨</span>
                    </button>
                  </>
                ) : (
                  <>
                    <p className="text-white/30 text-xs md:text-sm font-mono text-center">Waiting for code to run... ✨</p>
                    {currentView === "playground" && (
                      <button onClick={navigateToQuests} className="px-4 py-2 rounded-xl bg-gradient-to-r from-fuchsia-500/10 to-cyan-500/10 border border-white/10 text-white/70 hover:text-white hover:border-white/30 transition-all text-xs font-medium flex items-center gap-2">
                        Or try a Daily Quest 🎯
                      </button>
                    )}
                  </>
                )}
              </div>
            ) : (
              outputHistory.map((msg, index) => (
                <div key={msg.id} className={`p-3.5 md:p-4 rounded-2xl border transition-all duration-300 ${index === outputHistory.length - 1 ? 'bg-white/10 border-white/20 shadow-lg' : 'bg-white/5 border-white/5 opacity-60'}`}>
                  <pre className="text-white/80 font-mono text-xs md:text-sm whitespace-pre-wrap font-sans">{msg.text}</pre>
                </div>
              ))
            )}
          </div>

          {/* CHATBOT FEATURE: ASK FOR HINT (FOR ACTIVE QUESTS) */}
          {currentView === "playground" && activeQuest && (
            <div className="p-3 md:p-4 border-t border-white/10 bg-white/[0.02] shrink-0 flex items-center gap-2 md:gap-3">
              <input 
                type="text" 
                value={hintQuery}
                onChange={(e) => setHintQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAskHint()}
                placeholder="Ask Pyaara for a hint... 😼"
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 md:px-4 py-2 text-white text-xs md:text-sm outline-none focus:border-fuchsia-400 transition-colors"
              />
              <button onClick={handleAskHint} className="px-4 md:px-5 py-2 bg-fuchsia-600/80 hover:bg-fuchsia-500 text-white font-bold text-xs md:text-sm rounded-xl transition-colors shrink-0">
                Ask
              </button>
            </div>
          )}
        </section>
        
        <Analytics />
      </div>

      {/* NEW FILE MODAL */}
      {isNewFileModalOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setIsNewFileModalOpen(false)} />
          <div className="relative w-full max-w-sm bg-black/90 backdrop-blur-2xl border border-white/20 rounded-3xl p-6 shadow-2xl flex flex-col gap-4 animate-slide-up">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <span>📄</span> Create New Python File
            </h3>
            <p className="text-white/60 text-xs">Enter a filename for your multi-file project. Automatically stored locally!</p>
            <input
              type="text"
              value={newFileNameInput}
              onChange={(e) => setNewFileNameInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleCreateFile()}
              placeholder="e.g. helper.py, utils.py"
              className="bg-white/5 border border-white/20 rounded-xl px-4 py-2 text-white font-mono text-sm outline-none focus:border-cyan-400 transition-colors"
              autoFocus
            />
            <div className="flex justify-end gap-2 mt-2">
              <button
                onClick={() => setIsNewFileModalOpen(false)}
                className="px-4 py-2 text-xs font-bold text-white/50 hover:text-white rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateFile}
                className="px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-fuchsia-600 to-cyan-600 hover:opacity-90 rounded-xl transition-opacity"
              >
                Create File
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MOBILE WARNING POPUP */}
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

      {/* CUBE ANIMATED SIGNATURE FOOTER */}
      <div className="fixed bottom-2 right-4 md:right-6 z-50 flex items-center gap-1.5 text-[10px] lg:text-xs font-mono text-white/100 opacity-80 hover:opacity-100 transition-opacity duration-300">
        <span>Made with broken code & big dreams by</span>
        <div className="h-[14px] md:h-[16px] overflow-hidden relative w-[45px]">
          <div className="animate-cube-flip flex flex-col text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-cyan-400 font-bold">
            <span className="h-[14px] md:h-[16px] flex items-center">Somya</span>
            <span className="h-[14px] md:h-[16px] flex items-center">Suha</span>
            <span className="h-[14px] md:h-[16px] flex items-center">SaMi</span>
            <span className="h-[14px] md:h-[16px] flex items-center">SM</span>
            <span className="h-[14px] md:h-[16px] flex items-center">Somya</span>
          </div>
        </div>
      </div>

      {/* INLINE CSS FOR CUBE ANIMATION */}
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

      {/* ABOUT OHMYPY MODAL */}
      {showAboutModal && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setShowAboutModal(false)} />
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