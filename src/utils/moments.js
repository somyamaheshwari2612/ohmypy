import { getMistakeHistory, getCompletedQuests, getPasteCount } from "./memory";

// THE MASTER CATALOG
export const MOMENTS_CATALOG = [
  // 🏆 LEGENDARY
  {
    id: "courage_to_fail",
    title: "The Courage To Fail",
    description: "Ran broken code for the very first time. Safe experimentation is how we learn! Welcome to OhMyPy.",
    icon: "❤️‍🔥",
    rarity: "legendary",
    condition: (mistakes, quests, totalMistakes) => totalMistakes >= 1
  },
  {
    id: "divide_by_depression",
    title: "Divide By Depression",
    description: "Division by zero detected. Mathematics has officially left the chat.",
    icon: "🕳️",
    rarity: "legendary",
    condition: (mistakes) => (mistakes["ZeroDivisionError"] || 0) >= 1
  },
  
  // ✨ RARE
  {
    id: "colon_catastrophe",
    title: "Colon Catastrophe",
    description: "Forgot the colon enough times to anger Python itself.",
    icon: "🧛‍♂️",
    rarity: "rare",
    condition: (mistakes) => (mistakes["SyntaxError"] || 0) >= 5
  },
  {
    id: "infinite_loop_victim",
    title: "Infinite Loop Victim",
    description: "Accidentally created a loop that refused to stop. The engine barely survived.",
    icon: "🌀",
    rarity: "rare",
    condition: (mistakes) => (mistakes["TimeoutError"] || 0) >= 1
  },
  {
    id: "pain_builds_character",
    title: "Pain Builds Character",
    description: "Survived 25 total errors. You are becoming forged in fire.",
    icon: "⚔️",
    rarity: "rare",
    condition: (mistakes, quests, totalMistakes) => totalMistakes >= 25
  },

  // 🟢 COMMON
  {
    id: "quest_novice",
    title: "The Journey Begins",
    description: "Successfully completed your very first Quest!",
    icon: "🌱",
    rarity: "common",
    condition: (mistakes, quests) => Object.keys(quests).length >= 1
  },
  {
    id: "baby_pythonista",
    title: "Baby Pythonista",
    description: "Completed 3 quests. You are officially on your way.",
    icon: "🐣",
    rarity: "common",
    condition: (mistakes, quests) => Object.keys(quests).length >= 3
  },
  {
    id: "spacebar_warrior",
    title: "Spacebar Warrior",
    description: "Encountered multiple Indentation errors. Python is very picky about spaces!",
    icon: "🌌",
    rarity: "common",
    condition: (mistakes) => (mistakes["IndentationError"] || 0) >= 3
  },
  {
    id: "identity_crisis",
    title: "Identity Crisis",
    description: "Triggered a NameError. Did you misspell a variable or forget to define it?",
    icon: "🕵️",
    rarity: "common",
    condition: (mistakes) => (mistakes["NameError"] || 0) >= 2
  },
  {
    id: "logic_alchemist",
    title: "Logic Alchemist",
    description: "Syntax was perfect, but the logic was flawed. An output mismatch!",
    icon: "🧪",
    rarity: "common",
    condition: (mistakes) => (mistakes["LogicError"] || 0) >= 1
  },
  {
    id: "ctrl_c_ctrl_v",
    title: "Ctrl+C Ctrl+V Arc",
    description: "Copying energy detected. Make sure you actually understand the spell you are casting!",
    icon: "📋",
    rarity: "common",
    condition: () => getPasteCount() >= 1
  },
  {
    id: "copy_paste_necromancer",
    title: "Copy-Paste Necromancer",
    description: "Pasted code 10 times. You are raising code from the dead, but do you know how it works?",
    icon: "🧟",
    rarity: "rare",
    condition: () => getPasteCount() >= 10
  }
];

export function checkAndUnlockMoments() {
  if (typeof window === "undefined") return null;
  
  const mistakes = getMistakeHistory() || {};
  const quests = getCompletedQuests() || {};
  const totalMistakes = Object.values(mistakes).reduce((a, b) => a + b, 0);

  const unlockedIds = JSON.parse(localStorage.getItem("ohmypy_unlocked_moments") || "[]");

  for (const moment of MOMENTS_CATALOG) {
    if (!unlockedIds.includes(moment.id) && moment.condition(mistakes, quests, totalMistakes)) {
      unlockedIds.push(moment.id);
      localStorage.setItem("ohmypy_unlocked_moments", JSON.stringify(unlockedIds));
      return moment; 
    }
  }
  return null;
}
// --- MISSING HELPER FUNCTION ---
export function getUnlockedMoments() {
  if (typeof window === "undefined") return [];
  const saved = localStorage.getItem("ohmypy_unlocked_moments");
  return saved ? JSON.parse(saved) : [];
}