"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, Sparkles, FileText, ChevronRight, Terminal } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { soundFx } from "@/lib/sounds";

interface HeroProps {
  onOpenAiChat: () => void;
  onOpenTerminal: () => void;
}

export function Hero({ onOpenAiChat, onOpenTerminal }: HeroProps) {
  const [headlineIndex, setHeadlineIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % PERSONAL_INFO.rotatingHeadlines.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const triggerNeuralFire = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("neural-fire"));
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 z-10"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Headlines & Actions */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left">
          {/* Live Status Pill */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-950/20 backdrop-blur-md shadow-[0_0_15px_rgba(6,182,212,0.15)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <span className="text-xs font-mono text-cyan-200">
              {PERSONAL_INFO.status}
            </span>
          </div>

          {/* Main Headline */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              I build intelligent systems that{" "}
              <span className="inline-block relative">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 transition-all duration-500">
                  {PERSONAL_INFO.rotatingHeadlines[headlineIndex]}
                </span>
                <span className="absolute bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 to-violet-400 shadow-[0_0_8px_#22d3ee]" />
              </span>
            </h1>

            <p className="text-base sm:text-lg text-white/70 max-w-2xl leading-relaxed pt-2 font-normal">
              <strong className="text-white font-semibold">Neeraj Singh</strong> — AI Engineer & CS undergraduate at{" "}
              <span className="text-cyan-300">Newton School of Technology</span> (2024–2028). Specializing in machine learning models, data science analytics, and production full-stack architectures.
            </p>
          </div>

          {/* Quick Stat Highlights */}
          <div className="grid grid-cols-3 gap-3 w-full max-w-lg py-2">
            <div className="p-3 rounded-xl border border-white/10 bg-white/[0.02] backdrop-blur-sm">
              <div className="text-xl sm:text-2xl font-bold font-mono text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-400">
                159+
              </div>
              <div className="text-[11px] text-white/50 font-mono">DSA Solved</div>
            </div>
            <div className="p-3 rounded-xl border border-white/10 bg-white/[0.02] backdrop-blur-sm">
              <div className="text-xl sm:text-2xl font-bold font-mono text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">
                17+
              </div>
              <div className="text-[11px] text-white/50 font-mono">Projects Built</div>
            </div>
            <div className="p-3 rounded-xl border border-white/10 bg-white/[0.02] backdrop-blur-sm">
              <div className="text-xl sm:text-2xl font-bold font-mono text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-amber-300">
                483+
              </div>
              <div className="text-[11px] text-white/50 font-mono">Hours Modeling</div>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {/* View Projects */}
            <Link
              href="#projects"
              onClick={() => {
                soundFx.playClick();
                triggerNeuralFire();
              }}
              className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:from-cyan-400 hover:to-violet-500 transition-all duration-300 shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              <span>Explore Projects</span>
              <ChevronRight className="w-4 h-4" />
            </Link>

            {/* Talk to AI */}
            <button
              onClick={() => {
                soundFx.playPulse();
                onOpenAiChat();
              }}
              className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-cyan-200 border border-cyan-400/40 bg-cyan-950/30 hover:bg-cyan-900/40 transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.2)] hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>Talk to Neeraj.AI</span>
            </button>

            {/* Resume Button */}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundFx.playClick()}
              className="px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium text-white/80 border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] hover:text-white transition-all flex items-center gap-2"
            >
              <FileText className="w-4 h-4 text-emerald-400" />
              <span>Resume (PDF)</span>
            </a>
          </div>
        </div>

        {/* Right Column: Photo Frame with Gradient Ring & Floating Chips */}
        <div className="lg:col-span-5 flex justify-center items-center relative">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">
            {/* Outer Pulsing Glow */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500/20 via-blue-600/20 to-violet-600/20 blur-2xl animate-pulse" />

            {/* Animated Rotating Gradient Border */}
            <div className="absolute inset-0 rounded-full p-[2.5px] bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 animate-spin-slow">
              <div className="w-full h-full rounded-full bg-[#05060A]" />
            </div>

            {/* Inner Avatar Photo Frame */}
            <div className="relative w-[92%] h-[92%] rounded-full overflow-hidden border-2 border-white/10 shadow-2xl bg-[#080B14]">
              <Image
                src="/avatar.jpg"
                alt="Neeraj Singh - AI Engineer"
                fill
                priority
                className="object-cover object-top hover:scale-105 transition-transform duration-500"
              />
              {/* Subtle glass reflection overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#05060A]/60 via-transparent to-white/10 pointer-events-none" />
            </div>

            {/* Floating Chip 1: Machine Learning */}
            <div className="absolute -top-2 -left-4 px-3 py-1.5 rounded-full border border-cyan-400/30 bg-[#090B14]/90 backdrop-blur-md shadow-lg flex items-center gap-2 animate-float-slow">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_6px_#22d3ee]" />
              <span className="text-xs font-mono font-medium text-white">Machine Learning</span>
            </div>

            {/* Floating Chip 2: LLMs & RAG */}
            <div className="absolute top-1/4 -right-6 px-3 py-1.5 rounded-full border border-violet-400/30 bg-[#090B14]/90 backdrop-blur-md shadow-lg flex items-center gap-2 animate-float-slow [animation-delay:1.5s]">
              <span className="w-2 h-2 rounded-full bg-violet-400 shadow-[0_0_6px_#a855f7]" />
              <span className="text-xs font-mono font-medium text-white">LLMs & RAG</span>
            </div>

            {/* Floating Chip 3: Data Analytics */}
            <div className="absolute -bottom-3 -right-2 px-3 py-1.5 rounded-full border border-blue-400/30 bg-[#090B14]/90 backdrop-blur-md shadow-lg flex items-center gap-2 animate-float-slow [animation-delay:3s]">
              <span className="w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_6px_#60a5fa]" />
              <span className="text-xs font-mono font-medium text-white">Data Analytics</span>
            </div>

            {/* Floating Chip 4: Full-Stack */}
            <div className="absolute bottom-6 -left-6 px-3 py-1.5 rounded-full border border-emerald-400/30 bg-[#090B14]/90 backdrop-blur-md shadow-lg flex items-center gap-2 animate-float-slow [animation-delay:2.2s]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
              <span className="text-xs font-mono font-medium text-white">Full-Stack Systems</span>
            </div>
          </div>
        </div>
      </div>

      {/* Down Scroll Prompt */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center text-white/30 hover:text-white/70 transition-colors cursor-pointer">
        <Link href="#about" onClick={() => soundFx.playClick()}>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </Link>
      </div>
    </section>
  );
}
