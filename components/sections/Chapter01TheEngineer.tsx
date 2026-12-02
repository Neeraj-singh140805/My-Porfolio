"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, Github, Linkedin, FileText, ChevronRight, Sparkles, Terminal, Compass, ExternalLink, Zap } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { soundFx } from "@/lib/sounds";
import { useChapter } from "@/lib/chapterContext";

interface Chapter01Props {
  onOpenAiChat: () => void;
  onOpenTerminal: () => void;
  onStartRecruiterTour?: () => void;
}

export function Chapter01TheEngineer({ onOpenAiChat, onOpenTerminal, onStartRecruiterTour }: Chapter01Props) {
  const { goToChapter } = useChapter();

  const handleFireSynapse = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("neural-fire"));
    }
  };

  return (
    <section
      id="chapter-01"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-20 px-4 sm:px-8 z-10"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Typographic Composition & Bio (7 cols) */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left">
          {/* Chapter & Status Pill */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono border border-cyan-500/30 bg-cyan-950/20 text-cyan-300">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
              <span>CHAPTER 01 // THE ENGINEER</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono border border-emerald-500/30 bg-emerald-950/20 text-emerald-300 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>OPEN TO INTERNSHIP OPPORTUNITIES</span>
            </div>
          </div>

          {/* Main Cinematic Headline */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08] font-display">
              Neeraj Singh
            </h1>

            <div className="text-lg sm:text-xl font-mono text-cyan-400 font-semibold">
              Software Developer | AI Engineer
            </div>

            <p className="text-base sm:text-lg text-white/80 max-w-xl leading-relaxed font-sans">
              Building intelligent systems, engineering meaningful solutions, and exploring the future of technology.
            </p>

            <p className="text-xs sm:text-sm text-white/60 max-w-lg leading-relaxed font-mono">
              B.Tech in Computer Science & Artificial Intelligence at Newton School of Technology, Rishihood University (2024–2028).
            </p>
          </div>

          {/* Key Quantitative Metrics Pills */}
          <div className="grid grid-cols-3 gap-3 w-full max-w-lg py-1">
            <div className="p-3 rounded-xl border border-white/10 bg-white/[0.02] backdrop-blur-md">
              <div className="text-xl sm:text-2xl font-bold font-mono text-cyan-300">
                159+
              </div>
              <div className="text-[11px] text-white/50 font-mono">DSA Solved</div>
            </div>

            <div className="p-3 rounded-xl border border-white/10 bg-white/[0.02] backdrop-blur-md">
              <div className="text-xl sm:text-2xl font-bold font-mono text-blue-300">
                17+
              </div>
              <div className="text-[11px] text-white/50 font-mono">Projects Shipped</div>
            </div>

            <div className="p-3 rounded-xl border border-white/10 bg-white/[0.02] backdrop-blur-md">
              <div className="text-xl sm:text-2xl font-bold font-mono text-violet-300">
                483+
              </div>
              <div className="text-[11px] text-white/50 font-mono">Modeling Hours</div>
            </div>
          </div>

          {/* Actions & CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {/* Explore My Work Button */}
            <Link
              href="/projects"
              onClick={() => soundFx.playClick()}
              className="px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:from-cyan-400 hover:to-violet-500 transition-all duration-300 shadow-[0_0_20px_rgba(6,182,212,0.35)] hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              <span>Explore My Work</span>
              <ChevronRight className="w-4 h-4" />
            </Link>

            {/* Let's Connect Button */}
            <Link
              href="/contact"
              onClick={() => soundFx.playClick()}
              className="px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-cyan-200 border border-cyan-400/40 bg-cyan-950/30 hover:bg-cyan-900/40 transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.2)] hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              <span>Let's Connect</span>
            </Link>

            {/* Talk to AI Button */}
            <button
              onClick={() => {
                soundFx.playPulse();
                onOpenAiChat();
              }}
              className="px-4 py-3 rounded-full text-xs sm:text-sm font-mono text-white/70 border border-white/10 hover:border-cyan-400/40 hover:text-white transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>Ask AI</span>
            </button>

            {/* 30-Second Recruiter Tour */}
            {onStartRecruiterTour && (
              <button
                onClick={() => {
                  soundFx.playPulse();
                  onStartRecruiterTour();
                }}
                className="px-4 py-2.5 rounded-full text-xs sm:text-sm font-mono border border-amber-400/40 bg-amber-950/20 hover:bg-amber-900/30 text-amber-300 transition-all shadow-[0_0_15px_rgba(245,158,11,0.2)] hover:scale-105 active:scale-95 flex items-center gap-1.5"
                title="Give me the 30-second version"
              >
                <Zap className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                <span>30-Second Tour</span>
              </button>
            )}

            {/* Resume Button */}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundFx.playClick()}
              className="px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium text-white/80 border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] hover:text-white transition-all flex items-center gap-1.5"
            >
              <FileText className="w-4 h-4 text-emerald-400" />
              <span>Resume</span>
            </a>
          </div>

          {/* Social Profiles Row */}
          <div className="flex items-center gap-4 pt-1 text-xs font-mono text-white/50">
            <span className="text-white/30 uppercase tracking-wider text-[10px]">Profiles:</span>
            <a
              href={PERSONAL_INFO.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-300 transition-colors flex items-center gap-1"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={PERSONAL_INFO.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-300 transition-colors flex items-center gap-1"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href={PERSONAL_INFO.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-300 transition-colors flex items-center gap-1"
            >
              <Terminal className="w-3.5 h-3.5 text-amber-400" />
              <span>LeetCode</span>
            </a>
          </div>
        </div>

        {/* Right Column: Genuine Portrait in Cinematic Frame (5 cols) */}
        <div className="lg:col-span-5 flex justify-center items-center relative">
          <div className="relative w-72 h-72 sm:w-84 sm:h-84 flex items-center justify-center">
            {/* Cinematic Radial Halo */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500/20 via-blue-600/20 to-violet-600/20 blur-3xl animate-pulse" />

            {/* Animated Fine Outer Orbit */}
            <div className="absolute -inset-4 rounded-full border border-cyan-500/20 border-dashed animate-spin-slow pointer-events-none" />

            {/* Rotating Gradient Frame */}
            <div className="absolute inset-0 rounded-full p-[2px] bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500">
              <div className="w-full h-full rounded-full bg-[#05060A]" />
            </div>

            {/* Portrait Image Frame */}
            <div className="relative w-[92%] h-[92%] rounded-full overflow-hidden border-2 border-white/10 shadow-2xl bg-[#080B14]">
              <Image
                src="/avatar.jpg"
                alt="Neeraj Singh — AI Engineer"
                fill
                priority
                className="object-cover object-top hover:scale-105 transition-transform duration-700"
              />
              {/* Subtle glass reflection overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#05060A]/70 via-transparent to-white/5 pointer-events-none" />
            </div>

            {/* Floating Chip 1: Machine Learning */}
            <div className="absolute -top-3 left-0 px-3 py-1.5 rounded-full border border-cyan-400/30 bg-[#090B14]/90 backdrop-blur-md shadow-lg flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_6px_#22d3ee]" />
              <span className="text-xs font-mono font-medium text-white">Machine Learning</span>
            </div>

            {/* Floating Chip 2: LLMs & RAG */}
            <div className="absolute top-1/3 -right-6 px-3 py-1.5 rounded-full border border-violet-400/30 bg-[#090B14]/90 backdrop-blur-md shadow-lg flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-violet-400 shadow-[0_0_6px_#a855f7]" />
              <span className="text-xs font-mono font-medium text-white">LLMs & RAG</span>
            </div>

            {/* Floating Chip 3: Data Analytics */}
            <div className="absolute -bottom-2 right-2 px-3 py-1.5 rounded-full border border-blue-400/30 bg-[#090B14]/90 backdrop-blur-md shadow-lg flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_6px_#60a5fa]" />
              <span className="text-xs font-mono font-medium text-white">Data Analytics</span>
            </div>
          </div>
        </div>
      </div>

      {/* Down Scroll Indicator to Chapter 02 */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/30 hover:text-white/70 transition-colors cursor-pointer">
        <button
          onClick={() => {
            soundFx.playClick();
            goToChapter("chapter-02");
          }}
          className="flex flex-col items-center gap-1 group"
          aria-label="Scroll to Chapter 02"
        >
          <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase group-hover:text-cyan-300">
            02 The Spark
          </span>
          <ArrowDown className="w-4 h-4 text-cyan-400 animate-bounce" />
        </button>
      </div>
    </section>
  );
}
