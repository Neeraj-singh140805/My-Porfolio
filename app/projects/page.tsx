"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { GlobalShell } from "@/components/layout/GlobalShell";
import { CaseStudyModal } from "@/components/sections/CaseStudyModal";
import {
  PROJECTS_DATA,
  Project,
  ProjectDiscipline,
  ZOMATO_SAMPLE_DATA,
  EXOPLANET_SAMPLE_DATA,
} from "@/data/portfolioData";
import {
  ExternalLink,
  Github,
  BarChart2,
  Layers,
  ArrowRight,
  Maximize2,
  CheckCircle2,
  Cpu,
  Activity,
  Music,
  HeartPulse,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";

type CategoryFilter = ProjectDiscipline;

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("software-development");
  const [activeProject, setActiveProject] = useState<Project>(
    PROJECTS_DATA.find((p) => p.discipline === "software-development") || PROJECTS_DATA[0]
  );
  const [modalProject, setModalProject] = useState<Project | null>(null);
  const [activeTab, setActiveTab] = useState<
    "overview" | "architecture" | "telemetry" | "tradeoffs"
  >("overview");

  // Read URL anchor hash on mount if present
  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash) {
      const id = window.location.hash.replace("#", "");
      const found = PROJECTS_DATA.find((p) => p.id === id);
      if (found) {
        setSelectedCategory(found.discipline);
        setActiveProject(found);
      }
    }
  }, []);

  const filteredProjects = PROJECTS_DATA.filter(
    (p) => p.discipline === selectedCategory
  );

  const handleSelectCategory = (cat: CategoryFilter) => {
    setSelectedCategory(cat);
    const firstMatch = PROJECTS_DATA.find((p) => p.discipline === cat);
    if (firstMatch) {
      setActiveProject(firstMatch);
    }
  };

  return (
    <GlobalShell>
      <div className="relative min-h-screen text-[#FFFFFF] px-6 sm:px-12 lg:px-20 py-12 max-w-7xl mx-auto space-y-16">
        {/* Editorial Introduction: The Engineering Floor */}
        <section className="space-y-4 max-w-4xl pt-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#17191D] border border-[#E1E4E8]/30 text-[10px] font-mono text-[#FFFFFF]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E1E4E8] animate-ping" />
            <span>THE ENGINEERING FLOOR // PRODUCTION ARCHIVE</span>
          </div>

          <h1 className="text-5xl sm:text-7xl font-black tracking-tight text-[#FFFFFF] font-sans uppercase leading-[0.9]">
            SELECTED
            <br />
            <span className="forge-chrome-text">ENGINEERING WORK.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#AEB4BC] leading-relaxed font-sans max-w-2xl font-light">
            A collection of systems, experiments, and products built through engineering, research, and iteration. Grounded in authentic architecture and empirical validation.
          </p>

          {/* Two-Category Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 max-w-2xl">
            {(
              [
                {
                  id: "software-development" as CategoryFilter,
                  label: "SOFTWARE DEVELOPMENT",
                  sub: "SWAR, Harmonix, Wellora + Lab Demos",
                },
                {
                  id: "data-analytics" as CategoryFilter,
                  label: "DATA ANALYTICS",
                  sub: "Zomato, NASA Exoplanet & Future of Work 2030",
                },
              ]
            ).map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className={`px-5 py-3.5 rounded-xl text-left font-mono transition-all duration-300 border ${
                    isActive
                      ? "bg-[#E1E4E8] text-[#050505] border-[#FFFFFF] font-bold shadow-[0_8px_24px_rgba(225,228,232,0.18)]"
                      : "bg-[#17191D] border-[#454A50]/70 text-[#AEB4BC] hover:text-[#FFFFFF] hover:border-[#E1E4E8]/60"
                  }`}
                >
                  <div className="text-xs tracking-widest uppercase">{cat.label}</div>
                  <div
                    className={`text-[11px] font-sans mt-0.5 ${
                      isActive ? "text-[#050505]/75" : "text-[#AEB4BC]/80"
                    }`}
                  >
                    {cat.sub}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Central Dedicated Showcase for Active Project */}
        <section
          id={activeProject.id}
          className="forge-metal-panel rounded-2xl p-6 sm:p-10 space-y-8"
        >
          {/* Project Header Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/10 pb-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-[#E1E4E8]/10 text-[#FFFFFF] border border-[#E1E4E8]/30">
                  {activeProject.badge}
                </span>
                <span className="text-xs text-[#AEB4BC] font-mono">
                  DISCIPLINE: {activeProject.category}
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#FFFFFF] font-sans">
                {activeProject.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#FFFFFF]/80 font-mono max-w-2xl">
                {activeProject.tagline}
              </p>
            </div>

            {/* Direct Action Hub */}
            <div className="flex flex-wrap items-center gap-3">
              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-gradient-to-r from-[#E1E4E8] to-[#FFFFFF] text-[#050505] text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-[0_0_15px_rgba(225,228,232,0.22)] hover:brightness-105 transition-all"
                >
                  <span>VIEW LIVE PROJECT</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}

              {activeProject.tableauUrl && (
                <a
                  href={activeProject.tableauUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-[#17191D] border border-[#E1E4E8]/40 text-[#FFFFFF] text-xs font-mono font-bold flex items-center gap-1.5 hover:bg-[#E1E4E8]/15 transition-all"
                >
                  <BarChart2 className="w-3.5 h-3.5" />
                  <span>Tableau BI Dashboard</span>
                </a>
              )}

              {activeProject.githubUrl && (
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-[#17191D] border border-[#454A50] hover:border-[#E1E4E8] text-[#E1E4E8] hover:text-[#FFFFFF] text-xs font-mono uppercase tracking-wider flex items-center gap-1.5 transition-all"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>EXPLORE SOURCE CODE</span>
                  <ExternalLink className="w-3 h-3 text-[#AEB4BC]" />
                </a>
              )}

              <button
                onClick={() => setModalProject(activeProject)}
                className="px-3.5 py-2 rounded bg-[#17191D] border border-[#FFFFFF]/30 text-[#FFFFFF] text-xs font-mono flex items-center gap-1.5 hover:border-[#FFFFFF] transition-all"
                title="Expand Full Case Study Documentation"
              >
                <Maximize2 className="w-3.5 h-3.5 text-[#FFFFFF]" />
                <span className="hidden sm:inline">Detailed Study</span>
              </button>
            </div>
          </div>

          {/* Sub-Tab Navigation */}
          <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-3">
            {[
              { id: "overview", label: "01. OVERVIEW & OBJECTIVE" },
              { id: "architecture", label: "02. SYSTEM ARCHITECTURE" },
              { id: "telemetry", label: "03. BENCHMARKS & TELEMETRY" },
              { id: "tradeoffs", label: "04. TRADE-OFFS & LEARNINGS" },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id as any)}
                className={`px-3 py-1.5 rounded text-xs font-mono tracking-wider transition-all ${
                  activeTab === t.id
                    ? "bg-[#E1E4E8]/20 text-[#FFFFFF] border border-[#E1E4E8]/40 font-bold"
                    : "text-[#AEB4BC] hover:text-[#FFFFFF]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Active Tab Panel */}
          <div className="min-h-[360px]">
            {/* OVERVIEW TAB */}
            {activeTab === "overview" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 space-y-6">
                  <div className="space-y-2">
                    <div className="text-xs font-mono uppercase tracking-wider text-[#E1E4E8]">
                      Problem Statement &amp; Objective:
                    </div>
                    <p className="text-sm text-[#E1E4E8] leading-relaxed font-sans">
                      {activeProject.caseStudy?.problem || activeProject.description}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-mono uppercase tracking-wider text-[#E1E4E8]">
                      Engineering Approach &amp; Contribution:
                    </div>
                    <p className="text-sm text-[#E1E4E8] leading-relaxed font-sans">
                      {activeProject.caseStudy?.approach || activeProject.description}
                    </p>
                  </div>

                  {/* Tech Stack List */}
                  <div className="space-y-2 pt-2">
                    <div className="text-xs font-mono uppercase tracking-wider text-[#AEB4BC]">
                      Core Technologies &amp; Frameworks:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeProject.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded text-xs font-mono bg-[#050505] border border-[#E1E4E8]/20 text-[#FFFFFF]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Visual Frame */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="relative w-full h-64 sm:h-72 rounded-xl overflow-hidden border border-white/10 bg-[#050505] shadow-2xl group">
                    {activeProject.image ? (
                      <Image
                        src={activeProject.image}
                        alt={activeProject.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 450px"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col justify-center p-6 bg-gradient-to-br from-[#17191D] via-[#0B0C0E] to-[#050505] space-y-3">
                        <span className="inline-block w-fit px-2.5 py-0.5 rounded-full bg-[#E1E4E8] text-[#050505] text-[10px] font-mono font-bold uppercase tracking-widest">
                          {activeProject.isLatest ? "Latest Software Project" : activeProject.badge}
                        </span>
                        <div className="text-xl font-bold text-[#FFFFFF] font-sans">
                          {activeProject.title}
                        </div>
                        <p className="text-xs text-[#AEB4BC] font-sans leading-relaxed">
                          {activeProject.tagline}
                        </p>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-mono bg-[#17191D]/90 backdrop-blur-md px-3 py-1.5 rounded border border-white/10">
                      <span className="truncate text-[#FFFFFF]">{activeProject.title}</span>
                      <span className="text-[#FFFFFF] font-bold ml-2">VERIFIED</span>
                    </div>
                  </div>

                  {/* Quantitative Metrics Matrix */}
                  {activeProject.caseStudy?.metrics && (
                    <div className="grid grid-cols-2 gap-2">
                      {activeProject.caseStudy.metrics.slice(0, 4).map((m, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded bg-[#050505] border border-white/5 text-center"
                        >
                          <div className="text-base font-mono font-bold text-[#FFFFFF]">
                            {m.value}
                          </div>
                          <div className="text-[10px] font-mono text-[#AEB4BC]">{m.label}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ARCHITECTURE TAB */}
            {activeTab === "architecture" && (
              <div className="space-y-6">
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-[#FFFFFF] font-sans">
                    System Architecture &amp; Data Pipeline Topology
                  </h3>
                  <p className="text-xs text-[#AEB4BC] font-sans">
                    Serialization boundaries, state synchronizations, and service component connections.
                  </p>
                </div>

                {activeProject.caseStudy?.architectureDiagram ? (
                  <div className="p-6 rounded-xl bg-[#050505] border border-white/10 space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {activeProject.caseStudy.architectureDiagram.nodes.map((node, idx) => (
                        <div
                          key={node.id}
                          className="p-4 rounded border border-[#E1E4E8]/30 bg-[#17191D] space-y-2"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono font-bold text-[#E1E4E8] uppercase">
                              STAGE 0{idx + 1}
                            </span>
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-[#AEB4BC]">
                              {node.type}
                            </span>
                          </div>
                          <div className="text-xs font-bold text-[#FFFFFF] font-mono">
                            {node.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 rounded bg-[#17191D] border border-white/5 space-y-2">
                      <div className="text-xs font-mono uppercase tracking-wider text-[#E1E4E8]">
                        Data Pipeline Interconnects:
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {activeProject.caseStudy.architectureDiagram.connections.map((c, i) => (
                          <div
                            key={i}
                            className="px-3 py-1.5 rounded text-xs font-mono bg-[#050505] border border-white/10 text-[#E1E4E8] flex items-center gap-2"
                          >
                            <span className="text-[#FFFFFF]">{c.from}</span>
                            <span className="text-[#AEB4BC]">→ [{c.label}] →</span>
                            <span className="text-[#E1E4E8]">{c.to}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-6 rounded-xl bg-[#050505] border border-white/10 text-xs text-[#AEB4BC] font-mono">
                    Modular full-stack client-server architecture with decoupled controllers, transactional state stores, and REST endpoints.
                  </div>
                )}
              </div>
            )}

            {/* BENCHMARKS & TELEMETRY TAB (RECHARTS) */}
            {activeTab === "telemetry" && (
              <div className="space-y-6">
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-[#FFFFFF] font-sans">
                    Live Telemetry &amp; Quantitative Benchmarks
                  </h3>
                  <p className="text-xs text-[#AEB4BC] font-sans">
                    Empirical data observations, delivery delay sensitivity curves, or planetary distribution metrics.
                  </p>
                </div>

                {activeProject.id === "zomato-analytics" && (
                  <div className="p-5 rounded-xl bg-[#050505] border border-white/10 space-y-3">
                    <div className="text-xs font-mono text-[#FFFFFF] font-semibold">
                      Weather Impact on Delivery Time (Minutes) across Traffic Tiers (45K+ Sample)
                    </div>
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={ZOMATO_SAMPLE_DATA}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                          <XAxis dataKey="weather" stroke="#AEB4BC" fontSize={11} />
                          <YAxis stroke="#AEB4BC" fontSize={11} unit="m" />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "#17191D",
                              borderColor: "#E1E4E8",
                              borderRadius: "4px",
                              fontSize: "12px",
                            }}
                          />
                          <Bar dataKey="lowTraffic" fill="#E1E4E8" name="Low Traffic SLA" radius={[2, 2, 0, 0]} />
                          <Bar dataKey="jamTraffic" fill="#FFFFFF" name="Jam Traffic SLA" radius={[2, 2, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}

                {activeProject.id === "exoplanet-discovery" && (
                  <div className="p-5 rounded-xl bg-[#050505] border border-white/10 space-y-3">
                    <div className="text-xs font-mono text-[#FFFFFF] font-semibold">
                      Exoplanet Discoveries by Method Over Time (NASA Archive 5,000+ Planets)
                    </div>
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={EXOPLANET_SAMPLE_DATA}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                          <XAxis dataKey="year" stroke="#AEB4BC" fontSize={11} />
                          <YAxis stroke="#AEB4BC" fontSize={11} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "#17191D",
                              borderColor: "#FFFFFF",
                              borderRadius: "4px",
                              fontSize: "12px",
                            }}
                          />
                          <Area type="monotone" dataKey="transit" stroke="#E1E4E8" fill="#E1E4E8" fillOpacity={0.25} name="Transit Method" />
                          <Area type="monotone" dataKey="radialVelocity" stroke="#FFFFFF" fill="#FFFFFF" fillOpacity={0.2} name="Radial Velocity" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}

                {activeProject.id !== "zomato-analytics" && activeProject.id !== "exoplanet-discovery" && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {activeProject.caseStudy?.metrics.map((m, idx) => (
                      <div key={idx} className="p-5 rounded-xl bg-[#050505] border border-white/10 text-center space-y-1">
                        <div className="text-2xl font-bold font-mono text-[#FFFFFF]">{m.value}</div>
                        <div className="text-xs font-mono text-[#AEB4BC]">{m.label}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TRADE-OFFS & LEARNINGS TAB */}
            {activeTab === "tradeoffs" && (
              <div className="space-y-4">
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-[#FFFFFF] font-sans">
                    Engineering Challenges &amp; Technical Trade-Offs
                  </h3>
                  <p className="text-xs text-[#AEB4BC] font-sans">
                    Obstacles encountered, alternative approaches evaluated, and resulting architectural decisions.
                  </p>
                </div>

                <div className="space-y-3">
                  {activeProject.caseStudy?.keyLearnings.map((learning, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-[#050505] border border-white/5 flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#E1E4E8] mt-0.5 flex-shrink-0" />
                      <p className="text-xs sm:text-sm text-[#E1E4E8] leading-relaxed font-sans">
                        {learning}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Full Gallery Roster */}
        <section className="space-y-6 pt-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <div className="text-xs font-mono text-[#E1E4E8] uppercase tracking-widest">
                PRODUCTION ROSTER
              </div>
              <h3 className="text-2xl font-bold text-[#FFFFFF] mt-1 font-sans">
                Select Project To Inspect
              </h3>
            </div>
            <span className="text-xs font-mono text-[#AEB4BC]">
              {filteredProjects.length} Verified Artifacts
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((p) => {
              const isSelected = activeProject.id === p.id;
              return (
                <div
                  key={p.id}
                  onClick={() => {
                    setActiveProject(p);
                    const el = document.getElementById(p.id);
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`cursor-pointer rounded-xl border p-5 flex flex-col justify-between space-y-4 transition-all group ${
                    isSelected
                      ? "bg-[#17191D] border-[#E1E4E8] shadow-[0_0_25px_rgba(225,228,232,0.25)]"
                      : "bg-[#17191D] border-white/10 hover:border-[#E1E4E8]/40 hover:bg-[#17191D]"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="relative w-full h-44 rounded overflow-hidden border border-white/10 bg-[#050505]">
                      {p.image ? (
                        <Image
                          src={p.image}
                          alt={p.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 360px"
                          className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col justify-end p-4 bg-gradient-to-br from-[#17191D] via-[#0B0C0E] to-[#050505]">
                          <div className="text-base font-bold text-[#FFFFFF] font-sans">
                            {p.title.split("—")[0].trim()}
                          </div>
                          <div className="text-[11px] font-mono text-[#AEB4BC]">
                            {p.statusLabel || "Full-Stack Product"}
                          </div>
                        </div>
                      )}
                      <div className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-[#050505]/85 text-[#FFFFFF] border border-white/10">
                        {p.isLatest ? "Latest • Live" : p.badge}
                      </div>
                    </div>

                    <h4 className="text-base font-bold text-[#FFFFFF] group-hover:text-[#FFFFFF] transition-colors">
                      {p.title}
                    </h4>

                    <p className="text-xs text-[#AEB4BC] line-clamp-2 leading-relaxed font-sans">
                      {p.tagline}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {p.tech.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/[0.04] text-[#AEB4BC]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <span className="text-xs font-mono text-[#FFFFFF] font-semibold group-hover:translate-x-1 transition-transform">
                      {isSelected ? "Active ›" : "Inspect ›"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Modal Deep-Dive when requested */}
        <CaseStudyModal
          project={modalProject}
          onClose={() => setModalProject(null)}
        />
      </div>
    </GlobalShell>
  );
}
