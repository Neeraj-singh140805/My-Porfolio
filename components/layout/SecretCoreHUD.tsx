"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  FileDown,
  RotateCcw,
  ExternalLink,
  Github,
  Mail,
  GraduationCap,
  Code2,
  Cpu,
  Activity,
  Layers,
  Sparkles,
  Minimize2,
  Sliders,
  ChevronDown,
  Compass,
  Radio,
  Send,
  Zap,
} from "lucide-react";
import {
  SECRET_CORE_WAYPOINTS,
  SecretCoreWaypoint,
} from "@/components/3d/SecretCoreCameraController";
import { PERSONAL_INFO } from "@/data/portfolioData";

interface SecretCoreHUDProps {
  activeChamber: number; // 0 to 6 (Levels 00 to 06)
  currentZ: number;
  progress: number;
  onJumpToChamber: (chamberId: number) => void;
  selectedProjectPod: "zomato" | "nasa" | "harmonix" | "wellora" | null;
  onSelectProjectPod: (pod: "zomato" | "nasa" | "harmonix" | "wellora" | null) => void;
  hoveredNeuralNode: number | null;
  activeAiMode: "attention" | "loss" | "tokenizer" | "rag";
  onSelectAiMode: (mode: "attention" | "loss" | "tokenizer" | "rag") => void;
  chassisExploded: boolean;
  onToggleChassisExplosion: () => void;
}

