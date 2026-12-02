"use client";

import React, { useState } from "react";
import {
  X,
  Building2,
  GraduationCap,
  Award,
  Compass,
  Code2,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Layers,
  CheckCircle2,
  Cpu,
  ArrowUpRight,
  BookOpen,
  MapPin,
  Calendar,
} from "lucide-react";
import {
  PERSONAL_INFO,
  CERTIFICATES_DATA,
  JOURNEY_DATA,
} from "@/data/portfolioData";
import { soundFx } from "@/lib/sounds";

interface OriginTowerModalProps {
  isOpen: boolean;
  initialFloor?: number;
  onClose: () => void;
}

const FLOORS = [
  {
    floor: 5,
    tag: "SPIRE",
    title: "Current Technical Focus",
    subtitle: "Active experimentation, fine-tuning & research frontlines",
    icon: Cpu,
  },
  {
    floor: 4,
    tag: "LVL 4",
    title: "Verified Credentials",
    subtitle: "IIT Roorkee, Deloitte Australia & accredited certifications",
    icon: Award,
  },
  {
    floor: 3,
    tag: "LVL 3",
    title: "Algorithmic Milestones",
    subtitle: "159+ LeetCode DSA, 483+ coding hours & journey log",
    icon: Code2,
  },
  {
    floor: 2,
    tag: "LVL 2",
    title: "Academic Foundations",
    subtitle: "Newton School of Technology, Rishihood University (2024–2028)",
    icon: GraduationCap,
  },
  {
    floor: 1,
    tag: "ATRIUM",
    title: "Identity & Philosophy",
    subtitle: "Neeraj Singh • AI Engineer • System architectural manifesto",
    icon: Compass,
  },
];

