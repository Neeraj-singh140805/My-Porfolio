"use client";

import React, { useState, useEffect } from "react";
import { ArrowDown, Sparkles, X, ChevronRight } from "lucide-react";
import { useChapter } from "@/lib/chapterContext";
import { soundFx } from "@/lib/sounds";

interface Chapter00Props {
  onAwaken?: () => void;
}

export function Chapter00Initialization({ onAwaken }: Chapter00Props) {
  const { introComplete, setIntroComplete, goToChapter } = useChapter();
  const [isAwakening, setIsAwakening] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    // If already complete, don't show
    if (introComplete) return;

    const timer = setTimeout(() => {
      setHasStarted(true);
    }, 150);

    const handleUserAction = (e?: Event) => {
      awaken();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "Enter" || e.key === "Escape") {
        e.preventDefault();
        awaken();
      }
    };

    window.addEventListener("wheel", handleUserAction, { passive: true, once: true });
    window.addEventListener("touchmove", handleUserAction, { passive: true, once: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("wheel", handleUserAction);
      window.removeEventListener("touchmove", handleUserAction);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [introComplete]);

  const awaken = () => {
    if (isAwakening || introComplete) return;

    soundFx.playBoot();
    setIsAwakening(true);

    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("neural-fire"));
    }

    setTimeout(() => {
      setIntroComplete(true);
      if (onAwaken) onAwaken();
      goToChapter("chapter-01");
    }, 600);
  };

  if (introComplete) return null;

  return (
    <div
      onClick={awaken}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-between p-6 sm:p-12 bg-[#05060A] text-white cursor-pointer select-none transition-opacity duration-700 ${
        isAwakening ? "opacity-0 pointer-events-none scale-105" : "opacity-100"
      }`}
    >
      {/* Top Bar: Chapter Tag & Skip Button */}
      <div className="w-full max-w-6xl mx-auto flex items-center justify-between z-20">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-[11px] font-mono tracking-widest text-white/50 uppercase">
            Chapter 00 // Initialization
          </span>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            soundFx.playClick();
            awaken();
          }}
          className="px-3 py-1.5 rounded-full text-xs font-mono text-white/60 hover:text-white border border-white/10 hover:border-cyan-400/40 bg-white/[0.02] hover:bg-white/[0.08] transition-all flex items-center gap-1.5"
        >
          <span>Skip Intro [Esc]</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Center: The Single Glowing Particle & Core Statement */}
      <div className="flex flex-col items-center justify-center text-center space-y-8 max-w-2xl px-4 z-20 my-auto">
        {/* The Single Primordial Neuron Particle */}
        <div className="relative flex items-center justify-center">
          {/* Outer Pulsing Halo */}
          <div className="absolute w-24 h-24 rounded-full bg-cyan-500/20 blur-xl animate-pulse" />
          <div className="absolute w-12 h-12 rounded-full bg-violet-500/30 blur-md animate-ping [animation-duration:3s]" />

          {/* Central Point */}
          <div className="relative w-4 h-4 rounded-full bg-white shadow-[0_0_20px_#22d3ee] animate-pulse" />
        </div>

        {/* Cinematic Headline */}
        <div className="space-y-3">
          <p className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight font-display">
            &ldquo;Every intelligent system starts with a question.&rdquo;
          </p>
          <p className="text-xs sm:text-sm font-mono text-cyan-300/80 tracking-wide">
            Neeraj Singh — AI Engineer & System Architect
          </p>
        </div>
      </div>

      {/* Bottom: Prompt to Awaken */}
      <div className="w-full flex flex-col items-center gap-2 text-xs font-mono text-white/40 z-20">
        <div className="flex items-center gap-2 animate-bounce">
          <ArrowDown className="w-4 h-4 text-cyan-400" />
          <span>Click anywhere or scroll to awaken the network</span>
        </div>
        <div className="text-[10px] text-white/20">
          Newton School of Technology • Rishihood University (2024–2028)
        </div>
      </div>
    </div>
  );
}
