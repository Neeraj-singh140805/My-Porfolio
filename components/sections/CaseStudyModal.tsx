"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  X,
  ExternalLink,
  Github,
  BarChart2,
  Layers,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Cpu,
  Database,
  Server,
  Monitor,
  Code2,
  Compass,
  Zap,
} from "lucide-react";
import { Project, ZOMATO_SAMPLE_DATA, EXOPLANET_SAMPLE_DATA } from "@/data/portfolioData";
import { soundFx } from "@/lib/sounds";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "architecture" | "breakdown" | "data">("overview");

  if (!project) return null;

  return (
    <div
      data-lenis-prevent
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-[#020409]/90 backdrop-blur-xl animate-in fade-in duration-200 overflow-hidden"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] rounded-3xl border border-white/15 bg-[#070b14] shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-y-auto overflow-x-hidden overscroll-contain touch-pan-y divide-y divide-white/10"
        style={{ WebkitOverflowScrolling: "touch" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Product Launch Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#070b14]/95 border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
              {project.badge || project.category}
            </span>
            <div className="hidden sm:block text-xs font-mono text-white/40">
              PRODUCT SHOWCASE // {project.id}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                soundFx.playClick();
                onClose();
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 hover:border-cyan-400/40 text-xs font-mono text-white/70 hover:text-white transition-all bg-white/[0.03]"
            >
              <Compass className="w-3.5 h-3.5 text-cyan-400" />
              <span>Back to City</span>
              <X className="w-3.5 h-3.5 ml-1" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-10 space-y-10 font-sans">
          {/* ======================================================== */}
          {/* 01 — PRODUCT HERO & PREVIEW FRAME                        */}
          {/* ======================================================== */}
          <div className="space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 tracking-wider">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                <span>01 // PRODUCT LAUNCH INTRODUCTION</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white font-display">
                {project.title}
              </h2>
              <p className="text-base sm:text-lg text-white/70 max-w-3xl leading-relaxed">
                {project.tagline}
              </p>
            </div>

            {/* Product Screenshot Frame with Ambient Light */}
            {project.image && (
              <div className="relative rounded-2xl border border-white/10 bg-black/60 overflow-hidden shadow-2xl group">
                <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-transparent to-transparent z-10 pointer-events-none" />
                <Image
                  src={project.image}
                  alt={project.title}
                  width={1400}
                  height={800}
                  className="w-full h-auto object-cover max-h-[420px] transition-transform duration-700 group-hover:scale-102"
                />
                <div className="absolute bottom-4 left-6 z-20 flex items-center gap-3">
                  <span className="px-2.5 py-1 rounded-md text-[10px] font-mono bg-black/80 border border-white/20 text-white/80">
                    Production Build Preview
                  </span>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-[#E1E4E8] text-[#050505] hover:bg-[#FFFFFF] flex items-center gap-1.5 transition-colors"
                    >
                      <span>VIEW LIVE PROJECT</span>
                      <ExternalLink className="w-3 h-3 text-[#050505]" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider bg-[#17191D] border border-[#454A50] text-[#FFFFFF] hover:border-[#E1E4E8] flex items-center gap-1.5 transition-colors"
                    >
                      <Github className="w-3 h-3" />
                      <span>EXPLORE SOURCE CODE</span>
                      <ExternalLink className="w-3 h-3 text-[#AEB4BC]" />
                    </a>
                  )}
                  {project.tableauUrl && (
                    <a
                      href={project.tableauUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-[#17191D] border border-[#E1E4E8]/40 text-white hover:border-white flex items-center gap-1.5 transition-colors"
                    >
                      <span>Interactive Tableau Dashboard</span>
                      <ExternalLink className="w-3 h-3 text-white" />
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* ======================================================== */}
          {/* VERIFIED EMPIRICAL METRICS GRID                         */}
          {/* ======================================================== */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {project.caseStudy.metrics.map((m, i) => (
              <div
                key={i}
                className="p-4 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] transition-all space-y-1"
              >
                <div className="text-2xl sm:text-3xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-300">
                  {m.value}
                </div>
                <div className="text-xs text-white/50 font-mono tracking-wide">{m.label}</div>
              </div>
            ))}
          </div>

          {/* ======================================================== */}
          {/* 02 — NATIVE RECHARTS / INTERACTIVE DEMO VISUALIZATION    */}
          {/* ======================================================== */}
          {project.hasInteractiveChart && (
            <div className="p-6 rounded-3xl border border-cyan-500/20 bg-[#090e1c] space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div>
                  <div className="text-[10px] font-mono text-cyan-400 tracking-wider">
                    02 // EMPIRICAL DATA VISUALIZATION
                  </div>
                  <h4 className="text-base font-bold text-white flex items-center gap-2">
                    <BarChart2 className="w-4 h-4 text-cyan-400" />
                    Exploratory Quantitative Data Engine
                  </h4>
                </div>
                <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/40 px-2.5 py-1 rounded-full border border-cyan-500/30">
                  Native Client Recharts Engine
                </span>
              </div>

              <div className="h-64 sm:h-72 w-full pt-2">
                {project.id === "zomato-analytics" ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={ZOMATO_SAMPLE_DATA}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                      <XAxis dataKey="weather" stroke="#ffffff60" fontSize={11} />
                      <YAxis stroke="#ffffff60" fontSize={11} unit="m" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#090B14",
                          borderColor: "#38bdf840",
                          borderRadius: 8,
                          fontSize: 12,
                        }}
                      />
                      <Legend wrapperStyle={{ fontSize: 11, color: "#ffffff80" }} />
                      <Bar
                        dataKey="baseline"
                        name="Baseline SLA (min)"
                        fill="#38bdf8"
                        radius={[4, 4, 0, 0]}
                      />
                      <Bar
                        dataKey="traffic_jam"
                        name="Traffic Jam Latency (min)"
                        fill="#f43f5e"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                ) : project.id === "exoplanet-discovery" ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={EXOPLANET_SAMPLE_DATA}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                      <XAxis dataKey="era" stroke="#ffffff60" fontSize={11} />
                      <YAxis stroke="#ffffff60" fontSize={11} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#090B14",
                          borderColor: "#a855f740",
                          borderRadius: 8,
                          fontSize: 12,
                        }}
                      />
                      <Legend wrapperStyle={{ fontSize: 11, color: "#ffffff80" }} />
                      <Area
                        type="monotone"
                        dataKey="transit"
                        name="Transit Space Discoveries"
                        stroke="#a855f7"
                        fill="#a855f730"
                      />
                      <Area
                        type="monotone"
                        dataKey="radial_velocity"
                        name="Radial Velocity Discoveries"
                        stroke="#38bdf8"
                        fill="#38bdf830"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : null}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* 03 — SYSTEM ARCHITECTURE DIAGRAM                         */}
          {/* ======================================================== */}
          {project.caseStudy.architectureDiagram && (
            <div className="p-6 rounded-3xl border border-white/10 bg-[#090c16] space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <div className="text-[10px] font-mono text-violet-400 tracking-wider">
                    03 // SYSTEM TOPOLOGY
                  </div>
                  <h4 className="text-base font-bold text-white flex items-center gap-2">
                    <Layers className="w-4 h-4 text-violet-400" />
                    Verified System Architecture & Data Flow
                  </h4>
                </div>
                <span className="text-[10px] font-mono text-white/40">Component Interconnect</span>
              </div>

              {/* Node pipeline cards */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 py-2">
                {project.caseStudy.architectureDiagram.nodes.map((node, i) => (
                  <div
                    key={node.id}
                    className="p-4 rounded-2xl border border-white/10 bg-white/[0.02] flex flex-col justify-between space-y-3 relative group hover:border-cyan-400/50 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-mono uppercase tracking-wider text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/30">
                        {node.type}
                      </span>
                      <span className="text-[10px] font-mono text-white/30">0{i + 1}</span>
                    </div>

                    <div className="text-xs sm:text-sm font-semibold text-white leading-snug">
                      {node.label}
                    </div>

                    <div className="text-[10px] font-mono text-white/40">
                      Phase: {node.type === "pipeline" ? "Ingestion" : node.type === "server" ? "Processing" : node.type === "database" ? "Persistence" : "Client UI"}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* 04 — ENGINEERING BREAKDOWN (PROBLEM & APPROACH)          */}
          {/* ======================================================== */}
          <div className="space-y-4">
            <div className="text-[10px] font-mono text-cyan-400 tracking-wider">
              04 // ENGINEERING BREAKDOWN
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-3xl border border-rose-500/20 bg-rose-950/10 space-y-3">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-400" />
                  The Problem & Bottleneck
                </h4>
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed font-sans">
                  {project.caseStudy.problem}
                </p>
              </div>

              <div className="p-6 rounded-3xl border border-emerald-500/20 bg-emerald-950/10 space-y-3">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Engineering Approach & Resolution
                </h4>
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed font-sans">
                  {project.caseStudy.approach}
                </p>
              </div>
            </div>
          </div>

          {/* ======================================================== */}
          {/* 05 — KEY INSIGHTS & BENCHMARK PLACEHOLDERS               */}
          {/* ======================================================== */}
          <div className="space-y-4">
            <div className="text-[10px] font-mono text-cyan-400 tracking-wider">
              05 // TECHNICAL INSIGHTS & RIGOR
            </div>
            <div className="p-6 rounded-3xl border border-white/10 bg-white/[0.02] space-y-4">
              <h4 className="text-sm font-bold text-white">Empirical Discoveries & Key Findings:</h4>
              <div className="space-y-2.5">
                {project.caseStudy.keyLearnings.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-white/80">
                    <span className="text-cyan-400 font-mono mt-0.5 font-bold">0{idx + 1}.</span>
                    <span className="leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>

              {/* Explicit TODO Placeholder */}
              {project.caseStudy.benchmarkPlaceholder && (
                <div className="mt-4 p-4 rounded-2xl border border-amber-500/30 bg-amber-950/20 text-xs font-mono text-amber-200 flex items-start gap-3">
                  <span className="font-bold text-amber-400 uppercase tracking-wider shrink-0 mt-0.5">
                    Evaluation Note:
                  </span>
                  <span>{project.caseStudy.benchmarkPlaceholder}</span>
                </div>
              )}
            </div>
          </div>

          {/* ======================================================== */}
          {/* TECHNOLOGIES & TOOLS STACK                               */}
          {/* ======================================================== */}
          <div className="space-y-3">
            <div className="text-xs font-mono text-white/40 uppercase tracking-wider">
              Engineered With:
            </div>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded-xl text-xs font-mono bg-white/5 border border-white/10 text-white/80"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* 06 — FOOTER ACTIONS & DIRECT LINKS                       */}
        {/* ======================================================== */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-4 bg-[#070b14]/95 border-t border-white/10">
          <div className="text-xs font-mono text-white/50">
            Neeraj Singh • AI Engineer Portfolio
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-gradient-to-r from-[#E1E4E8] to-[#FFFFFF] text-[#050505] hover:brightness-105 flex items-center gap-2 transition-all"
              >
                <span>VIEW LIVE PROJECT</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider border border-[#454A50] bg-[#17191D] hover:border-[#E1E4E8] text-white flex items-center gap-2 transition-all"
              >
                <Github className="w-4 h-4" />
                <span>EXPLORE SOURCE CODE</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#AEB4BC]" />
              </a>
            )}

            {project.tableauUrl && (
              <a
                href={project.tableauUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full text-xs font-mono font-semibold bg-[#17191D] border border-[#E1E4E8]/40 text-white hover:border-white flex items-center gap-2 transition-all"
              >
                <span>Open Tableau Dashboard</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
