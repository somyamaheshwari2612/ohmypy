import { useEffect, useRef, useState } from "react";

export function usePyodide() {
  const [isReady, setIsReady] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const workerRef = useRef(null);

  useEffect(() => {
    let worker;
    if (typeof window !== "undefined") {
      worker = new Worker("/workers/pyodideWorker.js");
      workerRef.current = worker;

      worker.onmessage = (e) => {
        if (e.data.id === "init") {
          setIsReady(true);
        }
      };
      
      // Initialize Python
      worker.postMessage({ id: "init", pythonCode: "print('init')", isCheckOnly: true });
    }
    return () => {
      if (worker) worker.terminate();
    };
  }, []);

  const runCode = (pythonCode, isCheckOnly = false, standardInput = "", options = {}) => {
    return new Promise((resolve) => {
      if (!workerRef.current) return;
      if (!isCheckOnly) setIsRunning(true);
      
      const messageId = Date.now();
      let timeoutId = null;

      // 12-second safety net for the fallback mode
      if (!isCheckOnly) {
        timeoutId = setTimeout(() => {
          workerRef.current.terminate();
          setIsRunning(false);
          setIsReady(false);
          resolve({ output: null, error: "Execution timed out. Did you create an infinite loop?" });
        }, 12000); 
      }

      const handleMessage = (e) => {
        if (e.data.id === messageId) {
          if (timeoutId) clearTimeout(timeoutId);
          workerRef.current.removeEventListener("message", handleMessage);
          if (!isCheckOnly) setIsRunning(false);
          resolve({ output: e.data.results, error: e.data.error });
        }
      };

      workerRef.current.addEventListener("message", handleMessage);
      workerRef.current.postMessage({
        id: messageId,
        pythonCode,
        isCheckOnly,
        standardInput,
        files: options.files || null,
        filename: options.filename || "main.py"
      });
    });
  };

  // NEW: We are exposing the actual worker so page.js can use it!
  return { runCode, isReady, isRunning, pyodideWorker: workerRef.current };
}