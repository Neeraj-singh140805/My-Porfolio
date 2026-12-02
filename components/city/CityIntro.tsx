"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useCity } from "@/lib/cityContext";
import { soundFx } from "@/lib/sounds";
import { Compass, Zap, Volume2, VolumeX, Shield, ArrowRight } from "lucide-react";

export function CityIntro() {
  const {
    cityEntered,
    enterCity,
    openRecruiterExpress,
    soundEnabled,
    toggleSound,
    prefersReducedMotion,
  } = useCity();

  const [step, setStep] = useState(0);

  useEffect(() => {
    if (cityEntered) return;
    const t1 = setTimeout(() => setStep(1), 400);
    const t2 = setTimeout(() => setStep(2), 1200);
    const t3 = setTimeout(() => setStep(3), 2000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [cityEntered]);

  if (cityEntered) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#020409] text-white px-6">
      {/* Distant Light Glow Point */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_80px_35px_rgba(6,182,212,0.6)] animate-pulse" />

      {/* Atmospheric Radial Fog */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_10%,_#020409_80%)] pointer-events-none" />

      {/* Subtle City Grid Floor Horizon */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-cyan-950/20 to-transparent pointer-events-none" />

      {/* Top Utility Controls */}
      <div className="absolute top-6 right-6 flex items-center gap-3 z-20">
        {/* Sound Toggle */}
        <button
          onClick={toggleSound}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] text-xs font-mono text-white/70 transition-all"
          title="Toggle Audio Synthesis"
        >
          {soundEnabled ? (
            <>
              <Volume2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>Audio: On</span>
            </>
          ) : (
            <>
              <VolumeX className="w-3.5 h-3.5 text-white/40" />
              <span>Audio: Off</span>
            </>
          )}
        </button>

        {/* Skip Intro */}
        <button
          onClick={enterCity}
          className="px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] text-xs font-mono text-white/60 hover:text-white transition-all"
        >
          Skip Intro →
        </button>
      </div>

      {/* Main Content Reveal */}
      <div className="relative z-10 max-w-2xl w-full text-center space-y-8 animate-in fade-in duration-700">
        {/* Header Badge */}
        <div
          className={`transition-all duration-700 ${
            step >= 1 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono border border-emerald-500/30 bg-emerald-950/30 text-emerald-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>OPEN TO INTERNSHIP OPPORTUNITIES</span>
          </div>
        </div>

        {/* Identity & Subtitle */}
        <div
          className={`space-y-4 transition-all duration-700 delay-100 ${
            step >= 2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight font-display text-white">
            Neeraj Singh
          </h1>

          <div className="text-sm sm:text-base font-mono tracking-wider text-cyan-400 font-semibold uppercase">
            Software Developer | AI Engineer
          </div>

          <p className="text-base sm:text-lg text-white/80 max-w-lg mx-auto font-sans leading-relaxed">
            Building intelligent systems, engineering meaningful solutions, and exploring the future of technology.
          </p>

          <p className="text-xs text-white/50 max-w-md mx-auto font-mono">
            Newton School of Technology (2024–2028) • 159+ LeetCode DSA • Big Data & Full-Stack Systems
          </p>
        </div>

        {/* Primary and Secondary Action Buttons */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 transition-all duration-700 delay-200 ${
            step >= 3 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {/* Primary CTA */}
          <button
            onClick={enterCity}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-sm sm:text-base text-black bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-400 hover:from-cyan-300 hover:to-blue-300 shadow-[0_0_35px_rgba(6,182,212,0.5)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2.5 group"
          >
            <Compass className="w-5 h-5 text-black group-hover:rotate-45 transition-transform" />
            <span>ENTER THE CITY</span>
          </button>

          {/* Let's Connect CTA */}
          <Link
            href="/contact"
            onClick={enterCity}
            className="w-full sm:w-auto px-6 py-4 rounded-2xl font-mono text-xs sm:text-sm text-white/80 border border-white/20 bg-white/[0.04] hover:bg-white/[0.08] hover:border-cyan-400/50 transition-all flex items-center justify-center gap-2"
          >
            <span>LET'S CONNECT</span>
          </Link>

          {/* Secondary CTA: Quick Recruiter View */}
          <button
            onClick={openRecruiterExpress}
            className="w-full sm:w-auto px-6 py-4 rounded-2xl font-mono text-xs sm:text-sm text-cyan-300 border border-cyan-500/30 bg-cyan-950/20 hover:bg-cyan-900/30 hover:border-cyan-400/60 transition-all flex items-center justify-center gap-2 group"
          >
            <Zap className="w-4 h-4 text-cyan-400" />
            <span>QUICK RECRUITER VIEW (30s)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
