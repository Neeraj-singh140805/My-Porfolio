"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, Terminal, Command, Menu, X, Compass, Zap } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { SoundToggle } from "./SoundToggle";
import { soundFx } from "@/lib/sounds";
import { useChapter, CHAPTERS, ChapterId } from "@/lib/chapterContext";

interface NavbarProps {
  onOpenAiChat: () => void;
  onOpenCommandPalette: () => void;
  onOpenTerminal: () => void;
  onStartRecruiterTour?: () => void;
}

export function Navbar({ onOpenAiChat, onOpenCommandPalette, onOpenTerminal, onStartRecruiterTour }: NavbarProps) {
  const { activeChapter, scrollProgress, storyMode, setStoryMode, goToChapter } = useChapter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: Array<{ label: string; chapterId: ChapterId }> = [
    { label: "Who", chapterId: "chapter-01" },
    { label: "Spark", chapterId: "chapter-02" },
    { label: "Toolkit", chapterId: "chapter-03" },
    { label: "Builds", chapterId: "chapter-04" },
    { label: "Lab", chapterId: "chapter-05" },
    { label: "Path", chapterId: "chapter-06" },
    { label: "Proof", chapterId: "chapter-07" },
    { label: "Contact", chapterId: "chapter-08" },
  ];

  const handleNavClick = (chapterId: ChapterId) => {
    soundFx.playClick();
    goToChapter(chapterId);
    setMobileMenuOpen(false);
  };

  const toggleStoryMode = () => {
    soundFx.playClick();
    setStoryMode(storyMode === "story" ? "quick" : "story");
  };

  return (
    <>
      {/* Top Precision Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-white/5 z-50">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 shadow-[0_0_10px_#22d3ee] transition-all duration-100 ease-out"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>

      {/* Floating Glass Navbar */}
      <header className="fixed top-4 left-0 right-0 z-40 px-4 sm:px-6 transition-all duration-300">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-3 sm:px-4 py-2 rounded-full border border-white/10 bg-[#090B12]/85 backdrop-blur-xl shadow-2xl shadow-black/60">
          {/* Logo / Identity */}
          <button
            onClick={() => handleNavClick("chapter-01")}
            className="flex items-center gap-2.5 pl-2 group text-left"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 via-blue-600 to-violet-600 p-[1.5px] transition-transform duration-300 group-hover:scale-105">
              <div className="w-full h-full rounded-full bg-[#05060A] flex items-center justify-center">
                <span className="font-mono text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-violet-300">
                  NS
                </span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-semibold tracking-wide text-white group-hover:text-cyan-300 transition-colors">
                Neeraj Singh
              </span>
              <span className="text-[10px] font-mono text-white/40 tracking-wider">
                AI ENGINEER
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 text-xs font-medium">
            {navLinks.map((link) => {
              const isActive = activeChapter === link.chapterId;
              return (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.chapterId)}
                  className={`px-3 py-1.5 rounded-full transition-all duration-200 text-xs font-mono ${
                    isActive
                      ? "text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 shadow-[0_0_12px_rgba(6,182,212,0.2)]"
                      : "text-white/60 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Tools */}
          <div className="flex items-center gap-2">
            {/* Story Mode / Quick View Switcher */}
            <button
              onClick={toggleStoryMode}
              className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-mono border transition-all ${
                storyMode === "story"
                  ? "border-cyan-400/40 bg-cyan-950/30 text-cyan-200"
                  : "border-white/10 bg-white/[0.04] text-white/60 hover:text-white"
              }`}
              title={`Navigation Mode: ${storyMode === "story" ? "Story Mode" : "Quick View"}`}
            >
              <Zap className="w-3 h-3 text-cyan-400" />
              <span className="capitalize">{storyMode}</span>
            </button>

            {/* Ask AI Pill Button */}
            <button
              onClick={() => {
                soundFx.playPulse();
                onOpenAiChat();
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-violet-500/20 hover:from-cyan-500/30 hover:via-blue-500/30 hover:to-violet-500/30 border border-cyan-400/30 text-cyan-200 transition-all shadow-[0_0_15px_rgba(6,182,212,0.2)] hover:scale-105 active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>Ask AI</span>
            </button>

            {/* Terminal Button */}
            <button
              onClick={() => {
                soundFx.playClick();
                onOpenTerminal();
              }}
              className="hidden md:flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-mono border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] text-white/60 hover:text-white transition-all"
              title="Open Terminal (Press ` or /)"
            >
              <Terminal className="w-3.5 h-3.5 text-violet-400" />
              <span>~/sh</span>
            </button>

            {/* Cmd+K shortcut */}
            <button
              onClick={() => {
                soundFx.playClick();
                onOpenCommandPalette();
              }}
              className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-mono border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] text-white/60 hover:text-white transition-all"
              title="Search (Cmd + K)"
            >
              <Command className="w-3.5 h-3.5" />
              <span>K</span>
            </button>

            <SoundToggle />
            <ThemeToggle />

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 text-white/70 hover:text-white rounded-lg focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-2 max-w-6xl mx-auto p-4 rounded-2xl border border-white/10 bg-[#090B12]/95 backdrop-blur-2xl shadow-2xl flex flex-col gap-2 animate-in fade-in slide-in-from-top-2">
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.chapterId)}
                  className={`px-3 py-2 rounded-xl text-xs font-mono text-left transition-all ${
                    activeChapter === link.chapterId
                      ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30"
                      : "text-white/80 hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  toggleStoryMode();
                }}
                className="flex items-center gap-1.5 text-xs font-mono text-cyan-400"
              >
                <Zap className="w-3.5 h-3.5" /> Mode: {storyMode}
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenTerminal();
                }}
                className="flex items-center gap-1.5 text-xs font-mono text-violet-400"
              >
                <Terminal className="w-3.5 h-3.5" /> ~/sh Terminal
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Right Side Chapter Indicator (Desktop) */}
      <div className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3 pointer-events-auto select-none">
        {CHAPTERS.map((c) => {
          const isActive = activeChapter === c.id;
          return (
            <button
              key={c.id}
              onClick={() => handleNavClick(c.id)}
              className="flex items-center gap-2 group cursor-pointer"
            >
              <span
                className={`text-[10px] font-mono tracking-wider transition-all opacity-0 group-hover:opacity-100 ${
                  isActive ? "text-cyan-300 opacity-100 font-bold" : "text-white/40"
                }`}
              >
                {c.number} {c.shortTitle}
              </span>
              <div
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  isActive
                    ? "bg-cyan-400 scale-150 shadow-[0_0_10px_#22d3ee]"
                    : "bg-white/20 group-hover:bg-white/60"
                }`}
              />
            </button>
          );
        })}
      </div>
    </>
  );
}
