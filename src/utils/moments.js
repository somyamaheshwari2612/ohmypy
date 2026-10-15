import { getMistakeHistory, getCompletedQuests, getPasteCount, getRunCount } from "./memory";

// THE MASTER CATALOG (24 Unique Moments)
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
  {
    id: "zen_master",
    title: "Zen of Python",
    description: "Successfully executed code 25 times! You are building muscle memory like a true developer.",
    icon: "🧘‍♂️",
    rarity: "legendary",
    condition: () => getRunCount() >= 25
  },
  {
    id: "grandmaster_coder",
    title: "Grandmaster Pythonista",
    description: "Completed 15 quests across the curriculum. You are truly unstoppable!",
    icon: "👑",
    rarity: "legendary",
    condition: (mistakes, quests) => Object.keys(quests).length >= 15
  },
  {
    id: "file_architect",
    title: "Module Architect",
    description: "Created multiple Python files in your local workspace. Real projects have real structure!",
    icon: "🏛️",
    rarity: "legendary",
    condition: () => {
      if (typeof window === "undefined") return false;
      try {
        const raw = localStorage.getItem("ohmypy_files_v1");
        return raw ? JSON.parse(raw).length >= 3 : false;
      } catch (e) {
        return false;
      }
    }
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
  {
    id: "type_juggler",
    title: "Type Juggler's Dilemma",
    description: "Tripped over a TypeError. You can't concatenate strings and integers without casting!",
    icon: "🤹",
    rarity: "rare",
    condition: (mistakes) => (mistakes["TypeError"] || 0) >= 2
  },
  {
    id: "index_voyager",
    title: "Out of Bounds Voyager",
    description: "Reached for an index that didn't exist in the list. Remember, Python indexing starts at 0!",
    icon: "🛰️",
    rarity: "rare",
    condition: (mistakes) => (mistakes["IndexError"] || 0) >= 1
  },
  {
    id: "key_hunter",
    title: "Lost In The Dictionary",
    description: "Looked up a key that wasn't registered. KeyError detected!",
    icon: "🗝️",
    rarity: "rare",
    condition: (mistakes) => (mistakes["KeyError"] || 0) >= 1
  },
  {
    id: "ten_streak_champ",
    title: "Decathlon Scholar",
    description: "Completed 10 quests! Double-digit quest milestone unlocked.",
    icon: "🔟",
    rarity: "rare",
    condition: (mistakes, quests) => Object.keys(quests).length >= 10
  },
  {
    id: "copy_paste_necromancer",
    title: "Copy-Paste Necromancer",
    description: "Pasted code 10 times. You are raising code from the dead, but do you know how it works?",
    icon: "🧟",
    rarity: "rare",
    condition: () => getPasteCount() >= 10
  },
  {
    id: "night_owl_coder",
    title: "Midnight Oil Coder",
    description: "Executed Python code during the late hours of the night. True programmer hours!",
    icon: "🦉",
    rarity: "rare",
    condition: () => {
      const hours = new Date().getHours();
      return hours >= 0 && hours < 5;
    }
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
    id: "quest_apprentice",
    title: "High-Five Pioneer",
    description: "Completed 5 quests! You have graduated from novice to apprentice.",
    icon: "🖐️",
    rarity: "common",
    condition: (mistakes, quests) => Object.keys(quests).length >= 5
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
    id: "code_runner_bronze",
    title: "Spark Of Execution",
    description: "Ran code 5 times in the playground. Getting into the feedback loop!",
    icon: "⚡",
    rarity: "common",
    condition: () => getRunCount() >= 5
  },
  {
    id: "pure_mode_enthusiast",
    title: "Flying Solo",
    description: "Used the Normal Python Editor (No AI) mode to code independently without companion help.",
    icon: "🦅",
    rarity: "common",
    condition: () => {
      if (typeof window === "undefined") return false;
      return localStorage.getItem("ohmypy_mode") === "normal";
    }
  },
  {
    id: "file_creator_first",
    title: "Multi-File Trainee",
    description: "Created your second project file in the playground. Multi-file coding unlocked!",
    icon: "📁",
    rarity: "common",
    condition: () => {
      if (typeof window === "undefined") return false;
      try {
        const raw = localStorage.getItem("ohmypy_files_v1");
        return raw ? JSON.parse(raw).length >= 2 : false;
      } catch (e) {
        return false;
      }
    }
  },
  {
    id: "comment_philosopher",
    title: "The Chronicler",
    description: "Wrote code containing Python comments (#). Explaining logic to your future self is true wisdom!",
    icon: "📜",
    rarity: "common",
    condition: () => {
      if (typeof window === "undefined") return false;
      try {
        const savedCode = localStorage.getItem("ohmypy_editor_code") || "";
        return savedCode.includes("#");
      } catch (e) {
        return false;
      }
    }
  },
  {
    id: "century_coder",
    title: "Fifty-Run Veteran",
    description: "Executed Python code 50 times in OhMyPy! Your determination knows no bounds.",
    icon: "💯",
    rarity: "legendary",
    condition: () => getRunCount() >= 50
  },
  {
    id: "perfectionist_solver",
    title: "Seven Wonders Coder",
    description: "Completed 7 quests with a sharp mind. True analytical prowess!",
    icon: "🎯",
    rarity: "rare",
    condition: (mistakes, quests) => Object.keys(quests).length >= 7
  },
  {
    id: "master_of_memory",
    title: "Package Architect",
    description: "Created 4 or more files in your project workspace. A complete Python package in your browser!",
    icon: "💾",
    rarity: "legendary",
    condition: () => {
      if (typeof window === "undefined") return false;
      try {
        const raw = localStorage.getItem("ohmypy_files_v1");
        return raw ? JSON.parse(raw).length >= 4 : false;
      } catch (e) {
        return false;
      }
    }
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

export function getUnlockedMoments() {
  if (typeof window === "undefined") return [];
  const saved = localStorage.getItem("ohmypy_unlocked_moments");
  return saved ? JSON.parse(saved) : [];
}