export function SecretCoreHUD({
  activeChamber,
  currentZ,
  progress,
  onJumpToChamber,
  selectedProjectPod,
  onSelectProjectPod,
  hoveredNeuralNode,
  activeAiMode,
  onSelectAiMode,
  chassisExploded,
  onToggleChassisExplosion,
}: SecretCoreHUDProps) {
  // Verified Project Details for Level 02
  const projectPodDetails = {
    zomato: {
      id: "zomato-analytics",
      title: "Zomato Delivery Analytics",
      tagline:
        "High-throughput delivery analytics processing 45,000+ orders with real-time geospatial dispatch telemetry.",
      metrics: [
        { label: "Orders Streamed", value: "45,000+" },
        { label: "Query Latency", value: "< 24ms" },
        { label: "Geospatial Precision", value: "Sub-meter" },
      ],
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Recharts"],
      githubUrl: PERSONAL_INFO.socials.github,
      liveUrl: "https://zomato-analytics-dashboard.vercel.app",
    },
    nasa: {
      id: "nasa-exoplanet",
      title: "NASA Exoplanets System",
      tagline:
        "Orbital astrophysical dashboard classifying 5,000+ candidate exoplanets using Kepler & TESS transit light curves.",
      metrics: [
        { label: "Exoplanets Cataloged", value: "5,000+" },
        { label: "Transit Curves", value: "Real-time" },
        { label: "Kepler Accuracy", value: "98.4%" },
      ],
      tech: ["Python", "TensorFlow", "React", "D3.js"],
      githubUrl: PERSONAL_INFO.socials.github,
      liveUrl: "https://nasa-exoplanets.vercel.app",
    },
    harmonix: {
      id: "harmonix-audio",
      title: "Harmonix Audio Engine",
      tagline:
        "Web Audio synthesizer decoupling audio DSP clock from main UI thread for guaranteed sub-120ms latency and 60 FPS rendering.",
      metrics: [
        { label: "Clock Drift", value: "< 120ms" },
        { label: "FFT Bins", value: "2048" },
        { label: "Frame Rate", value: "60 FPS Locked" },
      ],
      tech: ["Web Audio API", "Web Workers", "Canvas", "Next.js"],
      githubUrl: PERSONAL_INFO.socials.github,
      liveUrl: "https://harmonix-player.vercel.app",
    },
    wellora: {
      id: "wellora-health",
      title: "Wellora Health Platform",
      tagline:
        "Healthcare triage platform with compound MongoDB indexing and role-based access control.",
      metrics: [
        { label: "Index Query Speed", value: "14ms Avg" },
        { label: "Security", value: "Zero Trust" },
        { label: "Data Integrity", value: "100%" },
      ],
      tech: ["Node.js", "Express", "MongoDB", "React"],
      githubUrl: PERSONAL_INFO.socials.github,
      liveUrl: "https://wellora-health.vercel.app",
    },
  };

  const activeProject = selectedProjectPod ? projectPodDetails[selectedProjectPod] : null;

  // Real depth measurement (depth increases as camera moves from Z=16 to Z=-174)
  const depthMeters = Math.max(0, 16 - currentZ).toFixed(1);

  return (
    <div className="fixed inset-0 pointer-events-none z-20 flex flex-col justify-between p-4 sm:p-8 select-none">
      {/* 01. PERSISTENT TOP HUD & WAYPOINT NAVIGATION */}
      <header className="pointer-events-auto flex items-center justify-between gap-4 w-full max-w-7xl mx-auto">
        {/* Brand Identity / Return to Surface */}
        <button
          onClick={() => onJumpToChamber(0)}
          className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#080C14]/90 border border-white/10 hover:border-[#287BFF]/60 text-white font-mono text-xs tracking-wider transition-all backdrop-blur-md shadow-lg group"
        >
          <span className="w-2 h-2 rounded-full bg-[#287BFF] group-hover:bg-[#70DFFF] animate-pulse" />
          <span className="font-bold text-[#F4F7FB]">[NS] // THE SECRET CORE</span>
        </button>

        {/* 7 Level Waypoint Pills (Level 00 to Level 06) */}
        <nav className="hidden lg:flex items-center gap-1.5 p-1.5 rounded-full bg-[#080C14]/90 border border-white/10 backdrop-blur-md shadow-2xl">
          {SECRET_CORE_WAYPOINTS.map((wp) => {
            const isActive = activeChamber === wp.id;
            return (
              <button
                key={wp.id}
                onClick={() => onJumpToChamber(wp.id)}
                className={`px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider transition-all ${
                  isActive
                    ? "bg-[#287BFF] text-white font-bold shadow-[0_0_15px_rgba(40,123,255,0.6)]"
                    : "text-[#8995A5] hover:text-white hover:bg-white/5"
                }`}
              >
                {wp.shortName}
              </button>
            );
          })}
        </nav>

        {/* Live Depth Telemetry & Status Badge */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-[#080C14]/90 border border-white/10 text-[10px] font-mono text-[#70DFFF] backdrop-blur-md">
            <Radio className="w-3 h-3 text-[#287BFF] animate-pulse" />
            <span>DEPTH: -{depthMeters}m</span>
          </div>

          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#080C14]/90 border border-[#287BFF]/30 text-[10px] font-mono text-[#F4F7FB] backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="hidden sm:inline">OPEN FOR INTERNSHIPS</span>
            <span className="sm:hidden">OPEN</span>
          </div>
        </div>
      </header>

      {/* 02. CHAMBER CONTENT OVERLAYS (LEVELS 00 TO 06) */}
      <main className="w-full max-w-7xl mx-auto my-auto flex items-center justify-between pointer-events-none py-4">
        {/* LEVEL 00: THE UNKNOWN (ENTRY & PORTAL) */}
        {activeChamber === 0 && (
          <div className="pointer-events-auto max-w-2xl space-y-6 animate-fadeIn">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#080C14]/90 border border-[#287BFF]/40 text-[10px] font-mono text-[#70DFFF] tracking-widest uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[#287BFF] animate-ping" />
                // UNKNOWN SYSTEM DETECTED • FORGE 001
              </div>
              <p className="text-[11px] font-mono text-[#8995A5]">
                SYSTEM INITIALIZING... AWAITING CONDUIT ACTIVATION
              </p>
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-sans tracking-tight text-white uppercase leading-none">
                THE SECRET <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#287BFF] via-[#70DFFF] to-white">
                  CORE.
                </span>
              </h1>
              <p className="text-sm sm:text-base text-[#C7D0DA] font-sans font-light leading-relaxed max-w-xl">
                Enter the machine. Travel through concentric chrome bulkheads, neural supercomputers, and distributed systems to discover the engineering behind the experience.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => onJumpToChamber(1)}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#287BFF] to-[#70DFFF] text-[#050608] font-mono text-xs font-bold tracking-widest uppercase hover:brightness-110 active:scale-[0.98] transition-all flex items-center gap-2.5 shadow-[0_0_30px_rgba(40,123,255,0.5)]"
              >
                <Zap className="w-4 h-4 fill-current" />
                <span>ENTER THE MACHINE</span>
              </button>

              <button
                onClick={() => onJumpToChamber(2)}
                className="px-6 py-3.5 rounded-full bg-[#080C14]/90 border border-white/15 hover:border-[#287BFF]/50 text-white font-mono text-xs uppercase tracking-wider transition-all"
              >
                SKIP TO PROJECTS
              </button>
            </div>

            <p className="text-[11px] font-mono text-[#8995A5] flex items-center gap-2 pt-2">
              <ChevronDown className="w-3.5 h-3.5 text-[#287BFF] animate-bounce" />
              <span>SCROLL DOWN OR DRAG TO DESCEND THROUGH THE IRIS PORTAL</span>
            </p>
          </div>
        )}

        {/* LEVEL 01: IDENTITY CHAMBER */}
        {activeChamber === 1 && (
          <div className="pointer-events-auto max-w-2xl space-y-6 animate-fadeIn">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#080C14]/90 border border-[#287BFF]/40 text-[10px] font-mono text-[#70DFFF] tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#287BFF]" />
              // LEVEL 01 • IDENTITY CHAMBER
            </div>

            <div className="space-y-2">
              <p className="text-xs sm:text-sm font-mono text-[#70DFFF] tracking-wider uppercase">
                // SOFTWARE DEVELOPER &amp; AI ENGINEER
              </p>
              <h2 className="text-5xl sm:text-7xl font-black font-sans uppercase text-white tracking-tight leading-none">
                NEERAJ <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#287BFF] via-[#70DFFF] to-white">
                  SINGH
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#C7D0DA] font-sans font-light leading-relaxed max-w-lg">
                Building intelligent systems. Engineering meaningful experiences. Transforming complex algorithmic models into high-performance web realities.
              </p>
            </div>

            {/* Quick credentials */}
            <div className="grid grid-cols-2 gap-3 max-w-md pt-1">
              <div className="p-3 rounded-xl bg-[#080C14]/80 border border-white/10 space-y-0.5">
                <div className="text-[10px] font-mono text-[#70DFFF] font-bold">EDUCATION</div>
                <div className="text-xs font-semibold text-white">Newton School of Tech</div>
                <div className="text-[10px] text-[#8995A5]">B.Tech CS &amp; AI (2024–2028)</div>
              </div>

              <div className="p-3 rounded-xl bg-[#080C14]/80 border border-white/10 space-y-0.5">
                <div className="text-[10px] font-mono text-[#287BFF] font-bold">ALGORITHMS</div>
                <div className="text-xs font-semibold text-white">159+ LeetCode DSA</div>
                <div className="text-[10px] text-[#8995A5]">Graphs, Trees &amp; Dynamic Prog</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => onJumpToChamber(2)}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#287BFF] to-[#70DFFF] text-[#050608] font-mono text-xs font-bold tracking-widest uppercase hover:brightness-110 active:scale-[0.98] transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(40,123,255,0.4)]"
              >
                <span>EXPLORE THE VAULT</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full bg-[#080C14]/90 border border-white/15 hover:border-[#287BFF]/50 text-white font-mono text-xs uppercase tracking-wider transition-all flex items-center gap-2"
              >
                <FileDown className="w-4 h-4 text-[#70DFFF]" />
                <span>VIEW RESUME</span>
              </a>
            </div>
          </div>
        )}

        {/* LEVEL 02: THE PROJECT VAULT */}
        {activeChamber === 2 && (
          <div className="pointer-events-auto w-full flex flex-col lg:flex-row items-start justify-between gap-8 animate-fadeIn">
            {/* Vault Summary / Controls */}
            <div className="max-w-xl space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#080C14]/90 border border-[#287BFF]/40 text-[10px] font-mono text-[#70DFFF] tracking-widest uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[#287BFF]" />
                // LEVEL 02 • THE PROJECT VAULT
              </div>

              <div className="space-y-1">
                <h2 className="text-3xl sm:text-5xl font-black font-sans uppercase text-white tracking-tight">
                  ENGINEERING <br />
                  <span className="text-[#287BFF]">REAL-WORLD SOLUTIONS.</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#C7D0DA] font-sans font-light leading-relaxed">
                  Four bespoke 3D pedestals represent four complete software systems. Click any pedestal in 3D or choose below to inspect architecture and verified metrics.
                </p>
              </div>

              {/* 4 Pod Selector Buttons */}
              <div className="grid grid-cols-2 gap-2.5 pt-2">
                {[
                  { id: "zomato", label: "Zomato", desc: "Delivery Analytics • 45K+" },
                  { id: "nasa", label: "NASA", desc: "Exoplanets • Kepler Curves" },
                  { id: "harmonix", label: "Harmonix", desc: "Audio Synth • <120ms" },
                  { id: "wellora", label: "Wellora", desc: "Health Tech • 14ms Index" },
                ].map((pod) => (
                  <button
                    key={pod.id}
                    onClick={() =>
                      onSelectProjectPod(
                        selectedProjectPod === pod.id
                          ? null
                          : (pod.id as "zomato" | "nasa" | "harmonix" | "wellora")
                      )
                    }
                    className={`p-3 rounded-xl border text-left transition-all ${
                      selectedProjectPod === pod.id
                        ? "bg-[#287BFF]/20 border-[#287BFF] shadow-[0_0_15px_rgba(40,123,255,0.3)]"
                        : "bg-[#080C14]/85 border-white/10 hover:border-white/20"
                    }`}
                  >
                    <div className="text-xs font-bold text-white uppercase">{pod.label}</div>
                    <div className="text-[10px] font-mono text-[#8995A5] truncate">{pod.desc}</div>
                  </button>
                ))}
              </div>

              <div className="pt-2 flex items-center gap-4">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 text-xs font-mono text-[#70DFFF] hover:underline"
                >
                  <span>VIEW ALL PROJECTS ARCHIVE</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
                <span className="text-white/20">•</span>
                <button
                  onClick={() => onJumpToChamber(3)}
                  className="text-xs font-mono text-[#8995A5] hover:text-white transition-colors"
                >
                  Descent to Intelligence Core →
                </button>
              </div>
            </div>

            {/* Project Deep Dive Telemetry Drawer (When a pod is inspected) */}
            {activeProject && (
              <div className="w-full lg:w-96 p-5 rounded-2xl bg-[#080C14]/95 border border-[#287BFF]/50 backdrop-blur-xl shadow-2xl space-y-4 animate-fadeIn">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="text-[10px] font-mono text-[#70DFFF] uppercase tracking-wider">
                    // TELEMETRY LOCK
                  </div>
                  <button
                    onClick={() => onSelectProjectPod(null)}
                    className="p-1 rounded-full hover:bg-white/10 text-[#8995A5] hover:text-white transition-colors"
                    title="Return to Vault Panorama"
                  >
                    <Minimize2 className="w-4 h-4" />
                  </button>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white font-sans">{activeProject.title}</h3>
                  <p className="text-xs text-[#C7D0DA] font-light mt-1 leading-relaxed">
                    {activeProject.tagline}
                  </p>
                </div>

                {/* Verified Metrics */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  {activeProject.metrics.map((m, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-lg bg-white/5 border border-white/10 space-y-0.5"
                    >
                      <div className="text-[9px] font-mono text-[#8995A5] uppercase">
                        {m.label}
                      </div>
                      <div className="text-xs font-mono font-bold text-[#70DFFF]">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activeProject.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/10 text-white/90"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Live / Code Links */}
                <div className="flex items-center gap-3 pt-2">
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 px-3 rounded-lg bg-[#287BFF] hover:bg-[#287BFF]/90 text-white font-mono text-[11px] font-bold uppercase tracking-wider text-center transition-all flex items-center justify-center gap-1.5"
                  >
                    <span>LIVE DEMO</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/15 text-white transition-colors"
                    title="GitHub Repository"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                </div>
              </div>
            )}
          </div>
        )}

        {/* LEVEL 03: THE INTELLIGENCE CORE */}
        {activeChamber === 3 && (
          <div className="pointer-events-auto max-w-2xl space-y-6 animate-fadeIn">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#080C14]/90 border border-[#287BFF]/40 text-[10px] font-mono text-[#70DFFF] tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#287BFF]" />
              // LEVEL 03 • THE INTELLIGENCE CORE
            </div>

            <div className="space-y-1">
              <h2 className="text-4xl sm:text-6xl font-black font-sans uppercase text-white tracking-tight">
                INTELLIGENCE <br />
                <span className="text-[#287BFF]">IN MOTION.</span>
              </h2>
              <p className="text-sm text-[#C7D0DA] font-sans font-light leading-relaxed max-w-lg">
                Hexagonal neural supercomputer mainframe with 16 physical metallic nodes and traveling synaptic pulse conduits. Select an interactive demonstration mode:
              </p>
            </div>

            {/* 4 Interactive AI Mode Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
              {[
                { id: "attention", label: "Attention" },
                { id: "loss", label: "Loss Sim" },
                { id: "tokenizer", label: "Tokenizer" },
                { id: "rag", label: "RAG Search" },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() =>
                    onSelectAiMode(m.id as "attention" | "loss" | "tokenizer" | "rag")
                  }
                  className={`py-2 px-3 rounded-xl border text-center font-mono text-xs uppercase transition-all ${
                    activeAiMode === m.id
                      ? "bg-[#287BFF] text-white border-[#287BFF] shadow-[0_0_15px_rgba(40,123,255,0.5)] font-bold"
                      : "bg-[#080C14]/85 text-[#8995A5] border-white/10 hover:border-white/20 hover:text-white"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {/* Live Interactive Mathematics Formula Card */}
            <div className="p-4 rounded-xl bg-[#080C14]/90 border border-white/10 font-mono text-xs space-y-1.5 backdrop-blur-md">
              <div className="text-[10px] text-[#70DFFF] uppercase tracking-wider">
                ACTIVE EQUATION // {activeAiMode.toUpperCase()} MODE
              </div>
              {activeAiMode === "attention" && (
                <div className="text-white space-y-1">
                  <div className="text-sm font-bold text-[#70DFFF]">
                    Attention(Q, K, V) = softmax(Q · Kᵀ / √d_k) · V
                  </div>
                  <p className="text-[11px] text-[#8995A5] font-sans">
                    Multi-Head Self-Attention scales query and key dot-products by inverted dimension root to prevent vanishing gradients.
                  </p>
                </div>
              )}
              {activeAiMode === "loss" && (
                <div className="text-white space-y-1">
                  <div className="text-sm font-bold text-[#70DFFF]">
                    L(θ) = - (1/N) ∑ [ y_i log(p_i) + (1 - y_i) log(1 - p_i) ]
                  </div>
                  <p className="text-[11px] text-[#8995A5] font-sans">
                    Binary Cross-Entropy loss minimized via AdamW optimizer with decoupled weight decay (η = 1e-4).
                  </p>
                </div>
              )}
              {activeAiMode === "tokenizer" && (
                <div className="text-white space-y-1">
                  <div className="text-sm font-bold text-[#70DFFF]">
                    vocab_size = |V₀| + N_merges, Byte-Pair Encoding
                  </div>
                  <p className="text-[11px] text-[#8995A5] font-sans">
                    Iteratively merges most frequent adjacent character pairs into subword tokens for vocabulary compactness.
                  </p>
                </div>
              )}
              {activeAiMode === "rag" && (
                <div className="text-white space-y-1">
                  <div className="text-sm font-bold text-[#70DFFF]">
                    sim(u, v) = (u · v) / (||u|| ||v||) ≥ τ_threshold
                  </div>
                  <p className="text-[11px] text-[#8995A5] font-sans">
                    Dense vector similarity retrieval across embedded document chunks for grounded context augmentation.
                  </p>
                </div>
              )}
            </div>

            <div className="pt-2 flex items-center gap-4">
              <Link
                href="/ai-ml"
                className="px-7 py-3 rounded-full bg-gradient-to-r from-[#287BFF] to-[#70DFFF] text-[#050608] font-mono text-xs font-bold tracking-widest uppercase hover:brightness-110 active:scale-[0.98] transition-all flex items-center gap-2"
              >
                <span>OPEN FULL AI LAB</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                onClick={() => onJumpToChamber(4)}
                className="text-xs font-mono text-[#8995A5] hover:text-white transition-colors"
              >
                Proceed to Systems Engine →
              </button>
            </div>
          </div>
        )}

        {/* LEVEL 04: THE ENGINEERING ENGINE */}
        {activeChamber === 4 && (
          <div className="pointer-events-auto max-w-2xl space-y-6 animate-fadeIn">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#080C14]/90 border border-[#287BFF]/40 text-[10px] font-mono text-[#70DFFF] tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#287BFF]" />
              // LEVEL 04 • THE ENGINEERING ENGINE
            </div>

            <div className="space-y-1">
              <h2 className="text-4xl sm:text-6xl font-black font-sans uppercase text-white tracking-tight">
                ENGINEERING <br />
                <span className="text-[#287BFF]">THE SYSTEMS.</span>
              </h2>
              <p className="text-sm text-[#C7D0DA] font-sans font-light leading-relaxed max-w-lg">
                5-tier server mainframe chassis with moving hydraulic piston arms and bus conduits. Toggle exploded view to inspect internal architectural separation:
              </p>
            </div>

            {/* Exploded / Assembled Interactive Control */}
            <div className="pt-1">
              <button
                onClick={onToggleChassisExplosion}
                className="px-6 py-2.5 rounded-xl bg-[#287BFF]/20 border border-[#287BFF] hover:bg-[#287BFF]/30 text-[#70DFFF] font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(40,123,255,0.3)]"
              >
                <Sliders className="w-4 h-4" />
                <span>CHASSIS MODE: {chassisExploded ? "EXPLODED VIEW" : "ASSEMBLED VIEW"}</span>
              </button>
            </div>

            {/* 4 Architectural Layers */}
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <div className="p-3 rounded-xl bg-[#080C14]/85 border border-white/10 space-y-1">
                <div className="text-[10px] font-mono text-[#70DFFF] font-bold">
                  APPLICATION LAYER
                </div>
                <div className="text-xs text-white">Next.js 14 App Router &amp; Server Components</div>
              </div>
              <div className="p-3 rounded-xl bg-[#080C14]/85 border border-white/10 space-y-1">
                <div className="text-[10px] font-mono text-[#287BFF] font-bold">API GATEWAY</div>
                <div className="text-xs text-white">Token Bucket Rate Limiting &amp; Edge Auth</div>
              </div>
              <div className="p-3 rounded-xl bg-[#080C14]/85 border border-white/10 space-y-1">
                <div className="text-[10px] font-mono text-[#70DFFF] font-bold">
                  DATABASE ENGINE
                </div>
                <div className="text-xs text-white">Compound B-Tree Indices &amp; Redis Cache</div>
              </div>
              <div className="p-3 rounded-xl bg-[#080C14]/85 border border-white/10 space-y-1">
                <div className="text-[10px] font-mono text-[#287BFF] font-bold">
                  ANALYTICS ENGINE
                </div>
                <div className="text-xs text-white">High-Throughput Streaming Event Pipeline</div>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-4">
              <Link
                href="/software-engineering"
                className="px-7 py-3 rounded-full bg-gradient-to-r from-[#287BFF] to-[#70DFFF] text-[#050608] font-mono text-xs font-bold tracking-widest uppercase hover:brightness-110 active:scale-[0.98] transition-all flex items-center gap-2"
              >
                <span>INSPECT SYSTEMS LAB</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                onClick={() => onJumpToChamber(5)}
                className="text-xs font-mono text-[#8995A5] hover:text-white transition-colors"
              >
                Advance to Observatory →
              </button>
            </div>
          </div>
        )}

        {/* LEVEL 05: THE HUMAN BEHIND THE MACHINE */}
        {activeChamber === 5 && (
          <div className="pointer-events-auto max-w-2xl space-y-6 animate-fadeIn">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#080C14]/90 border border-[#287BFF]/40 text-[10px] font-mono text-[#70DFFF] tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#287BFF]" />
              // LEVEL 05 • THE HUMAN BEHIND THE MACHINE
            </div>

            <div className="space-y-1">
              <h2 className="text-4xl sm:text-6xl font-black font-sans uppercase text-white tracking-tight">
                BEYOND <br />
                <span className="text-[#287BFF]">THE CODE.</span>
              </h2>
              <p className="text-sm text-[#C7D0DA] font-sans font-light leading-relaxed max-w-lg">
                A quiet observatory hall with a monumental portal ring and floating megaliths. A journey of curiosity, constant learning, and rigorous execution.
              </p>
            </div>

            {/* Academic & DSA Foundation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3.5 rounded-xl bg-[#080C14]/85 border border-white/10 space-y-1">
                <div className="text-[10px] font-mono text-[#70DFFF] font-bold">
                  NEWTON SCHOOL OF TECHNOLOGY
                </div>
                <div className="text-xs font-bold text-white">B.Tech CS &amp; AI (2024–2028)</div>
                <div className="text-[11px] text-[#8995A5]">
                  Specializing in Distributed Systems &amp; Neural Architectures
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#080C14]/85 border border-white/10 space-y-1">
                <div className="text-[10px] font-mono text-[#287BFF] font-bold">
                  159+ LEETCODE SOLVED
                </div>
                <div className="text-xs font-bold text-white">Verified DSA Benchmark</div>
                <div className="text-[11px] text-[#8995A5]">
                  Strong intuition across Graphs, Dynamic Programming &amp; Trees
                </div>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-4">
              <Link
                href="/about"
                className="px-7 py-3 rounded-full bg-gradient-to-r from-[#287BFF] to-[#70DFFF] text-[#050608] font-mono text-xs font-bold tracking-widest uppercase hover:brightness-110 active:scale-[0.98] transition-all flex items-center gap-2"
              >
                <span>READ STORY &amp; PHILOSOPHY</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                onClick={() => onJumpToChamber(6)}
                className="text-xs font-mono text-[#70DFFF] hover:underline transition-colors flex items-center gap-1.5"
              >
                <span>Descend to The Secret Core</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* LEVEL 06: THE SECRET CORE (THE CLIMAX) */}
        {activeChamber === 6 && (
          <div className="pointer-events-auto max-w-2xl space-y-6 animate-fadeIn text-center sm:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#080C14]/90 border border-[#287BFF]/50 text-[10px] font-mono text-[#70DFFF] tracking-widest uppercase shadow-[0_0_15px_rgba(40,123,255,0.4)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#287BFF] animate-ping" />
              // LEVEL 06 • THE SECRET CORE • CLIMAX REVELATION
            </div>

            <div className="space-y-3">
              <div className="space-y-1">
                <p className="text-xs sm:text-sm font-mono text-[#8995A5] uppercase tracking-widest">
                  THE MACHINE WAS NEVER THE SECRET.
                </p>
                <h2 className="text-4xl sm:text-6xl md:text-7xl font-black font-sans uppercase text-white tracking-tight leading-none">
                  THE ENGINEER <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#287BFF] via-[#70DFFF] to-white">
                    WAS.
                  </span>
                </h2>
              </div>

              <div className="pt-1">
                <div className="text-xl sm:text-2xl font-bold font-sans text-white tracking-wide">
                  NEERAJ SINGH
                </div>
                <p className="text-xs font-mono text-[#70DFFF] tracking-wider uppercase">
                  Software Development Engineer &amp; AI Engineer
                </p>
                <p className="text-xs sm:text-sm text-[#C7D0DA] font-sans font-light leading-relaxed max-w-lg mt-2">
                  Every layer, conduit, and algorithm in this machine was engineered from scratch. Actively seeking SDE and AI/ML Engineering internships.
                </p>
              </div>
            </div>

            {/* Direct Transmission Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={PERSONAL_INFO.socials.email}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#287BFF] to-[#70DFFF] text-[#050608] font-mono text-xs font-bold tracking-widest uppercase hover:brightness-110 active:scale-[0.98] transition-all flex items-center gap-2 shadow-[0_0_30px_rgba(40,123,255,0.5)]"
              >
                <Mail className="w-4 h-4" />
                <span>OPEN TRANSMISSION CHANNEL</span>
              </a>

              <button
                onClick={() => onJumpToChamber(0)}
                className="px-6 py-3.5 rounded-full bg-[#080C14]/90 border border-white/15 hover:border-[#287BFF]/50 text-white font-mono text-xs uppercase tracking-wider transition-all flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4 text-[#70DFFF]" />
                <span>RETURN TO SURFACE</span>
              </button>
            </div>

            {/* Verified Channels */}
            <div className="flex flex-wrap items-center gap-4 pt-4 text-xs font-mono text-[#8995A5]">
              <a
                href={PERSONAL_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                GitHub
              </a>
              <span>•</span>
              <a
                href={PERSONAL_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                LinkedIn
              </a>
              <span>•</span>
              <a
                href={PERSONAL_INFO.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                LeetCode (159+)
              </a>
              <span>•</span>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Resume PDF
              </a>
            </div>
          </div>
        )}
      </main>

      {/* 03. BOTTOM STATUS BAR & TRAVERSAL CONTROLS */}
      <footer className="pointer-events-auto flex items-center justify-between text-[11px] font-mono text-[#8995A5] w-full max-w-7xl mx-auto border-t border-white/10 pt-3">
        <div className="flex items-center gap-3">
          <span className="text-[#70DFFF]">LEVEL 0{activeChamber} OF 06</span>
          <span className="hidden sm:inline">•</span>
          <span className="hidden sm:inline">
            CORE PENETRATION: {(progress * 100).toFixed(0)}%
          </span>
          <span className="hidden md:inline">•</span>
          <span className="hidden md:inline">MOUSE WHEEL OR ARROW KEYS TO TRAVEL</span>
        </div>

        <div className="flex items-center gap-2">
          {activeChamber > 0 && (
            <button
              onClick={() => onJumpToChamber(activeChamber - 1)}
              className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-white transition-colors"
            >
              ← PREV LEVEL
            </button>
          )}
          {activeChamber < 6 && (
            <button
              onClick={() => onJumpToChamber(activeChamber + 1)}
              className="px-2.5 py-1 rounded bg-[#287BFF]/20 hover:bg-[#287BFF]/40 text-[#70DFFF] border border-[#287BFF]/30 transition-colors"
            >
              NEXT LEVEL →
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
