# OhMyPy ✨

**An emotionally intelligent Python coding playground.**

OhMyPy is an interactive, browser-based Python learning environment designed to make coding fun, engaging, and personal. Built with Next.js, it features an in-browser Python runtime and an AI companion named **Pyaara** to help you learn, debug, and write Python code.

## 🚀 Features

- **In-Browser Python Execution:** Powered by Pyodide, run Python code directly in your browser without any setup.
- **Pyaara, Your AI Buddy:** An AI companion that helps you learn Python. Switch between different personas like "Teacher", "Roast", or even an "Anime Protagonist"!
- **Quests & XP:** Complete coding quests to earn XP and build your programming streak.
- **Moments & Achievements:** Track your learning milestones and unlock special moments.
- **Interactive Playground:** A full-featured code editor using Monaco Editor with a sleek, transparent theme and a modern UI.
- **Docs & Settings:** Built-in documentation dashboard and customizable settings for a personalized experience.

## 🛠️ Tech Stack

- **Framework:** Next.js (App Router)
- **UI/Styling:** React, TailwindCSS
- **Code Editor:** `@monaco-editor/react`
- **Python Runtime:** Pyodide
- **AI Integrations:** `@google/generative-ai`, `groq-sdk`
- **Analytics:** `@vercel/analytics`

## 💻 Getting Started

First, clone the repository and install the dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

Then, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📂 Project Structure

- `src/app/` - Next.js application routes and core layout.
- `src/components/` - Reusable UI components like `CodeEditor`, `QuestsDashboard`, `InteractiveBackground`, etc.
- `src/utils/` - Helper functions for memory (streak/XP tracking) and moments.
- `src/hooks/` - Custom React hooks, including `usePyodide` for Python execution.

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests. Let's make learning Python a delightful experience for everyone.

## 📄 License

This project is licensed under the MIT License. See the `LICENSE` file for more details.
