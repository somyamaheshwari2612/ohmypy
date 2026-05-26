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