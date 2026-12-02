"use client";

import React, { useState, useEffect } from "react";
import { Terminal, ArrowRight, Volume2, VolumeX } from "lucide-react";
import { soundFx } from "@/lib/sounds";

interface BootSequenceProps {
  onComplete: () => void;
}

const BOOT_LOGS = [
  "bios: initializing neural-runtime v2.4 ... ok",
  "loading tensor weights & latent representations ... ok",
  "connecting synapse network [65 nodes, 260 connections] ... ok",
  "mounting knowledge graph (Zomato 45K, Exoplanet 5K, Harmonix, Wellora) ... ok",
  "verifying credentials (IIT Roorkee Cognizance, NST AI Hackathon, Deloitte AU) ... ok",
  "compiling Neeraj.AI interactive interface ... ok",
  "system ready. Hello, I'm Neeraj Singh.",
];

export function BootSequence({ onComplete }: BootSequenceProps) {
  const [logIndex, setLogIndex] = useState(0);
  const [progress, setProgress] = useState(5);
  const [soundActive, setSoundActive] = useState(false);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    // Check if user previously completed boot in this session
    const hasBooted = sessionStorage.getItem("neeraj-booted");
    if (hasBooted) {
      onComplete();
      return;
    }

    setSoundActive(soundFx.isEnabled());

    const interval = setInterval(() => {
      setLogIndex((prev) => {
        if (prev < BOOT_LOGS.length - 1) {
          soundFx.playClick();
          return prev + 1;
        } else {
          clearInterval(interval);
          finishBoot();
          return prev;
        }
      });

      setProgress((prev) => Math.min(prev + 16, 100));
    }, 280);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.code === "Space") {
        e.preventDefault();
        finishBoot();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      clearInterval(interval);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const finishBoot = () => {
    sessionStorage.setItem("neeraj-booted", "true");
    soundFx.playBoot();
    setIsFading(true);
    setTimeout(() => {
      onComplete();
    }, 500);
  };

  const toggleSound = () => {
    const s = soundFx.toggle();
    setSoundActive(s);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#05060A] font-mono transition-opacity duration-500 ${
        isFading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Background Matrix Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[350px] bg-cyan-500/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="relative w-full max-w-xl rounded-2xl border border-white/10 bg-[#090B14]/90 backdrop-blur-2xl p-6 shadow-2xl overflow-hidden">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 text-xs text-white/50">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <span className="text-white/70 ml-2">boot_sequence.sh</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleSound}
              className="flex items-center gap-1 text-[11px] text-white/40 hover:text-white transition-colors"
              title="Toggle audio feedback"
            >
              {soundActive ? <Volume2 className="w-3.5 h-3.5 text-cyan-400" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span>{soundActive ? "Audio ON" : "Muted"}</span>
            </button>
            <span className="text-cyan-400 animate-pulse">● LIVE</span>
          </div>
        </div>

        {/* Console Log Stream */}
        <div className="py-6 space-y-2 text-xs min-h-[190px]">
          {BOOT_LOGS.slice(0, logIndex + 1).map((log, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-2 ${
                idx === logIndex ? "text-cyan-300 font-semibold" : "text-white/60"
              }`}
            >
              <span className="text-white/30 select-none">{`0${idx + 1}`}</span>
              <span className="text-cyan-500 select-none">›</span>
              <span>{log}</span>
            </div>
          ))}
        </div>

        {/* Progress Bar & Skip */}
        <div className="pt-4 border-t border-white/10 space-y-3">
          <div className="flex items-center justify-between text-[11px] text-white/40">
            <span>Model Weights Syncing...</span>
            <span className="text-cyan-400">{progress}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 transition-all duration-300 shadow-[0_0_12px_#22d3ee]"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-[10px] text-white/30">Press Space or Esc to skip</span>
            <button
              onClick={finishBoot}
              className="flex items-center gap-1 text-xs text-white/70 hover:text-cyan-300 transition-colors py-1 px-3 rounded-lg hover:bg-white/5"
            >
              <span>Skip Boot</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
