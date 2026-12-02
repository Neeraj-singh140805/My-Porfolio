"use client";

import React from "react";
import { GraduationCap, Trophy, Award, Milestone, Calendar, ArrowUpRight } from "lucide-react";
import { JOURNEY_DATA, JourneyMilestone } from "@/data/portfolioData";

export function JourneyTimeline() {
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
    <section id="journey" className="py-24 px-4 sm:px-6 relative z-10">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border border-white/10 bg-white/[0.03] text-white/70">
            <Milestone className="w-3.5 h-3.5 text-cyan-400" />
            <span>04 // CHRONOLOGY & MILESTONES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">Journey</span>
          </h2>
          <p className="text-sm text-white/60 max-w-xl mx-auto">
            Academic foundations, competitive hackathons, and production milestones that shaped my path.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l-2 border-white/10 ml-4 sm:ml-32 space-y-10 py-4">
          {JOURNEY_DATA.map((item, idx) => (
            <div key={idx} className="relative pl-6 sm:pl-10 group">
              {/* Timeline Synapse Node Indicator */}
              <div
                className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                  item.active
                    ? "bg-cyan-400 border-white shadow-[0_0_15px_#22d3ee] scale-125"
                    : "bg-[#090B14] border-cyan-400/60 group-hover:bg-cyan-400 group-hover:scale-125"
                }`}
              />

              {/* Year Label for Desktop */}
              <div className="hidden sm:block absolute -left-36 top-1 text-right w-28 text-xs font-mono text-cyan-300 font-bold">
                {item.year}
              </div>

              {/* Card Container */}
              <div className="rounded-2xl border border-white/10 bg-[#090B14]/80 backdrop-blur-xl p-6 space-y-3 group-hover:border-cyan-500/40 group-hover:bg-[#0c0f1c] transition-all shadow-xl">
                {/* Mobile Year Badge */}
                <div className="sm:hidden text-xs font-mono text-cyan-300 font-bold">
                  {item.year}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-white/5 border border-white/10">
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

                <p className="text-xs sm:text-sm text-white/70 leading-relaxed pt-1">
                  {item.description}
                </p>

                {/* Bullet Highlights */}
                <div className="pt-2 space-y-1.5 border-t border-white/5">
                  {item.achievements.map((ach, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-white/80">
                      <span className="text-cyan-400 font-mono mt-0.5">›</span>
                      <span>{ach}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
