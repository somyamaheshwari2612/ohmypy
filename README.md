# OhMyPy ✨

**An emotionally intelligent, modern Python coding playground and learning realm.**

OhMyPy is an interactive, browser-based Python learning environment designed to make coding fun, engaging, and personal. Powered by an in-browser Python runtime (Pyodide), OhMyPy offers both a **Pure Python Editor (No AI)** for standard coding, and an emotionally intelligent AI companion named **Pyaara** to guide, debug, and celebrate your programming journey.

---

## 🚀 Key Features

### ⚡ Pure Python Mode (No AI)
- **First-Glance Visibility:** Instantly toggle between **⚡ No AI** and **✨ Pyaara AI** right from the top navigation bar or editor toolbar.
- **Pure Standard Execution:** Run scripts directly against the Pyodide engine with zero AI commentary or interruptions — perfect for online Python experimentation, homework, and quick tests.

### ✨ Pyaara AI Companion
- **Dynamic Personas:** Choose how Pyaara speaks to you:
  - 👨‍🏫 **Teacher:** Patient, encouraging step-by-step guidance.
  - 😎 **Chill:** Relaxed, conversational explanations.
  - 😂 **Funny:** Humorous commentary with tech jokes.
  - 🔥 **Savage:** Tough-love roasts for silly syntax errors.
  - 🌸 **Anime Senpai:** Energetic, motivational anime tropes.
  - 🧙‍♂️ **Mentor:** Philosophical and architectural wisdom.
- **Smart Hints & Error Explanation:** Pyaara analyzes your code and runtime tracebacks, translating confusing Python errors into beginner-friendly insights without spoiling solutions outright.

### 📁 Multi-File Workspace & Local Persistence
- **Tabbed File Manager:** Create, rename, delete, and switch between multiple Python files (`main.py`, `utils.py`, `models.py`).
- **Cross-File Imports:** Seamlessly import your custom modules (`import utils` / `from helper import greet`).
- **Auto-Save:** All files, code edits, and workspace states are automatically persisted locally in your browser's `localStorage`.

### 📥 Download & Share
- **Code Export:** Download the active file as `.py` in one click.
- **Output Export:** Download the complete terminal output history as `.txt`.
- **Instant Sharing:** Generate shareable URLs encoding your code to collaborate with friends, or copy latest output directly to clipboard.

### 🎯 30 Interactive Quests
- Spans **Beginner** to **Intermediate** levels:
  - Print Saga (`print()`, multiple statements)
  - String Sorcery (quotes, concatenation, `.upper()`, slicing `[0:4]`)
  - Variables & Data Types (casting, integers, booleans)
  - Math & Arithmetic (modulo `%`, exponentiation `**`, functions)
  - Control Flow (if/elif/else, comparisons `>=`)
  - Loops & Iteration (`for`, `while`, countdowns)
  - Collections (lists, `.append()`, `len()`, dictionaries `{}`)
  - Functions (`def`, parameters, `return`)
- Quest Types: **Blank Canvas**, **Fix The Bug**, and **Predict Output**.

### 🏆 28 OhMyPy Moments & Achievements
- Milestone & edge-case unlock system with distinct rarity glows:
  - **Legendary:** *The Courage To Fail*, *Divide By Depression*, *Zen of Python*, *Grandmaster Pythonista*, *Fifty-Run Veteran*, *Package Architect*.
  - **Rare:** *Colon Catastrophe*, *Infinite Loop Victim*, *Pain Builds Character*, *Type Juggler's Dilemma*, *Out of Bounds Voyager*, *Lost In The Dictionary*, *Decathlon Scholar*, *Midnight Oil Coder*, *Seven Wonders Coder*.
  - **Common:** *The Journey Begins*, *Baby Pythonista*, *High-Five Pioneer*, *Spacebar Warrior*, *Identity Crisis*, *Logic Alchemist*, *Spark Of Execution*, *Flying Solo (No AI)*, *The Chronicler*, *Multi-File Trainee*.

### 🖥️ Rock-Solid Interactive Terminal
- **Interactive `input()` Support:** True synchronous blocking `input()` in Python using SharedArrayBuffer & Web Workers.
- **Infinite Loop Detection:** Automatic 4-second execution guard prevents browser freeze when a while loop runs wild.
- **Zero-Jitter Input UI:** Stable, flicker-free command prompt for typing terminal inputs.

---

## 🛠️ Tech Stack

- **Framework:** Next.js (App Router)
- **UI & Styling:** React, Vanilla CSS, TailwindCSS
- **Code Editor:** `@monaco-editor/react` (Custom transparent dark theme)
- **Python Runtime:** Pyodide (WebAssembly)
- **AI Integrations:** Google Generative AI SDK (`@google/generative-ai`)
- **Analytics:** `@vercel/analytics`

---

## 💻 Getting Started

### Prerequisites
- Node.js 18+ installed on your system.

### Installation
Clone the repository and install dependencies:

```bash
git clone https://github.com/somyamaheshwari2612/ohmypy.git
cd ohmypy
npm install
```

### Environment Variables
Create a `.env.local` file in the root directory and add your Google Gemini API key:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### Development Server
Run the local dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to explore OhMyPy.

---

## 📂 Project Structure

```
ohmypy/
├── public/
│   └── workers/
│       └── pyodideWorker.js     # Web worker executing Pyodide in isolated thread
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── chat/            # Gemini AI streaming endpoint for Pyaara
│   │   ├── globals.css          # Core design tokens, glassmorphism, animations
│   │   ├── layout.js            # Root layout with metadata & fonts
│   │   └── page.js              # Primary IDE workspace & state manager
│   ├── components/              # Modular UI components
│   │   ├── CodeEditor.jsx       # Monaco editor integration
│   │   ├── QuestsDashboard.jsx  # Interactive quest board
│   │   ├── MomentsModal.jsx     # Trophy room for unlocked moments
│   │   ├── InteractiveBackground.jsx # Dynamic ambient canvas
│   │   └── OutputConsole.jsx    # Terminal output stream
│   ├── hooks/
│   │   └── usePyodide.js        # Pyodide initialization & worker bridge
│   └── utils/
│       ├── challenges.js        # 30 Curated coding challenges & solutions
│       ├── moments.js           # 28 Moments definitions & unlock conditions
│       ├── memory.js            # XP, streaks, paste counts, run counters
│       └── fileManager.js       # Multi-file localStorage manager & zip generator
├── updates.txt                  # Project task tracking
└── README.md
```

---

## 🤝 Contributing

Contributions are welcome! Whether adding new Quests, defining fun new Moments, or polishing the UI/UX, feel free to open issues or submit pull requests.

## 📄 License

This project is licensed under the MIT License.
