"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Github, Linkedin, Terminal, Sparkles } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { soundFx } from "@/lib/sounds";

export function Footer() {
  const scrollToTop = () => {
    soundFx.playClick();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 px-4 sm:px-6 border-t border-white/10 bg-[#040508] relative z-10 font-mono text-xs text-white/50">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Left: Identity & Stack */}
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <div className="font-bold text-white tracking-wide">Neeraj Singh</div>
          <span className="hidden sm:inline text-white/20">•</span>
          <div>Built with Next.js 14, React Three Fiber & Vercel AI SDK</div>
        </div>

        {/* Center: Social links */}
        <div className="flex items-center gap-4">
          <a
            href={PERSONAL_INFO.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-300 transition-colors"
          >
            GitHub
          </a>
          <a
            href={PERSONAL_INFO.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-300 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={PERSONAL_INFO.socials.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-300 transition-colors"
          >
            LeetCode
          </a>
        </div>

        {/* Right: Scroll to top & Last updated timestamp */}
        <div className="flex items-center gap-4">
          <span className="text-[11px] text-white/40">
            Deployed: Nov 2026
          </span>
          <button
            onClick={scrollToTop}
            className="p-2 rounded-lg border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] hover:text-white transition-colors"
            title="Scroll to top"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
