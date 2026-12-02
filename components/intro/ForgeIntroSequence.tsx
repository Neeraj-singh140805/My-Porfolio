"use client";

import React, { useState, useEffect } from "react";
import { ArrowRight, FastForward } from "lucide-react";

interface ForgeIntroSequenceProps {
  onIntroComplete: () => void;
  onProgressUpdate: (progress: number) => void;
  isIntroActive: boolean;
}

export function ForgeIntroSequence({
  onIntroComplete,
  onProgressUpdate,
  isIntroActive,
}: ForgeIntroSequenceProps) {
  const [scene, setScene] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [subText, setSubText] = useState("SYSTEM INITIALIZATION // 001");

  useEffect(() => {
    if (!isIntroActive) {
      setScene(5);
      onProgressUpdate(1);
      return;
    }

    // Check prefers-reduced-motion
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      handleSkip();
      return;
    }

    const startTime = Date.now();
    const duration = 7500; // Total 7.5s cinematic sequence

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(1, elapsed / duration);
      onProgressUpdate(progress);

      if (elapsed < 1500) {
        setScene(1);
        setSubText("SYSTEM INITIALIZATION // FORGE ENVIRONMENT / 001");
      } else if (elapsed < 3800) {
        setScene(2);
        setSubText("PORTAL SYNCHRONIZATION // ROTOR ARRAY ACTIVE");
      } else if (elapsed < 5400) {
        setScene(3);
        setSubText("CAMERA VECTOR TRAVERSAL // CROSSING APERTURE");
      } else if (elapsed < 7200) {
        setScene(4);
        setSubText("IDENTITY MATRIX DECODED // READY");
      } else {
        setScene(5);
        clearInterval(interval);
        try {
          sessionStorage.setItem("forge_intro_seen", "true");
        } catch {}
        onIntroComplete();
      }
    }, 40);

    return () => clearInterval(interval);
  }, [isIntroActive]);

  const handleSkip = () => {
    try {
      sessionStorage.setItem("forge_intro_seen", "true");
    } catch {}
    onProgressUpdate(1);
    setScene(5);
    onIntroComplete();
  };

  if (scene === 5) return null;

  return (
    <div className="fixed inset-0 z-50 pointer-events-auto flex flex-col justify-between p-6 sm:p-12 bg-black/40 backdrop-blur-[2px] transition-opacity duration-700">
      {/* Top Header Information */}
      <div className="flex items-center justify-between text-xs font-mono text-[#8995A5]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#287BFF] animate-ping" />
          <span className="text-[#C7D0DA] tracking-widest uppercase">
            THE FORGE // EXPERIMENTAL INTERACTION
          </span>
        </div>

        {/* Skip Intro Button */}
        <button
          onClick={handleSkip}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-white font-mono text-[11px] transition-all hover:border-[#70DFFF]/40"
        >
          <span>Skip Intro</span>
          <FastForward className="w-3.5 h-3.5 text-[#70DFFF]" />
        </button>
      </div>

      {/* Center Cinematic Scene Typography */}
      <div className="max-w-2xl mx-auto text-center space-y-4">
        {scene === 1 && (
          <div className="space-y-2 animate-fadeIn">
            <div className="text-[11px] font-mono tracking-widest text-[#287BFF] uppercase">
              01 // INITIALIZATION
            </div>
            <h2 className="text-2xl sm:text-4xl font-mono font-bold tracking-tight text-[#F4F7FB]">
              SYSTEM INITIALIZATION
            </h2>
            <p className="text-xs font-mono text-[#8995A5]">
              FORGE ENVIRONMENT / 001
            </p>
          </div>
        )}

        {scene === 2 && (
          <div className="space-y-2 animate-fadeIn">
            <div className="text-[11px] font-mono tracking-widest text-[#70DFFF] uppercase">
              02 // MECHANICAL PORTAL
            </div>
            <h2 className="text-2xl sm:text-4xl font-mono font-bold tracking-tight text-[#F4F7FB]">
              PORTAL APERTURE ACTIVATING
            </h2>
            <p className="text-xs font-mono text-[#8995A5]">
              Multi-Ring Rotor Assembly Spinning • Volumetric Field Stable
            </p>
          </div>
        )}

        {scene === 3 && (
          <div className="space-y-2 animate-fadeIn">
            <div className="text-[11px] font-mono tracking-widest text-[#287BFF] uppercase">
              03 // CAMERA ENTRY
            </div>
            <h2 className="text-2xl sm:text-4xl font-mono font-bold tracking-tight text-[#F4F7FB]">
              ENTERING THE MACHINE
            </h2>
            <p className="text-xs font-mono text-[#8995A5]">
              Crossing Spatial Threshold • Initializing Central Chamber
            </p>
          </div>
        )}

        {scene === 4 && (
          <div className="space-y-3 animate-fadeIn">
            <div className="text-[11px] font-mono tracking-widest text-[#70DFFF] uppercase">
              04 // IDENTITY REVEAL
            </div>
            <h2 className="text-3xl sm:text-5xl font-sans font-black tracking-tighter text-[#F4F7FB] uppercase">
              NEERAJ SINGH
            </h2>
            <p className="text-xs sm:text-sm font-mono text-[#287BFF]">
              SOFTWARE DEVELOPER &amp; AI ENGINEER
            </p>
          </div>
        )}
      </div>

      {/* Bottom Technical Status Bar */}
      <div className="flex items-center justify-between text-[10px] font-mono text-[#8995A5] border-t border-white/10 pt-4">
        <div>{subText}</div>
        <div className="flex items-center gap-1">
          <span>SEQUENCE: SCENE 0{scene} / 05</span>
        </div>
      </div>
    </div>
  );
}
