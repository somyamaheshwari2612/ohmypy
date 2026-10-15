const FILES_STORAGE_KEY = "ohmypy_files_v1";
const ACTIVE_FILE_ID_KEY = "ohmypy_active_file_id";
const LEGACY_CACHE_KEY = "ohmypy_playground_cache";

export const DEFAULT_MAIN_CODE = 'print("Welcome to OhMyPy! ✨")\n\nname = "Coder"\nprint(f"Welcome to your safe space, {name}!")';

export const DEFAULT_FILES = [
  {
    id: "main.py",
    name: "main.py",
    content: DEFAULT_MAIN_CODE,
    isEntry: true
  }
];

export function sanitizeFileName(rawName) {
  let name = (rawName || "").trim();
  if (!name) name = "script.py";
  name = name.replace(/[^a-zA-Z0-9_\-.]/g, "_");
  if (!name.endsWith(".py")) {
    name += ".py";
  }
  return name;
}

export function getStoredFiles() {
  if (typeof window === "undefined") return DEFAULT_FILES;

  try {
    const raw = localStorage.getItem(FILES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn("Failed to parse stored files:", err);
  }

  // Check legacy cache
  const legacyCode = localStorage.getItem(LEGACY_CACHE_KEY);
  if (legacyCode) {
    const files = [
      {
        id: "main.py",
        name: "main.py",
        content: legacyCode,
        isEntry: true
      }
    ];
    saveFiles(files);
    return files;
  }

  saveFiles(DEFAULT_FILES);
  return DEFAULT_FILES;
}

export function saveFiles(files) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(FILES_STORAGE_KEY, JSON.stringify(files));
    // Keep legacy cache in sync with main.py or first file for backwards compatibility
    const mainFile = files.find(f => f.name === "main.py") || files[0];
    if (mainFile) {
      localStorage.setItem(LEGACY_CACHE_KEY, mainFile.content);
    }
  } catch (err) {
    console.warn("Failed to persist files:", err);
  }
}

export function getStoredActiveFileId() {
  if (typeof window === "undefined") return "main.py";
  return localStorage.getItem(ACTIVE_FILE_ID_KEY) || "main.py";
}

export function saveActiveFileId(id) {
  if (typeof window === "undefined") return;
  localStorage.setItem(ACTIVE_FILE_ID_KEY, id);
}

export function downloadTextFile(filename, textContent, mimeType = "text/plain;charset=utf-8") {
  if (typeof window === "undefined") return;
  const blob = new Blob([textContent], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

// Share helpers using URL fragment / query encoding
export function createShareableCodeUrl(code, filename = "main.py") {
  if (typeof window === "undefined") return "";
  const baseUrl = `${window.location.origin}${window.location.pathname}`;
  const payload = {
    c: code,
    f: filename
  };
  const encoded = encodeURIComponent(btoa(unescape(encodeURIComponent(JSON.stringify(payload)))));
  return `${baseUrl}#share=${encoded}`;
}

export function parseSharedDataFromUrl() {
  if (typeof window === "undefined") return null;
  const hash = window.location.hash || "";
  const match = hash.match(/#share=([^&]+)/);
  if (!match) return null;

  try {
    const rawJson = decodeURIComponent(escape(atob(decodeURIComponent(match[1]))));
    const data = JSON.parse(rawJson);
    return data;
  } catch (err) {
    console.warn("Invalid shared URL payload", err);
    return null;
  }
}
