const MEMORY_KEY = "ohmypy_mistake_history";

export function getMistakeHistory() {
  if (typeof window === "undefined") return {}; 
  
  const stored = localStorage.getItem(MEMORY_KEY);
  return stored ? JSON.parse(stored) : {};
}

export function recordMistake(rawError) {
  if (typeof window === "undefined") return null;

  const history = getMistakeHistory();
  let mistakeType = "general_error";

  const lines = rawError.trim().split('\n');
  const lastLine = lines[lines.length - 1] || "";

  // Extract the exact Error Class dynamically
  const match = lastLine.match(/^([A-Za-z]+Error):/);
  
  if (match) {
    mistakeType = match[1]; 
  } else if (lastLine.toLowerCase().includes("invalid syntax")) {
    mistakeType = "SyntaxError";
  } else if (lastLine.toLowerCase().includes("unexpected indent")) {
    mistakeType = "IndentationError";
  }

  history[mistakeType] = (history[mistakeType] || 0) + 1;
  localStorage.setItem(MEMORY_KEY, JSON.stringify(history));

  return { type: mistakeType, count: history[mistakeType] };
}
// Inside src/utils/memory.js
const COMPLETED_QUESTS_KEY = "ohmypy_completed_quests";

export function getCompletedQuests() {
  if (typeof window === "undefined") return {};
  const stored = localStorage.getItem(COMPLETED_QUESTS_KEY);
  return stored ? JSON.parse(stored) : {};
}

export function saveQuestSubmission(questId, submittedCode) {
  if (typeof window === "undefined") return;
  
  const history = getCompletedQuests();
  history[questId] = {
    completed: true,
    submittedAt: new Date().toISOString(),
    answerCode: submittedCode
  };
  
  localStorage.setItem(COMPLETED_QUESTS_KEY, JSON.stringify(history));
}
// --- DAILY STREAK TRACKER ---
const STREAK_KEY = "ohmypy_streak_data";

export function updateAndGetStreak() {
  if (typeof window === "undefined") return 0;
  
  const today = new Date().toDateString(); // e.g., "Wed May 27 2026"
  const stored = localStorage.getItem(STREAK_KEY);
  let streakData = stored ? JSON.parse(stored) : { lastDate: null, count: 0 };

  if (streakData.lastDate === today) {
    return streakData.count; // Already logged in today, streak stays the same
  }

  if (streakData.lastDate) {
    // Calculate difference in days
    const lastDate = new Date(streakData.lastDate);
    const currentDate = new Date(today);
    const diffTime = Math.abs(currentDate - lastDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 

    if (diffDays === 1) {
      streakData.count += 1; // Consecutive day! Increment it.
    } else {
      streakData.count = 1; // Streak broken. Reset to 1.
    }
  } else {
    streakData.count = 1; // First time ever
  }

  streakData.lastDate = today;
  localStorage.setItem(STREAK_KEY, JSON.stringify(streakData));
  
  return streakData.count;
}
// --- XP AND LEVEL TRACKING ---
const XP_KEY = "ohmypy_xp_data";

export function getXPData() {
  if (typeof window === "undefined") return { xp: 0, level: 1 };
  const stored = localStorage.getItem(XP_KEY);
  return stored ? JSON.parse(stored) : { xp: 0, level: 1 };
}

export function addXP(amount) {
  if (typeof window === "undefined") return { xp: 0, level: 1, leveledUp: false };
  
  let data = getXPData();
  const oldLevel = data.level;
  
  data.xp += amount;
  // Level Formula: Every 100 XP is a level. Level 1 = 0-99, Level 2 = 100-199, etc.
  data.level = Math.floor(data.xp / 100) + 1; 
  
  localStorage.setItem(XP_KEY, JSON.stringify(data));
  
  return { 
    xp: data.xp, 
    level: data.level, 
    leveledUp: data.level > oldLevel 
  };
}

export function resetXP() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(XP_KEY);
  }
}
// --- COPY-PASTE TRACKER ---
export function recordPasteEvent() {
  if (typeof window === "undefined") return;
  const count = parseInt(localStorage.getItem("ohmypy_paste_count") || "0", 10);
  localStorage.setItem("ohmypy_paste_count", count + 1);
}

export function getPasteCount() {
  if (typeof window === "undefined") return 0;
  return parseInt(localStorage.getItem("ohmypy_paste_count") || "0", 10);
}

// --- EXECUTION RUN TRACKER ---
export function recordRunEvent() {
  if (typeof window === "undefined") return;
  const count = parseInt(localStorage.getItem("ohmypy_run_count") || "0", 10);
  localStorage.setItem("ohmypy_run_count", count + 1);
}

export function getRunCount() {
  if (typeof window === "undefined") return 0;
  return parseInt(localStorage.getItem("ohmypy_run_count") || "0", 10);
}