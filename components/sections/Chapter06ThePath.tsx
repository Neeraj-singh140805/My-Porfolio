"use client";

import React, { useState, useEffect, useRef } from "react";
import { GraduationCap, Trophy, Award, Milestone, Calendar, ArrowDown, ChevronRight, CheckCircle2 } from "lucide-react";
import { JOURNEY_DATA, JourneyMilestone } from "@/data/portfolioData";
import { soundFx } from "@/lib/sounds";
import { useChapter } from "@/lib/chapterContext";

export function Chapter06ThePath() {
  const { goToChapter } = useChapter();
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollLineHeight, setScrollLineHeight] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Calculate progress of this section through the viewport
      const start = rect.top - windowHeight * 0.7;
      const total = rect.height;
      const progress = Math.min(Math.max(-start / total, 0), 1);
      setScrollLineHeight(progress * 100);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getCategoryIcon = (category: JourneyMilestone["category"]) => {
    switch (category) {
      case "education":
        return <GraduationCap className="w-4 h-4 text-cyan-400" />;
      case "hackathon":
        return <Trophy className="w-4 h-4 text-amber-400" />;
      case "certificate":
        return <Award className="w-4 h-4 text-violet-400" />;
      case "milestone":
        return <Milestone className="w-4 h-4 text-emerald-400" />;
    }
  };

  return (
    <section
      id="chapter-06"
      className="relative min-h-screen py-28 px-4 sm:px-8 z-10 flex flex-col justify-center"
    >
      <div className="max-w-5xl mx-auto w-full space-y-16">
        {/* Section Header */}
        <div className="space-y-3 border-b border-white/10 pb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono border border-cyan-500/30 bg-cyan-950/20 text-cyan-300">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span>CHAPTER 06 // THE PATH</span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white font-display">
            The Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">Path</span>
          </h2>
          <p className="text-sm text-white/50 max-w-xl font-mono">
            Chronological evolution: academic rigor, competitive hackathons, and production milestones.
          </p>
        </div>

        {/* Scroll-Driven Dynamic Timeline */}
        <div ref={containerRef} className="relative ml-4 sm:ml-36 space-y-12 py-4">
          {/* Base Background Guide Line */}
          <div className="absolute top-0 bottom-0 left-[7px] sm:left-[7px] w-[2px] bg-white/10" />

          {/* Active Glowing Scroll Line that draws itself */}
          <div
            className="absolute top-0 left-[7px] sm:left-[7px] w-[2px] bg-gradient-to-b from-cyan-400 via-blue-500 to-violet-500 shadow-[0_0_12px_#22d3ee] transition-all duration-150 ease-out"
            style={{ height: `${scrollLineHeight}%` }}
          />

          {JOURNEY_DATA.map((item, idx) => (
            <div key={idx} className="relative pl-8 sm:pl-12 group">
              {/* Dynamic Synaptic Node Indicator */}
              <div
                className={`absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                  item.active
                    ? "bg-cyan-400 border-white shadow-[0_0_15px_#22d3ee] scale-125"
                    : "bg-[#090B14] border-cyan-400/60 group-hover:bg-cyan-400 group-hover:scale-125"
                }`}
              />

              {/* Desktop Year Label */}
              <div className="hidden sm:block absolute -left-40 top-1 text-right w-32 text-xs font-mono text-cyan-300 font-bold">
                {item.year}
              </div>

              {/* Milestone Card */}
              <div className="rounded-2xl border border-white/10 bg-[#090B14]/85 backdrop-blur-xl p-6 sm:p-7 space-y-4 group-hover:border-cyan-500/40 group-hover:bg-[#0c0f1c] transition-all shadow-xl">
                {/* Mobile Year Badge */}
                <div className="sm:hidden text-xs font-mono text-cyan-300 font-bold">
                  {item.year}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-white/5 border border-white/10">
                      {getCategoryIcon(item.category)}
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-white/50 font-mono">
                        {item.organization}
                      </p>
                    </div>
                  </div>

                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full uppercase tracking-wider bg-white/5 border border-white/10 text-white/60">
                    {item.category}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
                  {item.description}
                </p>

                {/* Technical Achievements Highlight */}
                <div className="space-y-1.5 pt-1">
                  {item.achievements.map((ach, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-white/80 font-sans">
                      <span className="text-cyan-400 font-mono mt-0.5">›</span>
                      <span>{ach}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Down Indicator to Chapter 07 */}
        <div className="flex justify-center pt-4">
          <button
            onClick={() => {
              soundFx.playClick();
              goToChapter("chapter-07");
            }}
            className="flex flex-col items-center gap-1 text-white/30 hover:text-white/70 transition-colors group cursor-pointer"
            aria-label="Scroll to Chapter 07"
          >
            <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase group-hover:text-cyan-300">
              07 Proof
            </span>
            <ArrowDown className="w-4 h-4 text-cyan-400 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
}
