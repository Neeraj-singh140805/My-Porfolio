"use client";

import React, { useState, useEffect } from "react";
import { Moon, Sun, Terminal } from "lucide-react";
import { soundFx } from "@/lib/sounds";

export type ThemeMode = "dark" | "light" | "cyber";

export function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeMode>("dark");

  useEffect(() => {
    const saved = (localStorage.getItem("neeraj-theme") as ThemeMode) || "dark";
    setTheme(saved);
    applyTheme(saved);
  }, []);

  const applyTheme = (mode: ThemeMode) => {
    const root = document.documentElement;
    root.classList.remove("dark", "light", "cyber");
    root.classList.add(mode);
    localStorage.setItem("neeraj-theme", mode);
  };

  const cycleTheme = () => {
    soundFx.playClick();
    const modes: ThemeMode[] = ["dark", "cyber", "light"];
    const next = modes[(modes.indexOf(theme) + 1) % modes.length];
    setTheme(next);
    applyTheme(next);
  };

  return (
    <button
      onClick={cycleTheme}
      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-mono border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] text-white/80 hover:text-white transition-all backdrop-blur-md"
      title={`Theme: ${theme.toUpperCase()} (Click to toggle)`}
      aria-label="Toggle theme mode"
    >
      {theme === "dark" && <Moon className="w-3.5 h-3.5 text-[#E1E4E8]" />}
      {theme === "cyber" && <Terminal className="w-3.5 h-3.5 text-violet-400 animate-pulse" />}
      {theme === "light" && <Sun className="w-3.5 h-3.5 text-amber-400" />}
      <span className="hidden sm:inline capitalize">{theme}</span>
    </button>
  );
}
