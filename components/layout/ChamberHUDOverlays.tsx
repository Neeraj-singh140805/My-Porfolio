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
} from "lucide-react";
import { CHAMBER_WAYPOINTS } from "@/components/3d/SplineCameraController";
import { PERSONAL_INFO } from "@/data/portfolioData";

interface ChamberHUDOverlaysProps {
  activeChamber: number; // 1 to 7
  currentZ: number;
  onJumpToChamber: (chamberId: number) => void;
  selectedProjectPod: "zomato" | "nasa" | "harmonix" | "wellora" | null;
  onSelectProjectPod: (pod: "zomato" | "nasa" | "harmonix" | "wellora" | null) => void;
  hoveredNeuralNode: number | null;
  activeAiMode: "attention" | "loss" | "tokenizer" | "rag";
  onSelectAiMode: (mode: "attention" | "loss" | "tokenizer" | "rag") => void;
  chassisExploded: boolean;
  onToggleChassisExplosion: () => void;
}

export function ChamberHUDOverlays({
  activeChamber,
  currentZ,
  onJumpToChamber,
  selectedProjectPod,
  onSelectProjectPod,
  hoveredNeuralNode,
  activeAiMode,
  onSelectAiMode,
  chassisExploded,
  onToggleChassisExplosion,
}: ChamberHUDOverlaysProps) {
  // Project details for Chamber 3 inspection
  const projectPodDetails = {
    zomato: {
      id: "zomato-analytics",
      title: "Zomato Delivery Analytics",
      tagline: "High-throughput delivery analytics processing 45,000+ orders with real-time geospatial dispatch telemetry.",
      metrics: [
        { label: "Orders Streamed", value: "45,000+" },
        { label: "Query Latency", value: "< 24ms" },
      ],
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Recharts"],
      githubUrl: "https://github.com/neerajsingh22",
      liveUrl: "https://zomato-analytics-dashboard.vercel.app",
    },
    nasa: {
      id: "nasa-exoplanet",
      title: "NASA Exoplanets System",
      tagline: "Orbital astrophysical dashboard classifying 5,000+ candidate exoplanets using Kepler & TESS transit light curves.",
      metrics: [
        { label: "Exoplanets Cataloged", value: "5,000+" },
        { label: "Transit Curves", value: "Real-time" },
      ],
      tech: ["Python", "TensorFlow", "React", "D3.js"],
      githubUrl: "https://github.com/neerajsingh22",
      liveUrl: "https://nasa-exoplanets.vercel.app",
    },
    harmonix: {
      id: "harmonix-audio",
      title: "Harmonix Audio Engine",
      tagline: "Web Audio synthesizer decoupling audio DSP clock from main UI thread for guaranteed sub-120ms latency and 60 FPS rendering.",
      metrics: [
        { label: "Clock Drift", value: "< 120ms" },
        { label: "FFT Bins", value: "2048" },
      ],
      tech: ["Web Audio API", "Web Workers", "Canvas", "Next.js"],
      githubUrl: "https://github.com/neerajsingh22",
      liveUrl: "https://harmonix-player.vercel.app",
    },
    wellora: {
      id: "wellora-health",
      title: "Wellora Health Platform",
      tagline: "Healthcare triage platform with compound MongoDB indexing and role-based access control.",
      metrics: [
        { label: "Index Query Speed", value: "14ms Avg" },
        { label: "Security", value: "Zero Trust" },
      ],
      tech: ["Node.js", "Express", "MongoDB", "React"],
      githubUrl: "https://github.com/neerajsingh22",
      liveUrl: "https://wellora-health.vercel.app",
    },
  };

  const activeProject = selectedProjectPod ? projectPodDetails[selectedProjectPod] : null;

  return (
    <div className="fixed inset-0 pointer-events-none z-20 flex flex-col justify-between p-6 sm:p-10 select-none">
      {/* 00. TOP PERSISTENT WAYPOINTS NAVIGATION BAR */}
      <header className="pointer-events-auto flex items-center justify-between gap-4 w-full max-w-7xl mx-auto">
        {/* Brand Identity / Home Anchor */}
        <button
          onClick={() => onJumpToChamber(1)}
          className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#080C14]/85 border border-white/10 hover:border-[#287BFF]/60 text-white font-mono text-xs tracking-wider transition-all backdrop-blur-md"
        >
          <span className="w-2 h-2 rounded-full bg-[#287BFF] animate-pulse" />
          <span className="font-bold text-[#F4F7FB]">[NS] // FORGE</span>
        </button>

        {/* 7 Chamber Waypoint Pills */}
        <nav className="hidden lg:flex items-center gap-1.5 p-1.5 rounded-full bg-[#080C14]/85 border border-white/10 backdrop-blur-md shadow-xl">
          {CHAMBER_WAYPOINTS.map((wp) => {
            const isActive = activeChamber === wp.id;
            return (
              <button
                key={wp.id}
                onClick={() => onJumpToChamber(wp.id)}
                className={`px-3 py-1 rounded-full text-[11px] font-mono tracking-wider uppercase transition-all ${
                  isActive
                    ? "bg-[#287BFF] text-[#050608] font-bold shadow-[0_0_15px_rgba(40,123,255,0.45)]"
                    : "text-[#8995A5] hover:text-white hover:bg-white/5"
                }`}
              >
                {wp.shortName}
              </button>
            );
          })}
        </nav>

        {/* Depth Telemetry HUD */}
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#080C14]/85 border border-white/10 backdrop-blur-md text-[11px] font-mono text-[#8995A5]">
          <span className="text-[#70DFFF] font-bold">DEPTH:</span>
          <span>{currentZ.toFixed(1)}m</span>
        </div>
      </header>

      {/* ============================================================== */}
      {/* CHAMBER SPECIFIC HTML OVERLAYS (ONLY ACTIVE CHAMBER VISIBLE)  */}
      {/* ============================================================== */}
      <main className="pointer-events-none max-w-7xl mx-auto w-full flex-1 flex flex-col justify-center my-auto py-8">
        {/* CHAMBER 1: ENTER THE MACHINE */}
        {activeChamber === 1 && (
          <div className="pointer-events-auto max-w-xl space-y-6 animate-fadeIn">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#080C14]/90 border border-[#287BFF]/40 text-[10px] font-mono text-[#70DFFF] tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#287BFF] animate-ping" />
              // 01 ENTRY • CONTINUOUS 3D JOURNEY
            </div>

            <div className="space-y-2">
              <h1 className="text-5xl sm:text-7xl font-black font-sans uppercase tracking-tight text-white leading-[0.9]">
                ENTER <br />
                <span className="text-[#287BFF]">THE MACHINE.</span>
              </h1>
              <p className="text-base text-[#C7D0DA] font-sans font-light leading-relaxed max-w-lg">
                The entire portfolio is one connected, continuous 3D world. Step through concentric rotating chrome rings and travel deeper into the machine.
              </p>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <button
                onClick={() => onJumpToChamber(2)}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#287BFF] to-[#70DFFF] text-[#050608] font-mono text-xs font-bold tracking-widest uppercase hover:brightness-110 active:scale-[0.98] transition-all flex items-center gap-2.5 shadow-[0_0_25px_rgba(40,123,255,0.4)]"
              >
                <span>ENTER THE MACHINE</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* CHAMBER 2: IDENTITY CHAMBER */}
        {activeChamber === 2 && (
          <div className="pointer-events-auto max-w-2xl space-y-6 animate-fadeIn">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#080C14]/90 border border-[#287BFF]/40 text-[10px] font-mono text-[#70DFFF] tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#287BFF] animate-pulse" />
              // 02 IDENTITY • CORE INITIALIZED
            </div>

            <div className="space-y-1">
              <h1 className="text-6xl sm:text-8xl lg:text-9xl font-black font-sans uppercase tracking-tighter text-white leading-[0.85]">
                NEERAJ <br />
                <span className="text-[#287BFF]">SINGH</span>
              </h1>
              <div className="pt-2 text-lg sm:text-2xl font-mono text-[#70DFFF] font-semibold tracking-wide">
                SOFTWARE DEVELOPER &amp; AI ENGINEER
              </div>
            </div>

            <p className="text-base sm:text-lg text-[#C7D0DA] font-sans font-light leading-relaxed max-w-xl">
              Building intelligent systems. Engineering meaningful experiences. Transforming high-dimensional datasets and scalable architectures into resilient products.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => onJumpToChamber(3)}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#287BFF] to-[#70DFFF] text-[#050608] font-mono text-xs font-bold tracking-widest uppercase hover:brightness-110 active:scale-[0.98] transition-all flex items-center gap-2 shadow-[0_0_25px_rgba(40,123,255,0.4)]"
              >
                <span>EXPLORE PROJECT CORE</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 rounded-full bg-[#080C14]/90 border border-white/15 hover:border-[#287BFF]/50 text-white font-mono text-xs tracking-wider uppercase transition-all flex items-center gap-2"
              >
                <FileDown className="w-4 h-4 text-[#70DFFF]" />
                <span>VIEW RESUME</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-[#8995A5] pt-2">
              <span>Newton School of Technology (2024–2028)</span>
              <span>•</span>
              <span>159+ LeetCode DSA Verified</span>
            </div>
          </div>
        )}

        {/* CHAMBER 3: PROJECT CORE */}
        {activeChamber === 3 && (
          <div className="pointer-events-auto max-w-4xl space-y-6 animate-fadeIn">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-mono uppercase tracking-widest text-[#287BFF] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#287BFF] animate-pulse" />
                  // 03 PROJECT VAULT
                </div>
                <h2 className="text-4xl sm:text-6xl font-black font-sans uppercase text-white tracking-tight">
                  THE PROJECT <br />
                  <span className="text-[#287BFF]">VAULT</span>
                </h2>
              </div>

              {/* Pod Selectors */}
              <div className="flex flex-wrap items-center gap-2">
                {(["zomato", "nasa", "harmonix", "wellora"] as const).map((podKey) => (
                  <button
                    key={podKey}
                    onClick={() =>
                      onSelectProjectPod(selectedProjectPod === podKey ? null : podKey)
                    }
                    className={`px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all border ${
                      selectedProjectPod === podKey
                        ? "bg-[#287BFF] text-[#050608] border-[#70DFFF] font-bold shadow-[0_0_15px_rgba(40,123,255,0.4)]"
                        : "bg-[#080C14]/90 text-[#8995A5] border-white/10 hover:text-white"
                    }`}
                  >
                    {podKey.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Project Full Presentation Overlay */}
            {activeProject ? (
              <div className="p-6 rounded-2xl bg-[#080C14]/95 border border-[#287BFF]/50 backdrop-blur-xl space-y-4 max-w-xl animate-fadeIn">
                <div className="flex items-start justify-between">
                  <h3 className="text-2xl font-bold font-sans text-white">
                    {activeProject.title}
                  </h3>
                  <button
                    onClick={() => onSelectProjectPod(null)}
                    className="p-1 rounded-full text-white/60 hover:text-white"
                  >
                    <Minimize2 className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs text-[#C7D0DA] font-sans leading-relaxed">
                  {activeProject.tagline}
                </p>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  {activeProject.metrics.map((m, i) => (
                    <div key={i} className="p-2.5 rounded bg-black/40 border border-white/5">
                      <div className="text-sm font-mono font-bold text-[#70DFFF]">
                        {m.value}
                      </div>
                      <div className="text-[10px] font-mono text-[#8995A5]">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs font-mono">
                  <Link
                    href={`/projects#${activeProject.id}`}
                    className="inline-flex items-center gap-1.5 text-[#70DFFF] hover:text-white font-semibold"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <div className="flex items-center gap-3">
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#8995A5] hover:text-white transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#8995A5] hover:text-white transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-xs font-mono text-[#8995A5]">
                Click any project pod in 3D or above to zoom the camera directly into its world.
              </p>
            )}

            <div className="pt-2">
              <button
                onClick={() => onJumpToChamber(4)}
                className="inline-flex items-center gap-2 text-xs font-mono text-[#70DFFF] hover:text-white transition-colors"
              >
                <span>Travel to Intelligence Core</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* CHAMBER 4: INTELLIGENCE CORE */}
        {activeChamber === 4 && (
          <div className="pointer-events-auto max-w-2xl space-y-6 animate-fadeIn">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#080C14]/90 border border-[#287BFF]/40 text-[10px] font-mono text-[#70DFFF] tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#287BFF] animate-pulse" />
              // 04 INTELLIGENCE CORE • NEURAL MAINFRAME
            </div>

            <div className="space-y-1">
              <h2 className="text-4xl sm:text-6xl font-black font-sans uppercase text-white tracking-tight">
                THE INTELLIGENCE <br />
                <span className="text-[#287BFF]">CORE</span>
              </h2>
              <p className="text-sm text-[#C7D0DA] font-sans font-light leading-relaxed max-w-lg">
                16-node active neural network with traveling synaptic pulses. Explore attention mechanics, loss convergence, tokenization, and grounded RAG vector search.
              </p>
            </div>

            {/* 4 Mode Buttons */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {(
                [
                  { id: "attention", label: "Attention" },
                  { id: "loss", label: "Loss Simulator" },
                  { id: "tokenizer", label: "Tokenizer" },
                  { id: "rag", label: "RAG Search" },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  onClick={() => onSelectAiMode(m.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all border ${
                    activeAiMode === m.id
                      ? "bg-[#287BFF] text-[#050608] border-[#70DFFF] font-bold"
                      : "bg-[#080C14]/90 text-[#8995A5] border-white/10 hover:text-white"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="pt-2 flex items-center gap-4">
              <Link
                href="/ai-ml"
                className="px-7 py-3 rounded-full bg-gradient-to-r from-[#287BFF] to-[#70DFFF] text-[#050608] font-mono text-xs font-bold tracking-widest uppercase hover:brightness-110 active:scale-[0.98] transition-all flex items-center gap-2"
              >
                <span>OPEN INTERACTIVE AI LAB</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                onClick={() => onJumpToChamber(5)}
                className="text-xs font-mono text-[#8995A5] hover:text-[#70DFFF] transition-colors"
              >
                Advance to Engineering Engine →
              </button>
            </div>
          </div>
        )}

        {/* CHAMBER 5: ENGINEERING ENGINE */}
        {activeChamber === 5 && (
          <div className="pointer-events-auto max-w-2xl space-y-6 animate-fadeIn">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#080C14]/90 border border-[#287BFF]/40 text-[10px] font-mono text-[#70DFFF] tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#287BFF] animate-pulse" />
              // 05 ENGINEERING ENGINE • SYSTEMS ARCHITECTURE
            </div>

            <div className="space-y-1">
              <h2 className="text-4xl sm:text-6xl font-black font-sans uppercase text-white tracking-tight">
                THE ENGINEERING <br />
                <span className="text-[#287BFF]">ENGINE</span>
              </h2>
              <p className="text-sm text-[#C7D0DA] font-sans font-light leading-relaxed max-w-lg">
                5-tier exploded-view architecture. Presentation, API Gateway, Application Microservices, Distributed Caching, and Database storage with flowing vertical bus conduits.
              </p>
            </div>

            {/* Exploded / Assembled Toggle */}
            <div className="flex items-center gap-3">
              <button
                onClick={onToggleChassisExplosion}
                className="px-5 py-2.5 rounded-full bg-[#080C14]/90 border border-[#287BFF] text-[#70DFFF] font-mono text-xs uppercase tracking-wider hover:bg-[#287BFF] hover:text-[#050608] transition-all font-semibold"
              >
                {chassisExploded ? "ASSEMBLE SYSTEM" : "EXPLODE CHASSIS"}
              </button>
            </div>

            <div className="pt-2 flex items-center gap-4">
              <Link
                href="/software-eng"
                className="px-7 py-3 rounded-full bg-gradient-to-r from-[#287BFF] to-[#70DFFF] text-[#050608] font-mono text-xs font-bold tracking-widest uppercase hover:brightness-110 active:scale-[0.98] transition-all flex items-center gap-2"
              >
                <span>INSPECT FULL BLUEPRINT</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                onClick={() => onJumpToChamber(6)}
                className="text-xs font-mono text-[#8995A5] hover:text-[#70DFFF] transition-colors"
              >
                Advance to About Chamber →
              </button>
            </div>
          </div>
        )}

        {/* CHAMBER 6: ABOUT CHAMBER */}
        {activeChamber === 6 && (
          <div className="pointer-events-auto max-w-2xl space-y-6 animate-fadeIn">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#080C14]/90 border border-[#287BFF]/40 text-[10px] font-mono text-[#70DFFF] tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#287BFF] animate-pulse" />
              // 06 ABOUT CHAMBER • THE MONUMENTAL VISTA
            </div>

            <div className="space-y-1">
              <h2 className="text-4xl sm:text-6xl font-black font-sans uppercase text-white tracking-tight">
                THE ABOUT <br />
                <span className="text-[#287BFF]">CHAMBER</span>
              </h2>
              <p className="text-sm text-[#C7D0DA] font-sans font-light leading-relaxed max-w-lg">
                A journey of curiosity, constant learning and building. Third-year Computer Science and AI undergraduate targeting high-impact Software Development Engineer and AI/ML Engineering roles.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg">
              <div className="p-3.5 rounded-xl bg-[#080C14]/85 border border-white/10 space-y-1">
                <div className="text-[10px] font-mono text-[#70DFFF] font-bold">
                  NEWTON SCHOOL OF TECHNOLOGY
                </div>
                <div className="text-xs font-bold text-white">B.Tech CS &amp; AI (2024–2028)</div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#080C14]/85 border border-white/10 space-y-1">
                <div className="text-[10px] font-mono text-[#287BFF] font-bold">
                  159+ LEETCODE SOLVED
                </div>
                <div className="text-xs font-bold text-white">Verified DSA Benchmark</div>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-4">
              <Link
                href="/about"
                className="px-7 py-3 rounded-full bg-gradient-to-r from-[#287BFF] to-[#70DFFF] text-[#050608] font-mono text-xs font-bold tracking-widest uppercase hover:brightness-110 active:scale-[0.98] transition-all flex items-center gap-2"
              >
                <span>READ STORY &amp; CREDENTIALS</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                onClick={() => onJumpToChamber(7)}
                className="text-xs font-mono text-[#8995A5] hover:text-[#70DFFF] transition-colors"
              >
                Proceed to Exit Chamber →
              </button>
            </div>
          </div>
        )}

        {/* CHAMBER 7: FINAL EXIT CHAMBER */}
        {activeChamber === 7 && (
          <div className="pointer-events-auto max-w-2xl space-y-6 animate-fadeIn text-center sm:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#080C14]/90 border border-[#287BFF]/40 text-[10px] font-mono text-[#70DFFF] tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#287BFF] animate-pulse" />
              // 07 EXIT CHAMBER • FINAL APERTURE
            </div>

            <div className="space-y-1">
              <h2 className="text-4xl sm:text-6xl font-black font-sans uppercase text-white tracking-tight">
                THE FINAL EXIT. <br />
                <span className="text-[#287BFF]">LET&apos;S BUILD TOGETHER.</span>
              </h2>
              <p className="text-sm text-[#C7D0DA] font-sans font-light leading-relaxed max-w-lg">
                You have traversed the entire machine. Actively seeking Software Development Engineer and AI/ML Engineering internships.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/contact"
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#287BFF] to-[#70DFFF] text-[#050608] font-mono text-xs font-bold tracking-widest uppercase hover:brightness-110 active:scale-[0.98] transition-all flex items-center gap-2 shadow-[0_0_25px_rgba(40,123,255,0.4)]"
              >
                <Mail className="w-4 h-4" />
                <span>OPEN TRANSMISSION CHANNEL</span>
              </Link>

              <button
                onClick={() => onJumpToChamber(1)}
                className="px-6 py-3.5 rounded-full bg-[#080C14]/90 border border-white/15 hover:border-[#287BFF]/50 text-white font-mono text-xs uppercase tracking-wider transition-all flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4 text-[#70DFFF]" />
                <span>RETURN TO ENTRY</span>
              </button>
            </div>

            <div className="flex items-center gap-4 pt-4 text-xs font-mono text-[#8995A5]">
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
                Resume
              </a>
            </div>
          </div>
        )}
      </main>

      {/* 00. BOTTOM STATUS BAR & SCROLL / KEYBOARD CONTROLS */}
      <footer className="pointer-events-auto flex items-center justify-between text-[11px] font-mono text-[#8995A5] w-full max-w-7xl mx-auto border-t border-white/10 pt-3">
        <div className="flex items-center gap-3">
          <span className="text-[#70DFFF]">WAYPOINT {activeChamber} OF 7</span>
          <span className="hidden sm:inline">•</span>
          <span className="hidden sm:inline">USE MOUSE WHEEL / TOUCHPAD TO TRAVEL</span>
        </div>

        <div className="flex items-center gap-2">
          {activeChamber > 1 && (
            <button
              onClick={() => onJumpToChamber(activeChamber - 1)}
              className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-white transition-colors"
            >
              ← PREV
            </button>
          )}
          {activeChamber < 7 && (
            <button
              onClick={() => onJumpToChamber(activeChamber + 1)}
              className="px-2.5 py-1 rounded bg-[#287BFF]/20 hover:bg-[#287BFF]/40 text-[#70DFFF] border border-[#287BFF]/30 transition-colors"
            >
              NEXT CHAMBER →
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
