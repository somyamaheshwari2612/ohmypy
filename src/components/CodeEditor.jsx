"use client";

import Editor from "@monaco-editor/react";
import { useRef } from "react";
import { recordPasteEvent } from "@/utils/memory";

export default function CodeEditor({ value, onChange, fontSize = 16 }) {
  const handlePaste = () => {
    recordPasteEvent();
    // We don't stop the paste! Let them paste, we just secretly log it. 👀
  };
  // 1. Initialize the ref to store the editor instance
  const editorRef = useRef(null);

  // 2. Define custom themes before the editor mounts
  const handleEditorWillMount = (monaco) => {
    monaco.editor.defineTheme("ohmypy-theme-transparent", {
      base: "vs-dark", // Inherit basic token colors from vs-dark
      inherit: true,
      rules: [],
      colors: {
        // Change this line to make the background transparent
        "editor.background": "#00000000", // <--- Transparent Hex-Alpha
      },
    });
  };

  // 3. Store the editor instance once it has mounted
  const handleEditorDidMount = (editor, monaco) => {
    editorRef.current = editor;
  };

  return (
    // The container already lacks a background color, 
    // allowing the underlying content to show through.
    <div onPasteCapture={handlePaste} className="w-full h-full relative">
    <div className="w-full h-full rounded-2xl overflow-hidden border border-white/10 p-2">
      <Editor
        height="100%"
        defaultLanguage="python"
        theme="ohmypy-theme-transparent" // Use the new transparent theme name
        value={value}
        onChange={(newCode) => onChange(newCode)}
        beforeMount={handleEditorWillMount}
        onMount={handleEditorDidMount}
        options={{
          minimap: { enabled: false },
          fontSize: fontSize,
          fontFamily: "var(--font-mono, 'Fira Code', 'JetBrains Mono', monospace)",
          fontLigatures: true,
          padding: { top: 24, bottom: 24 },
          scrollBeyondLastLine: false,
          smoothScrolling: true,
          cursorBlinking: "smooth",
          contextmenu: false,
        }}
      />
    </div>
  </div>
  );
}