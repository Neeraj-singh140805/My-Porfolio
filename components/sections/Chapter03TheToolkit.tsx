"use client";

import React, { useState } from "react";
import { Brain, Sparkles, Cpu, Layers, ExternalLink, ArrowRight, ArrowDown, ChevronRight, CheckCircle2 } from "lucide-react";
import { SKILLS_DATA, SkillItem, PROJECTS_DATA } from "@/data/portfolioData";
import { soundFx } from "@/lib/sounds";
import { useChapter } from "@/lib/chapterContext";

export function Chapter03TheToolkit() {
  const { goToChapter } = useChapter();
  const [activeCategory, setActiveCategory] = useState<"All" | "AI-ML" | "Data" | "Full-Stack" | "Core">("All");
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(SKILLS_DATA[0]);
  const [hoveredSkill, setHoveredSkill] = useState<SkillItem | null>(null);

  const categories: Array<"All" | "AI-ML" | "Data" | "Full-Stack" | "Core"> = [
    "All",
    "AI-ML",
    "Data",
    "Full-Stack",
    "Core",
  ];

  const filteredSkills = activeCategory === "All"
    ? SKILLS_DATA
    : SKILLS_DATA.filter((s) => s.category === activeCategory);

  const activeFocusSkill = hoveredSkill || selectedSkill;

  // Find linked projects for the active skill
  const linkedProjects = PROJECTS_DATA.filter((p) =>
    activeFocusSkill.relatedProjectIds.includes(p.id)
  );

  const handleNodeClick = (skill: SkillItem) => {
    soundFx.playClick();
    setSelectedSkill(skill);
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("neural-fire"));
    }
  };

  const handleNodeHover = (skill: SkillItem | null) => {
    setHoveredSkill(skill);
    if (skill && typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("neural-fire"));
    }
  };

  return (
    <section
      id="chapter-03"
      className="relative min-h-screen flex items-center justify-center py-28 px-4 sm:px-8 z-10"
    >
      <div className="max-w-6xl mx-auto w-full space-y-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-white/10 pb-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono border border-cyan-500/30 bg-cyan-950/20 text-cyan-300">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              <span>CHAPTER 03 // THE TOOLKIT</span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white font-display">
              The <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">Skill Constellation</span>
            </h2>
            <p className="text-sm text-white/50 max-w-xl font-mono">
              Interactive network of verified technologies and their production application.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/[0.03] border border-white/10 overflow-x-auto max-w-full">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  soundFx.playClick();
                  setActiveCategory(cat);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all whitespace-nowrap ${
                  activeCategory === cat
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 shadow-[0_0_12px_rgba(6,182,212,0.2)]"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {cat === "AI-ML" ? "AI & ML" : cat === "Data" ? "Data Intelligence" : cat === "Core" ? "Core CS" : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop Interactive Constellation View (hidden on small mobile screens) */}
        <div className="hidden md:grid md:grid-cols-12 gap-8 items-start">
          {/* Left: Constellation Network Map (8 cols) */}
          <div className="md:col-span-8 rounded-2xl border border-white/10 bg-[#090B14]/80 backdrop-blur-xl p-6 sm:p-8 relative min-h-[460px] flex flex-col justify-between shadow-2xl overflow-hidden">
            {/* SVG Connection Lines between related skills */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
              {filteredSkills.map((source) =>
                source.relatedSkillIds.map((targetId) => {
                  const target = filteredSkills.find((s) => s.id === targetId);
                  if (!target) return null;

                  const isHighlighted =
                    activeFocusSkill.id === source.id ||
                    activeFocusSkill.id === target.id;

                  return (
                    <line
                      key={`${source.id}-${target.id}`}
                      x1={`${source.coords[0]}%`}
                      y1={`${source.coords[1]}%`}
                      x2={`${target.coords[0]}%`}
                      y2={`${target.coords[1]}%`}
                      stroke={isHighlighted ? "#38bdf8" : "rgba(255, 255, 255, 0.08)"}
                      strokeWidth={isHighlighted ? "2" : "1"}
                      strokeDasharray={isHighlighted ? "none" : "3,3"}
                      className="transition-all duration-300"
                    />
                  );
                })
              )}
            </svg>

            {/* Constellation Nodes */}
            <div className="relative w-full h-[400px] z-10">
              {filteredSkills.map((skill) => {
                const isSelected = selectedSkill.id === skill.id;
                const isHovered = hoveredSkill?.id === skill.id;
                const isConnected =
                  activeFocusSkill.relatedSkillIds.includes(skill.id) ||
                  skill.relatedSkillIds.includes(activeFocusSkill.id);

                return (
                  <div
                    key={skill.id}
                    onClick={() => handleNodeClick(skill)}
                    onMouseEnter={() => handleNodeHover(skill)}
                    onMouseLeave={() => handleNodeHover(null)}
                    style={{
                      left: `${skill.coords[0]}%`,
                      top: `${skill.coords[1]}%`,
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                  >
                    {/* Node Core */}
                    <div
                      className={`relative flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all duration-300 backdrop-blur-md ${
                        isSelected || isHovered
                          ? "bg-cyan-500/25 border-cyan-400 text-white scale-110 shadow-[0_0_20px_rgba(6,182,212,0.4)] z-30"
                          : isConnected
                          ? "bg-violet-950/40 border-violet-400/50 text-cyan-200 z-20"
                          : "bg-[#090B14]/90 border-white/10 text-white/70 hover:border-white/40 z-10"
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full transition-all ${
                          isSelected || isHovered
                            ? "bg-cyan-400 shadow-[0_0_8px_#22d3ee] scale-125"
                            : isConnected
                            ? "bg-violet-400"
                            : "bg-white/40"
                        }`}
                      />
                      <span className="text-xs font-mono font-medium tracking-wide">
                        {skill.name}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Constellation Hint Footer */}
            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/40 z-10">
              <span>● Click or hover any node to inspect engineering application</span>
              <span className="text-cyan-400">{filteredSkills.length} Technologies</span>
            </div>
          </div>

          {/* Right: Focused Technology Details & Connected Projects (4 cols) */}
          <div className="md:col-span-4 rounded-2xl border border-white/10 bg-[#090B14]/85 backdrop-blur-xl p-6 sm:p-7 space-y-6 shadow-2xl flex flex-col justify-between">
            <div className="space-y-4">
              {/* Header: Skill Name & Category */}
              <div className="space-y-1.5 border-b border-white/10 pb-4">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                  {activeFocusSkill.category}
                </span>
                <h3 className="text-2xl font-bold text-white font-display pt-1">
                  {activeFocusSkill.name}
                </h3>
                <p className="text-xs text-white/60 font-sans leading-relaxed">
                  {activeFocusSkill.description}
                </p>
              </div>

              {/* How Neeraj Has Used It */}
              <div className="p-3.5 rounded-xl border border-white/5 bg-white/[0.02] space-y-1.5">
                <div className="text-[11px] font-mono text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Applied Engineering Experience
                </div>
                <p className="text-xs text-white/80 leading-relaxed font-sans">
                  {activeFocusSkill.howUsed}
                </p>
              </div>

              {/* Connected Production Projects */}
              <div className="space-y-2 pt-1">
                <div className="text-[11px] font-mono text-white/40 uppercase tracking-wider">
                  Associated Builds & Case Studies:
                </div>

                {linkedProjects.length > 0 ? (
                  <div className="space-y-2">
                    {linkedProjects.map((p) => (
                      <div
                        key={p.id}
                        onClick={() => goToChapter("chapter-04")}
                        className="p-3 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] hover:border-cyan-400/40 transition-all cursor-pointer group flex items-center justify-between"
                      >
                        <div>
                          <div className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">
                            {p.title}
                          </div>
                          <div className="text-[10px] font-mono text-white/40">
                            {p.badge}
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-white/40 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-3 rounded-xl border border-white/5 bg-white/[0.01] text-[11px] font-mono text-white/40">
                    Applied across competitive algorithmic problem-solving & coursework.
                  </div>
                )}
              </div>
            </div>

            {/* Jump to Projects CTA */}
            <button
              onClick={() => {
                soundFx.playClick();
                goToChapter("chapter-04");
              }}
              className="w-full py-2.5 rounded-xl text-xs font-mono font-semibold bg-white/[0.04] hover:bg-cyan-500/20 text-white/80 hover:text-cyan-200 border border-white/10 hover:border-cyan-400/40 transition-all flex items-center justify-center gap-1.5"
            >
              <span>Explore Related Builds</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Mobile View: Responsive Snap Carousel (Non-expensive fallback) */}
        <div className="md:hidden space-y-4">
          <div className="text-xs font-mono text-white/40 uppercase tracking-wider">
            Swipe to explore technical capabilities:
          </div>

          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
            {filteredSkills.map((skill) => (
              <div
                key={skill.id}
                className="snap-center flex-shrink-0 w-[85vw] rounded-2xl border border-white/10 bg-[#090B14]/90 backdrop-blur-xl p-5 space-y-4 shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                    {skill.category}
                  </span>
                  <span className="text-[10px] font-mono text-white/30">
                    {skill.id}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white">{skill.name}</h3>
                  <p className="text-xs text-white/60 font-sans mt-1 leading-relaxed">
                    {skill.description}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                  <div className="text-[10px] font-mono text-cyan-300 uppercase">How Used:</div>
                  <p className="text-xs text-white/80 font-sans leading-relaxed">
                    {skill.howUsed}
                  </p>
                </div>

                {skill.relatedProjectIds.length > 0 && (
                  <button
                    onClick={() => goToChapter("chapter-04")}
                    className="w-full py-2 rounded-lg text-xs font-mono bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 flex items-center justify-center gap-1"
                  >
                    <span>View Project Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Down Indicator to Chapter 04 */}
        <div className="flex justify-center pt-4">
          <button
            onClick={() => {
              soundFx.playClick();
              goToChapter("chapter-04");
            }}
            className="flex flex-col items-center gap-1 text-white/30 hover:text-white/70 transition-colors group cursor-pointer"
            aria-label="Scroll to Chapter 04"
          >
            <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase group-hover:text-cyan-300">
              04 The Builds
            </span>
            <ArrowDown className="w-4 h-4 text-cyan-400 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
}
