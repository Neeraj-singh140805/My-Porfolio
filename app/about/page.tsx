"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { GlobalShell } from "@/components/layout/GlobalShell";
import { PERSONAL_INFO, CERTIFICATES_DATA } from "@/data/portfolioData";
import {
  GraduationCap,
  Award,
  Code2,
  ArrowRight,
  ExternalLink,
  MapPin,
  Zap,
} from "lucide-react";

export default function AboutPage() {
  const [activeStoryPhase, setActiveStoryPhase] = useState(0);

  const storyPhases = [
    {
      id: "roots",
      step: "01",
      tag: "THE SPARK & EDUCATION",
      title: "From Curiosity to Computational Rigor",
      period: "2024 – 2028 (Undergraduate)",
      headline: "B.Tech in Computer Science & Artificial Intelligence at Newton School of Technology, Rishihood University.",
      description:
        "My journey began with a fundamental curiosity: how can mathematical models extract intuition and predictive utility from high-dimensional, chaotic real-world data? At Newton School of Technology, this curiosity transformed into disciplined engineering—studying discrete mathematics, multivariate calculus, linear algebra for ML, and distributed systems architectures.",
      highlights: [
        "Enrolled in B.Tech Computer Science & Artificial Intelligence (2024–2028)",
        "Deep foundation in Linear Algebra, Vector Spaces, Matrix Decompositions, and Probability",
        "Completed 483+ verified hours of programming and computational modeling",
      ],
      metrics: [
        { label: "Academic Span", value: "2024–2028" },
        { label: "Institution", value: "Newton School of Tech" },
        { label: "Location", value: "Delhi NCR, India" },
      ],
    },
    {
      id: "algorithmic",
      step: "02",
      tag: "ALGORITHMIC DISCIPLINE",
      title: "Algorithmic Foundations & LeetCode Practice",
      period: "159+ Challenges Solved",
      headline: "Systematic mastery of Data Structures, Algorithms, and computational complexity.",
      description:
        "I view algorithmic problem solving as the muscle memory of an engineer. Through 159+ solved LeetCode challenges across trees, graphs, dynamic programming, two pointers, and binary search, I develop the intuition required to architect low-latency production systems and optimize memory-constrained ML inference pipelines.",
      highlights: [
        "159+ verified LeetCode algorithmic solutions across Arrays, Strings, Trees, and DP",
        "Empirical focus on asymptotic time and space optimization (Big-O analysis)",
        "Application of algorithmic paradigms to real-time client-side data structures",
      ],
      metrics: [
        { label: "LeetCode Solved", value: "159+" },
        { label: "Profile", value: "@NeerajSingh1" },
        { label: "Domain Focus", value: "Trees • Graphs • DP" },
      ],
    },
    {
      id: "hackathons",
      step: "03",
      tag: "COMPETITIVE PROOF",
      title: "IIT Roorkee Cognizance & AI Hackathons",
      period: "2026 Competitive Wins",
      headline: "Rapid prototyping, architectural innovation, and verified technical execution under pressure.",
      description:
        "Building under tight time constraints against national talent tested my velocity and system design skills. Securing certification at Appnova — Cognizance 2026 (IIT Roorkee) and competing in the NST AI Hackathon solidified my ability to move from abstract problem statements to resilient software prototypes within hours.",
      highlights: [
        "Certified at Appnova — Cognizance 2026 (IIT Roorkee Technical Festival)",
        "Engineered rapid AI solutions during the Newton School AI Hackathon",
        "Completed Deloitte Australia Enterprise Data Analytics Job Simulation",
      ],
      metrics: [
        { label: "IIT Roorkee", value: "Cognizance 2026" },
        { label: "Deloitte Sim", value: "Forage Certified" },
        { label: "Verification", value: "100% On-Record" },
      ],
    },
    {
      id: "philosophy",
      step: "04",
      tag: "ENGINEERING PHILOSOPHY",
      title: "How I Approach Software & AI Systems",
      period: "Core Engineering Principles",
      headline: "Empirical validation over speculative claims. End-to-end delivery from math to user interface.",
      description:
        "My engineering philosophy rests on three pillars: First, empirical truth—machine learning models must be tested rigorously against out-of-distribution edge cases and real latency constraints. Second, end-to-end ownership—an algorithm is only as good as the API, database schema, and interface that deliver it. Third, relentless experimentation paired with clean code.",
      highlights: [
        "1. Empirical Validation: Never deploy models without quantitative baselines and error analysis",
        "2. Holistic Architecture: Full-stack integration from database indexing to responsive UI",
        "3. Human-Centered Impact: Software engineered to solve tangible operational bottlenecks",
      ],
      metrics: [
        { label: "Projects Built", value: "17+ Systems" },
        { label: "Coding Hours", value: "483+ Hours" },
        { label: "Execution Style", value: "End-to-End" },
      ],
    },
    {
      id: "ambition",
      step: "05",
      tag: "THE HORIZON",
      title: "Target Roles & What I Bring to a Team",
      period: "Actively Looking for Internships",
      headline: "Open to Software Development Engineering (SDE), AI Engineering, and Machine Learning internships.",
      description:
        "I am looking to join high-caliber engineering teams, startups, or research laboratories where I can contribute immediately to production codebases, data intelligence pipelines, and autonomous AI agents. I bring strong computer science fundamentals, fast execution velocity, and an obsession with craftsmanship.",
      highlights: [
        "Target Roles: SDE Intern, AI Engineer Intern, ML Engineer Intern, Full-Stack Developer",
        "Availability: Ready for immediate internship deployment (Remote or On-site)",
        "Commitment: High velocity, transparent communication, and rapid learning capacity",
      ],
      metrics: [
        { label: "Status", value: "Open for Hiring" },
        { label: "Location", value: "Delhi NCR / Remote" },
        { label: "Timezone", value: "Asia/Kolkata (IST)" },
      ],
    },
  ];

  return (
    <GlobalShell>
      <div className="relative min-h-screen text-[#FFFFFF] px-6 sm:px-12 lg:px-20 py-12 max-w-7xl mx-auto space-y-16">
        {/* Editorial Heading: The Human Behind the Machine */}
        <section className="space-y-4 max-w-4xl pt-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#17191D] border border-[#E1E4E8]/30 text-[10px] font-mono text-[#FFFFFF]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E1E4E8] animate-ping" />
            <span>THE HUMAN BEHIND THE MACHINE // PERSONAL CHRONICLE</span>
          </div>

          <h1 className="text-5xl sm:text-7xl font-black tracking-tight text-[#FFFFFF] font-sans uppercase leading-[0.9]">
            BEYOND
            <br />
            <span className="forge-chrome-text">THE CODE.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#AEB4BC] leading-relaxed font-sans max-w-2xl font-light">
            The background, milestones, and computational discipline of an aspiring Software Development Engineer and AI Engineer.
          </p>
        </section>

        {/* Narrative Chapter Navigation */}
        <section className="space-y-8">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="text-xs font-mono uppercase tracking-widest text-[#E1E4E8]">
              MILESTONE CHAPTERS // 01 to 05
            </div>
            <div className="text-xs font-mono text-[#AEB4BC]">
              Chapter 0{activeStoryPhase + 1} of 0{storyPhases.length}
            </div>
          </div>

          {/* Phase Selector Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {storyPhases.map((phase, idx) => {
              const isActive = activeStoryPhase === idx;
              return (
                <button
                  key={phase.id}
                  onClick={() => setActiveStoryPhase(idx)}
                  className={`p-3.5 rounded border text-left transition-all ${
                    isActive
                      ? "bg-[#17191D] border-[#E1E4E8] text-[#FFFFFF] shadow-[0_0_20px_rgba(225,228,232,0.25)]"
                      : "bg-[#17191D] border-white/10 text-[#AEB4BC] hover:bg-[#17191D] hover:text-[#FFFFFF]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                        isActive ? "bg-[#E1E4E8] text-[#050505]" : "bg-white/5 text-[#AEB4BC]"
                      }`}
                    >
                      {phase.step}
                    </span>
                    <span className="text-[10px] font-mono text-[#AEB4BC]">{phase.period}</span>
                  </div>
                  <div className="text-xs font-bold text-[#FFFFFF] mt-2 truncate font-mono">
                    {phase.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Story Card Display */}
          {(() => {
            const current = storyPhases[activeStoryPhase];
            return (
              <div className="forge-metal-panel rounded-2xl p-6 sm:p-10 space-y-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#E1E4E8] animate-pulse" />
                      <span className="text-xs font-mono font-semibold text-[#FFFFFF] uppercase tracking-wider">
                        {current.tag}
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#FFFFFF] font-sans">
                      {current.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#FFFFFF]/80 font-mono">
                      {current.period}
                    </p>
                  </div>

                  {/* Metrics Badges */}
                  <div className="flex flex-wrap items-center gap-2">
                    {current.metrics.map((m, i) => (
                      <div
                        key={i}
                        className="p-2.5 rounded bg-[#050505] border border-white/10 text-center min-w-[100px]"
                      >
                        <div className="text-xs sm:text-sm font-bold font-mono text-[#FFFFFF]">
                          {m.value}
                        </div>
                        <div className="text-[10px] font-mono text-[#AEB4BC]">{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                  {/* Left Column: Narrative (7 cols) */}
                  <div className="md:col-span-7 space-y-5">
                    <div className="text-base sm:text-lg font-semibold text-[#FFFFFF] font-sans leading-snug">
                      &ldquo;{current.headline}&rdquo;
                    </div>

                    <p className="text-xs sm:text-sm text-[#AEB4BC] leading-relaxed font-sans font-light">
                      {current.description}
                    </p>

                    <div className="space-y-2.5 pt-2">
                      <div className="text-xs font-mono uppercase tracking-wider text-[#E1E4E8]">
                        Milestone Highlights:
                      </div>
                      <div className="space-y-2">
                        {current.highlights.map((h, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-2.5 p-3 rounded bg-[#050505] border border-white/5 text-xs text-[#E1E4E8]"
                          >
                            <span className="text-[#E1E4E8] font-mono font-bold mt-0.5">›</span>
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Visual Showcase Frame (5 cols) */}
                  <div className="md:col-span-5 space-y-4">
                    {/* Verified Portrait Card */}
                    <div className="relative w-full h-56 rounded-xl overflow-hidden border border-white/10 bg-[#050505] group">
                      <Image
                        src="/avatar.jpg"
                        alt="Neeraj Singh"
                        fill
                        sizes="(max-width: 768px) 100vw, 380px"
                        className="object-cover object-top filter grayscale contrast-125 group-hover:grayscale-0 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono bg-[#17191D]/90 px-3 py-1.5 rounded border border-white/10">
                        <span>Neeraj Singh</span>
                        <span className="text-[#FFFFFF]">B.Tech CS &amp; AI</span>
                      </div>
                    </div>

                    {activeStoryPhase === 1 && (
                      <div className="p-4 rounded bg-[#050505] border border-[#E1E4E8]/30 space-y-2">
                        <div className="flex items-center justify-between text-xs font-mono">
                          <span className="text-[#FFFFFF] font-bold">LEETCODE VERIFIED</span>
                          <span className="text-[#AEB4BC]">159+ Solved</span>
                        </div>
                        <a
                          href={PERSONAL_INFO.socials.leetcode}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#E1E4E8] text-[#050505] text-xs font-mono font-bold uppercase tracking-wider"
                        >
                          <span>Inspect LeetCode Profile</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })()}
        </section>

        {/* Verified Credentials Wall Section */}
        <section className="space-y-6 pt-6">
          <div className="border-b border-white/10 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="text-xs font-mono text-[#E1E4E8] uppercase tracking-widest">
                VERIFIED CREDENTIALS
              </div>
              <h3 className="text-2xl font-bold text-[#FFFFFF] mt-1 font-sans">
                Certifications &amp; Technical Honors
              </h3>
            </div>
            <span className="text-xs font-mono text-[#AEB4BC]">
              {CERTIFICATES_DATA.length} Verified Records with External Verification
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CERTIFICATES_DATA.map((cert) => (
              <div
                key={cert.id}
                className="p-5 rounded forge-metal-panel hover:border-[#E1E4E8]/40 transition-all flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-[#FFFFFF] font-bold">{cert.badgeCode}</span>
                    <span className="text-[#AEB4BC]">{cert.date}</span>
                  </div>
                  <h4 className="text-base font-bold text-[#FFFFFF] group-hover:text-[#FFFFFF] transition-colors">
                    {cert.title}
                  </h4>
                  <div className="text-xs text-[#AEB4BC]">{cert.issuer}</div>
                  <p className="text-xs text-[#E1E4E8] leading-relaxed font-sans pt-1 font-light">
                    {cert.highlight}
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between border-t border-white/5">
                  <div className="flex flex-wrap gap-1">
                    {cert.skills.slice(0, 2).map((s) => (
                      <span
                        key={s}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#050505] border border-[#E1E4E8]/20 text-[#FFFFFF]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded text-[#FFFFFF] hover:text-white hover:bg-[#E1E4E8]/20 transition-all"
                      title="Verify Certificate URL"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </GlobalShell>
  );
}
