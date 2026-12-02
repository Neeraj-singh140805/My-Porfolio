"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Brain, Sparkles, Terminal, Code2, Database, ExternalLink, GitBranch, Binary, Layers, TrendingUp, CheckCircle2 } from "lucide-react";
import { PERSONAL_INFO, SKILLS_DATA, SkillItem } from "@/data/portfolioData";
import { soundFx } from "@/lib/sounds";

interface AboutBentoProps {
  onHoverSkillProject?: (projectIds: string[]) => void;
}

export function AboutBento({ onHoverSkillProject }: AboutBentoProps) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | "AI-ML" | "Data" | "Full-Stack" | "Core">("All");
  const [hoveredSkill, setHoveredSkill] = useState<SkillItem | null>(null);

  const categories: Array<"All" | "AI-ML" | "Data" | "Full-Stack" | "Core"> = [
    "All",
    "AI-ML",
    "Data",
    "Full-Stack",
    "Core",
  ];

  const filteredSkills = selectedCategory === "All"
    ? SKILLS_DATA
    : SKILLS_DATA.filter((s) => s.category === selectedCategory);

  const handleSkillHover = (skill: SkillItem | null) => {
    setHoveredSkill(skill);
    if (skill && skill.relatedProjectIds.length > 0) {
      if (typeof window !== "undefined") {
        window.dispatchEvent(
          new CustomEvent("highlight-projects", { detail: { projectIds: skill.relatedProjectIds } })
        );
      }
    }
  };

  return (
    <section id="about" className="py-24 px-4 sm:px-6 relative z-10">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border border-white/10 bg-white/[0.03] text-white/70">
            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
            <span>01 // ARCHITECTURE & CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">Skill Constellation</span>
          </h2>
          <p className="text-sm text-white/60 max-w-xl mx-auto">
            Disciplined problem-solving, real-world data pipelines, and intelligent software systems.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Card 1: Main Bio (7 cols) */}
          <div className="md:col-span-7 rounded-2xl border border-white/10 bg-[#090B14]/80 backdrop-blur-xl p-6 sm:p-8 flex flex-col justify-between shadow-xl relative overflow-hidden group">
            {/* Ambient corner light */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 blur-[90px] rounded-full pointer-events-none group-hover:bg-cyan-500/15 transition-all" />

            <div className="space-y-4 relative z-10">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                <span className="text-xs font-mono text-cyan-300 uppercase tracking-wider">
                  The AI Engineer Profile
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                Bridging rigorous ML foundations with high-velocity software engineering.
              </h3>

              <p className="text-sm text-white/70 leading-relaxed">
                Currently pursuing a <strong>B.Tech in Computer Science & Artificial Intelligence</strong> at{" "}
                <span className="text-cyan-300">Newton School of Technology, Rishihood University</span> (2024–2028).
                My work focuses on developing reliable machine learning pipelines, predictive logistics models (like my 45,000+ record Zomato analysis), and responsive full-stack applications.
              </p>

              <div className="pt-2 flex flex-wrap gap-2 text-xs font-mono">
                <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-white/80">
                  📍 Greater Noida / Delhi NCR
                </span>
                <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-white/80">
                  🎓 Batch 2024–2028
                </span>
                <span className="px-2.5 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
                  ⚡ 159+ LeetCode DSA
                </span>
              </div>
            </div>

            {/* Bottom mini link */}
            <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/50">
              <span>Newton School of Technology • Rishihood Univ</span>
              <a
                href="https://github.com/Neeraj-singh140805"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
              >
                <span>GitHub Profile</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Card 2: Quantitative Stats Counters (5 cols) */}
          <div className="md:col-span-5 rounded-2xl border border-white/10 bg-[#090B14]/80 backdrop-blur-xl p-6 sm:p-8 flex flex-col justify-between shadow-xl space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-white/40 uppercase tracking-wider">
                Verified Metrics
              </span>
              <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Real Data
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-white/5 bg-white/[0.02]">
                <div className="text-3xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                  159+
                </div>
                <div className="text-xs font-medium text-white/90 mt-1">DSA Problems</div>
                <div className="text-[11px] text-white/40 font-mono">LeetCode Solved</div>
              </div>

              <div className="p-4 rounded-xl border border-white/5 bg-white/[0.02]">
                <div className="text-3xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">
                  17+
                </div>
                <div className="text-xs font-medium text-white/90 mt-1">Projects Built</div>
                <div className="text-[11px] text-white/40 font-mono">Full-Stack & ML</div>
              </div>

              <div className="p-4 rounded-xl border border-white/5 bg-white/[0.02]">
                <div className="text-3xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-purple-400">
                  483+
                </div>
                <div className="text-xs font-medium text-white/90 mt-1">Hours Logged</div>
                <div className="text-[11px] text-white/40 font-mono">Verified Coding</div>
              </div>

              <div className="p-4 rounded-xl border border-white/5 bg-white/[0.02]">
                <div className="text-3xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">
                  5+
                </div>
                <div className="text-xs font-medium text-white/90 mt-1">Certifications</div>
                <div className="text-[11px] text-white/40 font-mono">IIT Roorkee, Deloitte</div>
              </div>
            </div>

            <div className="text-[11px] text-white/40 font-mono">
              *All counts reflect actual logged development and coursework milestones.
            </div>
          </div>

          {/* Card 3: Interactive Skills Constellation (8 cols) */}
          <div className="md:col-span-8 rounded-2xl border border-white/10 bg-[#090B14]/80 backdrop-blur-xl p-6 sm:p-8 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h4 className="text-lg font-bold text-white flex items-center gap-2">
                  <Brain className="w-4 h-4 text-cyan-400" />
                  Interactive Skills Constellation
                </h4>
                <p className="text-xs text-white/50">
                  Hover over any skill to highlight related project case studies.
                </p>
              </div>

              {/* Filter tabs */}
              <div className="flex items-center gap-1 p-1 rounded-xl bg-white/5 border border-white/10 overflow-x-auto">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      soundFx.playClick();
                      setSelectedCategory(cat);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all ${
                      selectedCategory === cat
                        ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Skills Pills Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {filteredSkills.map((skill) => (
                <div
                  key={skill.name}
                  onMouseEnter={() => handleSkillHover(skill)}
                  onMouseLeave={() => handleSkillHover(null)}
                  className={`p-3 rounded-xl border transition-all duration-200 cursor-pointer ${
                    hoveredSkill?.name === skill.name
                      ? "border-cyan-400/80 bg-cyan-950/40 shadow-[0_0_15px_rgba(6,182,212,0.3)] scale-[1.02]"
                      : "border-white/10 bg-white/[0.02] hover:bg-white/[0.05]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-white">{skill.name}</span>
                    <span className="text-[10px] font-mono text-cyan-400">[{skill.category}]</span>
                  </div>

                  <div className="text-[10px] text-white/50 line-clamp-2 mt-1.5 font-mono">
                    {skill.description}
                  </div>
                </div>
              ))}
            </div>

            {/* Hovered Skill Association Notice */}
            {hoveredSkill && (
              <div className="p-3 rounded-xl bg-cyan-950/20 border border-cyan-500/30 text-xs font-mono text-cyan-200 flex items-center justify-between animate-in fade-in">
                <span>
                  Linked Projects:{" "}
                  {hoveredSkill.relatedProjectIds.length > 0
                    ? hoveredSkill.relatedProjectIds.join(", ")
                    : "Theoretical & LeetCode Foundations"}
                </span>
                <span className="text-[10px] text-cyan-400">Highlighting in Projects ↓</span>
              </div>
            )}
          </div>

          {/* Card 4: Currently Learning & Experimenting (4 cols) */}
          <div className="md:col-span-4 rounded-2xl border border-white/10 bg-[#090B14]/80 backdrop-blur-xl p-6 sm:p-8 shadow-xl flex flex-col justify-between space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-violet-400 shadow-[0_0_6px_#a855f7]" />
                <span className="text-xs font-mono text-violet-300 uppercase tracking-wider">
                  Currently Exploring
                </span>
              </div>
              <h4 className="text-lg font-bold text-white">Continuous AI Radar</h4>
              <p className="text-xs text-white/50">
                Emerging frameworks and active engineering research topics:
              </p>
            </div>

            <div className="space-y-3 font-mono text-xs">
              {PERSONAL_INFO.currentlyLearning.map((item, idx) => (
                <div key={idx} className="p-3 rounded-xl border border-white/5 bg-white/[0.02]">
                  <div className="text-white font-medium">{item.name}</div>
                  <div className="text-[11px] text-cyan-400/80 mt-0.5">{item.status}</div>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/40">
              <span>Goal: Production Agent Architectures</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
