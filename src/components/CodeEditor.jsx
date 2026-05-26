"use client";

import Editor from "@monaco-editor/react";
import { useRef } from "react";

export default function CodeEditor({ value, onChange }) {
  const editorRef = useRef(null);

  const handleEditorWillMount = (monaco) => {
    monaco.editor.defineTheme("ohmypy-theme", {
      base: "vs-dark",
      inherit: true,
      rules: [
        { token: "comment", foreground: "6272a4", fontStyle: "italic" },
        { token: "keyword", foreground: "ff79c6" },
        { token: "string", foreground: "f1fa8c" },
        { token: "number", foreground: "bd93f9" },
        { token: "identifier", foreground: "8be9fd" },
      ],
      colors: {
        "editor.background": "#00000000", 
        "editor.lineHighlightBackground": "#ffffff0a",
        "editorLineNumber.foreground": "#ffffff40",
        "editor.selectionBackground": "#ffffff20",
      },
    });
  };

  const handleEditorDidMount = (editor, monaco) => {
    editorRef.current = editor;
  };

  return (
    <div className="w-full h-full p-2">
      <Editor
        height="100%"
        defaultLanguage="python"
        theme="ohmypy-theme"
        value={value}
        onChange={(newCode) => onChange(newCode)} 
        beforeMount={handleEditorWillMount}
        onMount={handleEditorDidMount}
        options={{
          minimap: { enabled: false },
          fontSize: 16,
          fontFamily: "var(--font-mono)",
          padding: { top: 24, bottom: 24 },
          scrollBeyondLastLine: false,
          smoothScrolling: true,
          cursorBlinking: "smooth",
          contextmenu: false,
        }}
      />
    </div>
  );
}