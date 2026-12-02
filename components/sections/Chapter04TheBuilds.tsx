"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  FolderGit2,
  ExternalLink,
  Github,
  Layers,
  BarChart2,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ArrowDown,
  Eye,
} from "lucide-react";
import { PROJECTS_DATA, Project } from "@/data/portfolioData";
import { CaseStudyModal } from "./CaseStudyModal";
import { soundFx } from "@/lib/sounds";
import { useChapter } from "@/lib/chapterContext";

export function Chapter04TheBuilds() {
  const { goToChapter } = useChapter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Take the primary 4 featured projects for the cinematic full-screen horizontal experience
  const featuredProjects = PROJECTS_DATA.slice(0, 4);

  const handleNext = () => {
    soundFx.playClick();
    setCurrentIndex((prev) => Math.min(prev + 1, featuredProjects.length - 1));
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("neural-fire"));
    }
  };

  const handlePrev = () => {
    soundFx.playClick();
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("neural-fire"));
    }
  };

  // Keyboard navigation for desktop horizontal track
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement;
      const isInput = activeEl?.tagName === "INPUT" || activeEl?.tagName === "TEXTAREA";
      if (isInput) return;

      if (e.key === "ArrowRight") {
        setCurrentIndex((prev) => Math.min(prev + 1, featuredProjects.length - 1));
      } else if (e.key === "ArrowLeft") {
        setCurrentIndex((prev) => Math.max(prev - 1, 0));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [featuredProjects.length]);

  return (
    <section
      id="chapter-04"
      className="relative min-h-screen py-24 px-4 sm:px-8 z-10 overflow-hidden flex flex-col justify-center"
    >
      <div className="max-w-7xl mx-auto w-full space-y-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-white/10 pb-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono border border-cyan-500/30 bg-cyan-950/20 text-cyan-300">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              <span>CHAPTER 04 // THE BUILDS</span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white font-display">
              Cinematic <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">Case Studies</span>
            </h2>
            <p className="text-sm text-white/50 max-w-xl font-mono">
              From 45K+ operational delivery logs to NASA observational bias studies and streaming platforms.
            </p>
          </div>

          {/* Desktop Horizontal Storyteller Controls */}
          <div className="hidden md:flex items-center gap-3">
            <span className="text-xs font-mono text-white/40">
              {String(currentIndex + 1).padStart(2, "0")} / {String(featuredProjects.length).padStart(2, "0")}
            </span>

            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/[0.03] border border-white/10">
              <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="p-2 rounded-lg text-white/70 hover:text-white disabled:opacity-20 hover:bg-white/5 transition-all"
                title="Previous Build (ArrowLeft)"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                disabled={currentIndex === featuredProjects.length - 1}
                className="p-2 rounded-lg text-white/70 hover:text-white disabled:opacity-20 hover:bg-white/5 transition-all"
                title="Next Build (ArrowRight)"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Pinned Horizontal Track View */}
        <div className="hidden md:block relative overflow-hidden w-full">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{
              transform: `translateX(-${currentIndex * 100}%)`,
            }}
          >
            {featuredProjects.map((project, idx) => (
              <div
                key={project.id}
                className="w-full flex-shrink-0 px-2"
                style={{ width: "100%" }}
              >
                <div className="rounded-3xl border border-white/10 bg-[#080B14]/85 backdrop-blur-2xl p-8 lg:p-10 shadow-2xl grid grid-cols-12 gap-8 items-center">
                  {/* Left Column: Story, Problem & Verified Metrics (7 cols) */}
                  <div className="col-span-7 space-y-6">
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                        {project.badge}
                      </span>
                      {project.hasInteractiveChart && (
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-mono bg-violet-950/80 text-violet-300 border border-violet-500/30 flex items-center gap-1">
                          <BarChart2 className="w-3 h-3" /> Native Recharts Data
                        </span>
                      )}
                      <span className="text-xs font-mono text-white/30 ml-auto">
                        BUILD 0{idx + 1}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-2xl lg:text-3xl font-extrabold text-white font-display">
                        {project.title}
                      </h3>
                      <p className="text-sm font-mono text-cyan-400">
                        {project.tagline}
                      </p>
                    </div>

                    {/* Problem Statement Box */}
                    <div className="p-4 rounded-xl border border-white/5 bg-white/[0.02] space-y-1.5">
                      <div className="text-[11px] font-mono text-rose-300 uppercase tracking-wider flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5" /> Core Bottleneck / Problem
                      </div>
                      <p className="text-xs text-white/80 leading-relaxed font-sans">
                        {project.caseStudy.problem}
                      </p>
                    </div>

                    {/* Key Verified Metrics Grid */}
                    <div className="grid grid-cols-3 gap-3">
                      {project.caseStudy.metrics.slice(0, 3).map((metric, mIdx) => (
                        <div
                          key={mIdx}
                          className="p-3 rounded-xl border border-white/5 bg-white/[0.015]"
                        >
                          <div className="text-lg font-bold font-mono text-white">
                            {metric.value}
                          </div>
                          <div className="text-[10px] font-mono text-white/40 mt-0.5">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-0.5 rounded-lg text-[10px] font-mono bg-white/[0.04] border border-white/5 text-white/70"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-2 flex items-center gap-3">
                      <button
                        onClick={() => {
                          soundFx.playClick();
                          setSelectedProject(project);
                        }}
                        className="px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)] flex items-center gap-2"
                      >
                        <Eye className="w-4 h-4" />
                        <span>Open Deep-Dive Case Study</span>
                      </button>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2.5 rounded-xl text-xs font-mono border border-white/10 bg-white/5 hover:bg-white/10 text-white flex items-center gap-2 transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </a>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2.5 rounded-xl text-xs font-mono border border-cyan-400/30 bg-cyan-950/30 hover:bg-cyan-900/40 text-cyan-200 flex items-center gap-2 transition-colors"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {project.tableauUrl && (
                        <a
                          href={project.tableauUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2.5 rounded-xl text-xs font-mono border border-violet-400/30 bg-violet-950/30 hover:bg-violet-900/40 text-violet-200 flex items-center gap-2 transition-colors"
                        >
                          <span>Tableau Viz</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right Column: Device Frame & Parallax Screenshot Preview (5 cols) */}
                  <div className="col-span-5 relative group cursor-pointer" onClick={() => setSelectedProject(project)}>
                    <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-black/60 shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]">
                      {/* Browser Frame Title Bar */}
                      <div className="px-4 py-2.5 bg-black/80 border-b border-white/10 flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                        </div>
                        <span className="text-[10px] font-mono text-white/40">
                          {project.id}.production.sh
                        </span>
                      </div>

                      {/* Real Project Image */}
                      <div className="relative h-72 lg:h-80 w-full overflow-hidden bg-black/40">
                        {project.image ? (
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col justify-center p-6 bg-gradient-to-br from-[#17191D] to-[#050505]">
                            <div className="text-xl font-bold text-white">{project.title}</div>
                            <div className="text-xs font-mono text-[#AEB4BC] mt-1">
                              {project.statusLabel || project.badge}
                            </div>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-mono text-white/70">
                          <span className="bg-black/80 backdrop-blur-md px-2 py-1 rounded border border-white/10 text-[10px]">
                            Click to expand full architecture
                          </span>
                          <span className="text-cyan-400 flex items-center gap-1 font-semibold">
                            Case Study <ChevronRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 pt-6">
            {featuredProjects.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  soundFx.playClick();
                  setCurrentIndex(i);
                }}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  currentIndex === i ? "w-8 bg-cyan-400 shadow-[0_0_8px_#22d3ee]" : "w-2 bg-white/20 hover:bg-white/50"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Mobile View: Vertically Stacked Project Stories */}
        <div className="md:hidden space-y-8">
          {featuredProjects.map((project, idx) => (
            <div
              key={project.id}
              className="rounded-2xl border border-white/10 bg-[#080B14]/90 backdrop-blur-xl p-5 space-y-4 shadow-xl"
            >
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                  {project.badge}
                </span>
                <span className="text-xs font-mono text-white/30">
                  0{idx + 1} / 0{featuredProjects.length}
                </span>
              </div>

              {/* Mobile Image */}
              <div
                onClick={() => setSelectedProject(project)}
                className="relative h-48 w-full rounded-xl overflow-hidden border border-white/10 cursor-pointer bg-[#050505]"
              >
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col justify-center p-4 bg-gradient-to-br from-[#17191D] to-[#050505]">
                    <div className="text-base font-bold text-white">{project.title}</div>
                    <div className="text-[11px] font-mono text-[#AEB4BC] mt-1">
                      {project.statusLabel || project.badge}
                    </div>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-cyan-300">
                  Tap to view case study
                </div>
              </div>

              <div className="space-y-1">
                <h3 className="text-lg font-bold text-white">{project.title}</h3>
                <p className="text-xs font-mono text-cyan-400">{project.tagline}</p>
              </div>

              {/* Problem statement */}
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-white/70">
                <strong className="text-white block mb-0.5">Problem:</strong>
                {project.caseStudy.problem}
              </div>

              {/* Quick Metrics */}
              <div className="grid grid-cols-2 gap-2 text-center">
                {project.caseStudy.metrics.slice(0, 2).map((m, mI) => (
                  <div key={mI} className="p-2 rounded bg-white/[0.02] border border-white/5">
                    <div className="text-sm font-bold font-mono text-white">{m.value}</div>
                    <div className="text-[10px] font-mono text-white/40">{m.label}</div>
                  </div>
                ))}
              </div>

              {/* Action */}
              <button
                onClick={() => {
                  soundFx.playClick();
                  setSelectedProject(project);
                }}
                className="w-full py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-white flex items-center justify-center gap-1.5"
              >
                <Eye className="w-4 h-4" />
                <span>Open Detailed Case Study</span>
              </button>
            </div>
          ))}
        </div>

        {/* Case Study Full Modal Dialog */}
        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        {/* Down Indicator to Chapter 05 */}
        <div className="flex justify-center pt-6">
          <button
            onClick={() => {
              soundFx.playClick();
              goToChapter("chapter-05");
            }}
            className="flex flex-col items-center gap-1 text-white/30 hover:text-white/70 transition-colors group cursor-pointer"
            aria-label="Scroll to Chapter 05"
          >
            <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase group-hover:text-cyan-300">
              05 The AI Lab
            </span>
            <ArrowDown className="w-4 h-4 text-cyan-400 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
}