export function OriginTowerModal({
  isOpen,
  initialFloor = 1,
  onClose,
}: OriginTowerModalProps) {
  const [activeFloor, setActiveFloor] = useState<number>(initialFloor);

  if (!isOpen) return null;

  const handleSelectFloor = (f: number) => {
    soundFx.playClick();
    setActiveFloor(f);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-5xl max-h-[92vh] flex flex-col rounded-3xl bg-[#050b18]/95 border border-blue-500/30 shadow-[0_0_80px_rgba(37,99,235,0.25)] overflow-hidden text-white font-sans">
        {/* Header HUD with Floor Elevator Bar */}
        <div className="p-4 sm:p-6 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-blue-950/40 via-[#050b18] to-cyan-950/20">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-blue-500/10 border border-blue-500/30 text-blue-400">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                <span className="text-[10px] font-mono text-blue-400 tracking-wider font-semibold uppercase">
                  District 04 // Origin Tower Elevator
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-display text-white">
                Origin Tower Ascent
              </h2>
            </div>
          </div>

          <button
            onClick={() => {
              soundFx.playClick();
              onClose();
            }}
            className="p-2.5 rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10 transition-colors"
            title="Close Tower Elevator (Esc)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body: Left Elevator Control Panel + Right Floor Display */}
        <div className="flex-1 overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[500px]">
          {/* Elevator Level Selector (Left 4 cols) */}
          <div className="md:col-span-4 p-4 border-b md:border-b-0 md:border-r border-white/10 bg-black/20 flex flex-col gap-2 overflow-y-auto">
            <div className="text-[10px] font-mono text-white/40 uppercase tracking-widest px-2 pb-1">
              Elevator Levels:
            </div>

            {FLOORS.map((item) => {
              const Icon = item.icon;
              const isActive = activeFloor === item.floor;
              return (
                <button
                  key={item.floor}
                  onClick={() => handleSelectFloor(item.floor)}
                  className={`w-full text-left p-3 rounded-2xl border transition-all flex items-center justify-between group ${
                    isActive
                      ? "bg-blue-600/20 border-blue-400 text-white shadow-[0_0_20px_rgba(59,130,246,0.3)]"
                      : "bg-white/[0.02] border-white/10 text-white/60 hover:bg-white/[0.06] hover:text-white hover:border-white/20"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center font-mono text-xs font-bold transition-colors ${
                        isActive
                          ? "bg-blue-500 text-black font-semibold"
                          : "bg-white/5 text-white/60 group-hover:bg-white/10"
                      }`}
                    >
                      {item.tag}
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-semibold text-white group-hover:text-blue-300">
                        {item.title}
                      </div>
                      <div className="text-[10px] text-white/40 font-mono">
                        Floor {item.floor} of 5
                      </div>
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 transition-transform ${
                      isActive ? "text-blue-400 translate-x-1" : "text-white/20"
                    }`}
                  />
                </button>
              );
            })}

            {/* Elevator Status Readout */}
            <div className="mt-auto pt-4 p-3 rounded-2xl bg-blue-950/20 border border-blue-500/20 text-[11px] text-white/60 space-y-1">
              <div className="flex items-center justify-between font-mono text-[10px] text-blue-300">
                <span>ELEVATOR STATUS</span>
                <span>ONLINE • 1.2 m/s</span>
              </div>
              <p className="font-mono text-[10px] text-white/50">
                Current Level: Floor 0{activeFloor} // All credentials verified via primary sources.
              </p>
            </div>
          </div>

          {/* Active Floor Content (Right 8 cols) */}
          <div className="md:col-span-8 p-5 sm:p-7 overflow-y-auto max-h-[calc(92vh-90px)] space-y-6">
            {/* FLOOR 5: CURRENT FOCUS */}
            {activeFloor === 5 && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div>
                  <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest">
                    Spire Observatory // Level 05
                  </span>
                  <h3 className="text-2xl font-bold font-display text-white mt-1">
                    Current Technical Focus
                  </h3>
                  <p className="text-sm text-white/70 mt-1 leading-relaxed">
                    Active engineering explorations, research experimentation, and modern architectural patterns currently under active development.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PERSONAL_INFO.currentlyLearning.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-gradient-to-br from-white/[0.04] to-cyan-950/20 border border-white/10 hover:border-cyan-400/40 transition-all space-y-2 group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                        <span className="text-[10px] font-mono text-cyan-400 px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20">
                          {item.status}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {item.name}
                      </h4>
                      <p className="text-xs text-white/60">
                        {idx === 0 && "Building multi-agent task execution and state machine orchestration."}
                        {idx === 1 && "Domain-specific parameter-efficient adaptation using Low-Rank Adaptation (LoRA)."}
                        {idx === 2 && "Dense embeddings, reciprocal rank fusion, and self-hosted vector indices."}
                        {idx === 3 && "Tensor manipulation, backprop optimization, and custom neural attention layers."}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
                  <div className="text-xs font-mono text-white/40 uppercase tracking-wider">
                    Architectural Frontlines:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Agentic Tool Calling",
                      "LoRA Adapters",
                      "Reciprocal Rank Fusion",
                      "PyTorch CUDA Tensors",
                      "BM25 + Semantic Hybrid Search",
                      "Prompt Optimization",
                    ].map((badge) => (
                      <span
                        key={badge}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono bg-cyan-500/10 border border-cyan-500/20 text-cyan-300"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* FLOOR 4: VERIFIED CREDENTIALS */}
            {activeFloor === 4 && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div>
                  <span className="text-[10px] font-mono text-blue-400 uppercase tracking-widest">
                    Credentials Vault // Level 04
                  </span>
                  <h3 className="text-2xl font-bold font-display text-white mt-1">
                    Verified Honors & Certifications
                  </h3>
                  <p className="text-sm text-white/70 mt-1 leading-relaxed">
                    Honors, hackathon awards, and verified technical credentials with primary verification links.
                  </p>
                </div>

                <div className="space-y-3">
                  {CERTIFICATES_DATA.map((cert) => (
                    <div
                      key={cert.id}
                      className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-blue-400/50 hover:bg-white/[0.05] transition-all space-y-3 group"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono text-blue-400 font-semibold">
                              {cert.badgeCode}
                            </span>
                            <span className="text-xs text-white/40">•</span>
                            <span className="text-xs text-white/50">{cert.date}</span>
                          </div>
                          <h4 className="text-base font-bold text-white group-hover:text-blue-300 transition-colors">
                            {cert.title}
                          </h4>
                          <div className="text-xs text-white/60">{cert.issuer}</div>
                        </div>

                        {cert.verificationUrl && (
                          <a
                            href={cert.verificationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-500/15 border border-blue-400/30 text-blue-300 text-xs font-mono font-semibold hover:bg-blue-500/25 transition-all self-start sm:self-center"
                          >
                            <span>Verify Proof</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>

                      <p className="text-xs text-white/70 leading-relaxed font-sans">
                        {cert.highlight}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {cert.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-blue-950/40 border border-blue-500/20 text-blue-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* FLOOR 3: ALGORITHMIC MILESTONES */}
            {activeFloor === 3 && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div>
                  <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">
                    Algorithmic Core // Level 03
                  </span>
                  <h3 className="text-2xl font-bold font-display text-white mt-1">
                    Algorithmic Milestones & Journey
                  </h3>
                  <p className="text-sm text-white/70 mt-1 leading-relaxed">
                    Verified problem-solving metrics, LeetCode algorithmic benchmarks, and key engineering checkpoints.
                  </p>
                </div>

                {/* Key Numbers Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {PERSONAL_INFO.stats.map((stat, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 text-center space-y-1"
                    >
                      <div className="text-2xl sm:text-3xl font-extrabold font-mono text-emerald-300">
                        {stat.value}
                        {stat.suffix}
                      </div>
                      <div className="text-[10px] font-mono text-white/50 uppercase tracking-wider">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* LeetCode Direct Link Callout */}
                <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950/30 to-[#050b18] border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-white flex items-center gap-2">
                      <Code2 className="w-4 h-4 text-emerald-400" />
                      <span>Verified LeetCode Profile: @NeerajSingh1</span>
                    </div>
                    <p className="text-xs text-white/60">
                      159+ algorithmic DSA challenges solved across trees, graphs, dynamic programming, two pointers, and arrays.
                    </p>
                  </div>
                  <a
                    href={PERSONAL_INFO.socials.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 text-black text-xs font-mono font-bold hover:bg-emerald-400 transition-all self-start sm:self-center"
                  >
                    <span>View LeetCode</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Journey Timeline Cards */}
                <div className="space-y-3">
                  <div className="text-xs font-mono text-white/40 uppercase tracking-wider">
                    Engineering Chronology:
                  </div>
                  {JOURNEY_DATA.map((milestone, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono text-emerald-400 font-semibold">
                          {milestone.year}
                        </span>
                        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/5 text-white/50">
                          {milestone.category}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-white">
                        {milestone.title}
                      </h4>
                      <div className="text-xs text-white/60 font-mono">
                        {milestone.organization}
                      </div>
                      <p className="text-xs text-white/70 leading-relaxed font-sans">
                        {milestone.description}
                      </p>
                      <ul className="space-y-1 pt-1">
                        {milestone.achievements.map((ach, aIdx) => (
                          <li
                            key={aIdx}
                            className="flex items-start gap-2 text-xs text-white/60"
                          >
                            <span className="text-emerald-400 mt-0.5">•</span>
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* FLOOR 2: ACADEMIC FOUNDATIONS */}
            {activeFloor === 2 && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div>
                  <span className="text-[10px] font-mono text-blue-400 uppercase tracking-widest">
                    Academic Ground // Level 02
                  </span>
                  <h3 className="text-2xl font-bold font-display text-white mt-1">
                    Academic Foundations
                  </h3>
                  <p className="text-sm text-white/70 mt-1 leading-relaxed">
                    Undergraduate education in Computer Science & Artificial Intelligence with rigorous computational rigor.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-950/30 to-black/40 border border-blue-500/30 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-mono text-blue-300">
                      <GraduationCap className="w-4 h-4" />
                      <span>BACHELOR OF TECHNOLOGY</span>
                    </div>
                    <span className="text-xs font-mono text-white/50">
                      {PERSONAL_INFO.graduationYears}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-white font-display">
                    {PERSONAL_INFO.degree}
                  </h4>
                  <div className="text-sm text-blue-200/90 font-medium">
                    {PERSONAL_INFO.university}
                  </div>

                  <div className="flex items-center gap-2 text-xs text-white/50 pt-1">
                    <MapPin className="w-3.5 h-3.5 text-blue-400" />
                    <span>{PERSONAL_INFO.location}</span>
                  </div>
                </div>

                {/* Core Computational Syllabus */}
                <div className="space-y-2">
                  <div className="text-xs font-mono text-white/40 uppercase tracking-wider">
                    Core Engineering Rigor & Disciplines:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[
                      {
                        title: "Discrete Math & Linear Algebra",
                        desc: "Matrix decompositions, vector spaces, eigenvalues, and mathematical foundations of ML.",
                      },
                      {
                        title: "Data Structures & Algorithms",
                        desc: "Asymptotic complexity, graph algorithms, divide & conquer, and dynamic programming.",
                      },
                      {
                        title: "Machine Learning & Neural Nets",
                        desc: "Supervised regression, classifier loss metrics, gradient descent, and feedforward nets.",
                      },
                      {
                        title: "Distributed Systems & Networks",
                        desc: "Client-server protocol design, RESTful web services, concurrency, and scalable architectures.",
                      },
                    ].map((item, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1"
                      >
                        <div className="text-xs font-bold text-white font-mono">
                          {item.title}
                        </div>
                        <p className="text-[11px] text-white/60 leading-relaxed font-sans">
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* FLOOR 1: IDENTITY & MANIFESTO */}
            {activeFloor === 1 && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div>
                  <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest">
                    Atrium Foundation // Level 01
                  </span>
                  <h3 className="text-2xl font-bold font-display text-white mt-1">
                    Identity & Engineering Philosophy
                  </h3>
                  <p className="text-sm text-cyan-200/80 mt-1 font-mono">
                    "From a single neuron to an intelligent network."
                  </p>
                </div>

                {/* Bio Summary */}
                <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-lg text-black font-display">
                      NS
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white">
                        {PERSONAL_INFO.name}
                      </h4>
                      <p className="text-xs text-cyan-400 font-mono">
                        {PERSONAL_INFO.headline}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
                    {PERSONAL_INFO.bio}
                  </p>
                </div>

                {/* Core Engineering Tenets */}
                <div className="space-y-2">
                  <div className="text-xs font-mono text-white/40 uppercase tracking-wider">
                    Core Operational Tenets:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[
                      {
                        title: "1. Empirical Over Speculative",
                        desc: "Machine learning code is evaluated on test loss, convergence curves, and edge cases, not theoretical claims.",
                      },
                      {
                        title: "2. End-to-End Delivery",
                        desc: "Algorithms must be wrapped in production APIs, responsive interfaces, and monitored pipelines to create actual value.",
                      },
                      {
                        title: "3. Rigorous Foundations",
                        desc: "Consistent algorithmic practice (159+ LeetCode problems) underpins efficient real-time data transformations.",
                      },
                      {
                        title: "4. Human-Centered Impact",
                        desc: "Intelligence serves people — from healthcare assistant triage to operational logistics and astronomy discoveries.",
                      },
                    ].map((tenet, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1"
                      >
                        <div className="text-xs font-bold text-white font-mono">
                          {tenet.title}
                        </div>
                        <p className="text-[11px] text-white/60 leading-relaxed font-sans">
                          {tenet.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* External Verified Links */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={PERSONAL_INFO.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/40 text-xs font-mono text-white/80 hover:text-white transition-all"
                  >
                    <span>GitHub Profile</span>
                    <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                  </a>
                  <a
                    href={PERSONAL_INFO.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/40 text-xs font-mono text-white/80 hover:text-white transition-all"
                  >
                    <span>LinkedIn Profile</span>
                    <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                  </a>
                  <a
                    href={PERSONAL_INFO.socials.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/40 text-xs font-mono text-white/80 hover:text-white transition-all"
                  >
                    <span>LeetCode (159+)</span>
                    <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                  </a>
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-500/20 border border-blue-400/40 text-xs font-mono text-blue-200 hover:bg-blue-500/30 transition-all ml-auto"
                  >
                    <span>Download CV / Resume</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
