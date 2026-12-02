"use client";

import React, { useState, useEffect, useRef } from "react";
import { Terminal, Brain, CheckCircle2, TrendingUp, Sparkles, ArrowDown } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { useChapter } from "@/lib/chapterContext";
import { soundFx } from "@/lib/sounds";

export function Chapter02TheSpark() {
  const { goToChapter } = useChapter();
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="chapter-02"
      className="relative min-h-screen flex items-center justify-center py-28 px-4 sm:px-8 z-10"
    >
      <div className="max-w-6xl mx-auto w-full space-y-16">
        {/* Section Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono border border-cyan-500/30 bg-cyan-950/20 text-cyan-300">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span>CHAPTER 02 // THE SPARK</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-display">
            Curiosity became{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">
              engineering.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-white/50 max-w-2xl font-mono">
            How foundational algorithmic discipline evolved into large-scale data modeling and intelligent software products.
          </p>
        </div>

        {/* Split Grid: Left Narrative Journey + Right Verified Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Narrative Journey (7 cols) */}
          <div className="lg:col-span-7 space-y-8 font-sans">
            {/* Story Milestone 1 */}
            <div className="relative pl-6 border-l-2 border-cyan-500/40 space-y-2 group">
              <span className="absolute -left-[7px] top-1 w-3 h-3 rounded-full bg-[#05060A] border-2 border-cyan-400 group-hover:scale-125 transition-transform" />
              <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
                01 // Algorithmic Grounding
              </div>
              <h3 className="text-lg font-bold text-white">
                Discipline through competitive problem solving.
              </h3>
              <p className="text-sm text-white/70 leading-relaxed">
                Before training deep neural architectures, I immersed myself in discrete structures, dynamic programming, and algorithm optimization. Solving <strong>159+ DSA challenges on LeetCode</strong> built an instinctive appreciation for computational complexity, cache locality, and clean memory models.
              </p>
            </div>

            {/* Story Milestone 2 */}
            <div className="relative pl-6 border-l-2 border-blue-500/40 space-y-2 group">
              <span className="absolute -left-[7px] top-1 w-3 h-3 rounded-full bg-[#05060A] border-2 border-blue-400 group-hover:scale-125 transition-transform" />
              <div className="text-xs font-mono text-blue-400 uppercase tracking-wider">
                02 // Empirical Data Science
              </div>
              <h3 className="text-lg font-bold text-white">
                Tackling messy, real-world distributions.
              </h3>
              <p className="text-sm text-white/70 leading-relaxed">
                Real machine learning requires deep respect for noisy data. I dissected <strong>45,000+ delivery logs with Zomato</strong> to model how adverse storm weather and congestion non-linearly spike delivery latencies to ~47 minutes. In parallel, analyzing <strong>5,000+ NASA telescope records</strong> revealed instrumental detection biases across planetary observation regimes.
              </p>
            </div>

            {/* Story Milestone 3 */}
            <div className="relative pl-6 border-l-2 border-violet-500/40 space-y-2 group">
              <span className="absolute -left-[7px] top-1 w-3 h-3 rounded-full bg-[#05060A] border-2 border-violet-400 group-hover:scale-125 transition-transform" />
              <div className="text-xs font-mono text-violet-400 uppercase tracking-wider">
                03 // Product Delivery
              </div>
              <h3 className="text-lg font-bold text-white">
                Moving beyond notebooks into resilient applications.
              </h3>
              <p className="text-sm text-white/70 leading-relaxed">
                An algorithm has no impact if it remains trapped in a Jupyter notebook. I engineer production applications—such as <strong>Harmonix</strong> (streaming audio with sub-120ms latency) and <strong>Wellora</strong> (MERN stack health tracker with JWT auth)—ensuring models interface seamlessly with high-velocity frontend and cloud backends.
              </p>
            </div>
          </div>

          {/* Right Verified Metrics & Continuous Radar (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-white/10 bg-[#090B14]/85 backdrop-blur-xl p-6 sm:p-8 space-y-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-xs font-mono text-white/40 uppercase tracking-wider">
                  Verified Engineering Volume
                </span>
                <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> 100% Real Data
                </span>
              </div>

              {/* Animated Counters Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-white/5 bg-white/[0.02]">
                  <div className="text-3xl sm:text-4xl font-extrabold font-mono text-cyan-300">
                    {isInView ? "159+" : "0"}
                  </div>
                  <div className="text-xs font-medium text-white/90 mt-1">DSA Problems</div>
                  <div className="text-[10px] text-white/40 font-mono">LeetCode Solved</div>
                </div>

                <div className="p-4 rounded-xl border border-white/5 bg-white/[0.02]">
                  <div className="text-3xl sm:text-4xl font-extrabold font-mono text-blue-300">
                    {isInView ? "17+" : "0"}
                  </div>
                  <div className="text-xs font-medium text-white/90 mt-1">Projects Built</div>
                  <div className="text-[10px] text-white/40 font-mono">Full-Stack & ML</div>
                </div>

                <div className="p-4 rounded-xl border border-white/5 bg-white/[0.02]">
                  <div className="text-3xl sm:text-4xl font-extrabold font-mono text-violet-300">
                    {isInView ? "483+" : "0"}
                  </div>
                  <div className="text-xs font-medium text-white/90 mt-1">Hours Logged</div>
                  <div className="text-[10px] text-white/40 font-mono">Verified Coding</div>
                </div>

                <div className="p-4 rounded-xl border border-white/5 bg-white/[0.02]">
                  <div className="text-3xl sm:text-4xl font-extrabold font-mono text-amber-300">
                    {isInView ? "5+" : "0"}
                  </div>
                  <div className="text-xs font-medium text-white/90 mt-1">Certifications</div>
                  <div className="text-[10px] text-white/40 font-mono">IIT Roorkee, Deloitte</div>
                </div>
              </div>

              {/* Academic Affiliation */}
              <div className="p-3.5 rounded-xl border border-white/5 bg-white/[0.02] space-y-1">
                <div className="text-xs font-semibold text-white">
                  Newton School of Technology, Rishihood University
                </div>
                <div className="text-[11px] text-cyan-300 font-mono">
                  B.Tech in Computer Science & Artificial Intelligence (2024–2028)
                </div>
              </div>

              {/* Currently Learning Radar */}
              <div className="space-y-2 pt-2 border-t border-white/10">
                <div className="flex items-center gap-1.5 text-xs font-mono text-white/50">
                  <Sparkles className="w-3.5 h-3.5 text-violet-400" />
                  <span>Active Technical Radar:</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {PERSONAL_INFO.currentlyLearning.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg text-[10px] font-mono bg-white/[0.04] border border-white/10 text-white/80"
                    >
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Down Indicator to Chapter 03 */}
        <div className="flex justify-center pt-8">
          <button
            onClick={() => {
              soundFx.playClick();
              goToChapter("chapter-03");
            }}
            className="flex flex-col items-center gap-1 text-white/30 hover:text-white/70 transition-colors group cursor-pointer"
            aria-label="Scroll to Chapter 03"
          >
            <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase group-hover:text-cyan-300">
              03 The Toolkit
            </span>
            <ArrowDown className="w-4 h-4 text-cyan-400 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
}
