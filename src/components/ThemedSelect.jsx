"use client";

import { useState, useRef, useEffect } from "react";

export default function ThemedSelect({
  value,
  onChange,
  options = [],
  variant = "compact",
  placeholder = "Select...",
  className = ""
}) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const selectedOption = options.find((opt) => opt.value === value) || options[0];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (val) => {
    onChange(val);
    setIsOpen(false);
  };

  if (variant === "full") {
    return (
      <div ref={containerRef} className={`relative w-full ${className}`}>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl bg-black/60 border transition-all text-sm font-medium
            ${isOpen 
              ? "border-fuchsia-500/60 shadow-[0_0_15px_rgba(217,70,239,0.3)] bg-white/10" 
              : "border-white/15 hover:border-white/30 hover:bg-white/5"}`}
        >
          <div className="flex items-center gap-2 min-w-0">
            {selectedOption?.icon && <span className="text-base">{selectedOption.icon}</span>}
            <span className="text-white font-semibold truncate">{selectedOption?.label || placeholder}</span>
          </div>
          <svg
            className={`w-4 h-4 text-white/50 transition-transform duration-200 shrink-0 ${isOpen ? "rotate-180 text-fuchsia-400" : ""}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 z-[150] bg-black/95 backdrop-blur-2xl border border-white/20 rounded-2xl p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.85)] flex flex-col gap-1 max-h-72 overflow-y-auto custom-scrollbar animate-slide-up">
            {options.map((option) => {
              const isSelected = option.value === value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleSelect(option.value)}
                  className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-all group
                    ${isSelected
                      ? "bg-fuchsia-600/30 border border-fuchsia-500/40 text-white shadow-sm"
                      : "hover:bg-white/10 border border-transparent text-white/70 hover:text-white"}`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {option.icon && <span className="text-lg">{option.icon}</span>}
                    <div className="flex flex-col min-w-0">
                      <span className="text-xs font-bold leading-tight group-hover:text-fuchsia-200 transition-colors">
                        {option.label}
                      </span>
                      {option.subtitle && (
                        <span className="text-[10px] text-white/40 leading-tight mt-0.5 truncate">
                          {option.subtitle}
                        </span>
                      )}
                    </div>
                  </div>
                  {isSelected && (
                    <span className="text-xs text-fuchsia-400 font-bold ml-2">✓</span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // COMPACT VARIANT (HEADER PILL ATTACHMENT)
  return (
    <div ref={containerRef} className={`relative inline-block ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all border whitespace-nowrap cursor-pointer
          ${isOpen
            ? "bg-white/20 border-fuchsia-400/80 text-white shadow-[0_0_12px_rgba(217,70,239,0.35)]"
            : "bg-white/10 border-white/20 text-white/80 hover:text-white hover:bg-white/15 hover:border-white/40"}`}
        title="Select Pyaara AI Personality"
      >
        {selectedOption?.icon && <span>{selectedOption.icon}</span>}
        <span>{selectedOption?.label || placeholder}</span>
        <svg
          className={`w-3 h-3 text-white/60 transition-transform duration-200 ${isOpen ? "rotate-180 text-fuchsia-400" : ""}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 z-[150] w-56 bg-black/95 backdrop-blur-2xl border border-white/20 rounded-2xl p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.9)] flex flex-col gap-1 animate-slide-up">
          <div className="px-2 py-1 text-[10px] uppercase tracking-wider font-extrabold text-white/40 border-b border-white/5 mb-0.5 flex items-center justify-between">
            <span>Pyaara Personality</span>
            <span className="text-fuchsia-400 text-xs">✨</span>
          </div>
          {options.map((option) => {
            const isSelected = option.value === value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => handleSelect(option.value)}
                className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-left transition-all group
                  ${isSelected
                    ? "bg-fuchsia-600/30 border border-fuchsia-500/40 text-white shadow-sm"
                    : "hover:bg-white/10 border border-transparent text-white/70 hover:text-white"}`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  {option.icon && <span className="text-sm">{option.icon}</span>}
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs font-bold leading-tight group-hover:text-fuchsia-200 transition-colors">
                      {option.label}
                    </span>
                    {option.subtitle && (
                      <span className="text-[10px] text-white/40 leading-tight mt-0.5 truncate">
                        {option.subtitle}
                      </span>
                    )}
                  </div>
                </div>
                {isSelected && (
                  <span className="text-xs text-fuchsia-400 font-bold ml-1.5">✓</span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
