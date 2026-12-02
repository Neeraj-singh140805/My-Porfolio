"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BarChart2,
  ExternalLink,
  Github,
} from "lucide-react";
import type { EngineeringBlueprint } from "./types";

interface EngineeringBlueprintViewProps {
  blueprint: EngineeringBlueprint;
  onButtonClickSound?: () => void;
}

export function EngineeringBlueprintView({
  blueprint,
  onButtonClickSound,
}: EngineeringBlueprintViewProps) {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [activeProjectId, setActiveProjectId] = useState(
    blueprint.practicalProjects[0]?.id || "swar"
  );

  const activeStage =
    blueprint.workflowStages[activeStageIndex] || blueprint.workflowStages[0];
  const activeProject =
    blueprint.practicalProjects.find((p) => p.id === activeProjectId) ||
    blueprint.practicalProjects[0];

  const handleSelectStage = (index: number) => {
    onButtonClickSound?.();
    setActiveStageIndex(index);
  };

  const handleSelectProject = (id: string) => {
    onButtonClickSound?.();
    setActiveProjectId(id);
  };

  return (
    <div className="space-y-12 sm:space-y-14">
      {/* ========================================================= */}
      {/* 01. INTERACTIVE ENGINEERING WORKFLOW (6 STAGES)           */}
      {/* ========================================================= */}
      <section aria-label="My Engineering Workflow" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-t border-[#454A50]/50 pt-6">
          <div className="space-y-1">
            <span className="block text-[12px] font-mono uppercase tracking-[0.22em] text-[#AEB4BC]">
              01 // MY ENGINEERING WORKFLOW
            </span>
            <h3 className="text-[22px] sm:text-[26px] font-bold font-sans text-[#FFFFFF] tracking-tight">
              Six-Stage System Execution Pipeline
            </h3>
          </div>
          <span className="text-[12px] font-mono text-[#AEB4BC]">
            Select any stage to inspect execution details
          </span>
        </div>

        {/* Connected Interactive Flow Nodes */}
        <div
          role="tablist"
          aria-label="Engineering Workflow Stages"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5"
        >
          {blueprint.workflowStages.map((stage, idx) => {
            const isSelected = idx === activeStageIndex;
            return (
              <button
                key={stage.step}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectStage(idx)}
                className={`p-3.5 rounded-xl border text-left transition-colors duration-200 motion-reduce:transition-none flex flex-col justify-between gap-2 ${
                  isSelected
                    ? "bg-[#E1E4E8] text-[#050505] border-[#FFFFFF] shadow-[0_8px_22px_rgba(225,228,232,0.16)]"
                    : "bg-[#17191D]/85 text-[#AEB4BC] border-[#454A50]/65 hover:border-[#E1E4E8]/60 hover:text-[#FFFFFF]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold tracking-widest">
                    {stage.step}
                  </span>
                  <ArrowRight
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isSelected ? "text-[#050505]" : "text-[#AEB4BC]/60"
                    }`}
                  />
                </div>
                <span className="text-[13px] font-mono font-semibold leading-snug">
                  {stage.flowNode}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Spotlight Panel */}
        {activeStage && (
          <div className="rounded-2xl border border-[#E1E4E8]/40 bg-gradient-to-br from-[#17191D]/95 via-[#0B0C0E] to-[#050505] p-6 sm:p-7 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#454A50]/50 pb-4">
              <div className="space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#AEB4BC]">
                  ACTIVE STAGE {activeStage.step} OF 06 • {activeStage.flowNode}
                </span>
                <h4 className="text-[20px] sm:text-[24px] font-bold font-sans text-[#FFFFFF] tracking-tight">
                  {activeStage.step} — {activeStage.title}
                </h4>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={activeStageIndex === 0}
                  onClick={() =>
                    handleSelectStage(Math.max(0, activeStageIndex - 1))
                  }
                  aria-label="Previous workflow stage"
                  className="px-3 py-1.5 rounded-full bg-[#17191D] border border-[#454A50] hover:border-[#E1E4E8] disabled:opacity-35 text-[#E1E4E8] font-mono text-[12px] inline-flex items-center gap-1.5 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  disabled={activeStageIndex === blueprint.workflowStages.length - 1}
                  onClick={() =>
                    handleSelectStage(
                      Math.min(
                        blueprint.workflowStages.length - 1,
                        activeStageIndex + 1
                      )
                    )
                  }
                  aria-label="Next workflow stage"
                  className="px-3 py-1.5 rounded-full bg-[#17191D] border border-[#454A50] hover:border-[#E1E4E8] disabled:opacity-35 text-[#E1E4E8] font-mono text-[12px] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Next</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {activeStage.points.map((point, pIdx) => (
                <li
                  key={pIdx}
                  className="p-4 rounded-xl bg-[#050505]/80 border border-[#454A50]/65 text-[15px] sm:text-[16px] text-[#E1E4E8] font-sans leading-relaxed flex items-start gap-2.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFFFFF] shrink-0 mt-2.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Complete 6-Stage Architectural Overview Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {blueprint.workflowStages.map((stage, idx) => {
            const isSelected = idx === activeStageIndex;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => handleSelectStage(idx)}
                className={`text-left rounded-2xl border p-5 sm:p-6 space-y-3 transition-colors duration-200 motion-reduce:transition-none flex flex-col justify-start ${
                  isSelected
                    ? "bg-[#17191D]/95 border-[#E1E4E8]/70"
                    : "bg-[#17191D]/55 border-[#454A50]/55 hover:border-[#AEB4BC]/70"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12px] font-mono uppercase tracking-[0.2em] text-[#AEB4BC]">
                    STAGE {stage.step}
                  </span>
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isSelected ? "bg-[#FFFFFF]" : "bg-[#454A50]"
                    }`}
                  />
                </div>
                <h4 className="text-[18px] sm:text-[19px] font-bold font-sans text-[#FFFFFF] tracking-tight">
                  {stage.step} — {stage.title}
                </h4>
                <div className="h-px w-full bg-gradient-to-r from-[#454A50]/80 to-transparent" />
                <ul className="space-y-1.5">
                  {stage.points.map((pt, i) => (
                    <li
                      key={i}
                      className="text-[14px] sm:text-[15px] text-[#E1E4E8]/90 font-sans font-light leading-relaxed flex items-start gap-2"
                    >
                      <span className="text-[#AEB4BC] font-mono text-[12px] mt-0.5">
                        —
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>
      </section>

      {/* ========================================================= */}
      {/* 02. ENGINEERING DOMAINS (FOUR SYSTEM LAYERS)              */}
      {/* ========================================================= */}
      <section aria-label="Engineering Domains" className="space-y-6 border-t border-[#454A50]/50 pt-8">
        <div className="space-y-1">
          <span className="block text-[12px] font-mono uppercase tracking-[0.22em] text-[#AEB4BC]">
            02 // ENGINEERING DOMAINS
          </span>
          <h3 className="text-[22px] sm:text-[26px] font-bold font-sans text-[#FFFFFF] tracking-tight">
            Core System Layers I Design &amp; Ship
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {blueprint.domains.map((domain) => (
            <article
              key={domain.title}
              className="rounded-2xl bg-[#17191D]/75 border border-[#454A50]/65 hover:border-[#E1E4E8]/55 transition-colors duration-200 motion-reduce:transition-none p-6 sm:p-7 space-y-4"
            >
              <div className="space-y-1">
                <span className="block text-[11px] font-mono uppercase tracking-[0.2em] text-[#AEB4BC]">
                  {domain.layer}
                </span>
                <h4 className="text-[20px] sm:text-[22px] font-bold font-sans text-[#FFFFFF] tracking-tight">
                  {domain.title}
                </h4>
              </div>
              <div className="h-px w-full bg-gradient-to-r from-[#454A50]/85 via-[#454A50]/35 to-transparent" />
              <div className="flex flex-wrap gap-2">
                {domain.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 rounded-xl bg-[#050505]/85 border border-[#454A50]/75 text-[14px] font-mono text-[#E1E4E8]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ========================================================= */}
      {/* 03. ENGINEERING IN PRACTICE — REAL PROJECTS               */}
      {/* ========================================================= */}
      <section
        aria-label="Engineering in Practice"
        className="space-y-6 border-t border-[#454A50]/50 pt-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <span className="block text-[12px] font-mono uppercase tracking-[0.22em] text-[#AEB4BC]">
              03 // ENGINEERING IN PRACTICE
            </span>
            <h3 className="text-[22px] sm:text-[26px] font-bold font-sans text-[#FFFFFF] tracking-tight">
              Real Projects, Technical Decisions &amp; System Flows
            </h3>
          </div>
          <span className="text-[12px] font-mono text-[#AEB4BC]">
            6 Documented Systems &amp; Studies
          </span>
        </div>

        {/* Project Selector */}
        <div
          role="tablist"
          aria-label="Real Projects Engineering Breakdown"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5"
        >
          {blueprint.practicalProjects.map((proj, idx) => {
            const isSelected = proj.id === activeProject?.id;
            return (
              <button
                key={proj.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectProject(proj.id)}
                className={`p-3.5 rounded-xl border text-left transition-colors duration-200 motion-reduce:transition-none ${
                  isSelected
                    ? "bg-[#E1E4E8] text-[#050505] border-[#FFFFFF] shadow-[0_8px_22px_rgba(225,228,232,0.16)]"
                    : "bg-[#17191D]/80 text-[#AEB4BC] border-[#454A50]/65 hover:border-[#E1E4E8]/60 hover:text-[#FFFFFF]"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[11px] font-mono opacity-75">
                    0{idx + 1}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider ${
                      isSelected
                        ? "bg-[#050505] text-[#FFFFFF]"
                        : "bg-[#050505]/75 text-[#AEB4BC] border border-[#454A50]/65"
                    }`}
                  >
                    {proj.discipline}
                  </span>
                </div>
                <div className="text-[14px] sm:text-[15px] font-bold font-sans truncate">
                  {proj.name}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Project Engineering Breakdown */}
        {activeProject && (
          <div className="rounded-2xl border border-[#454A50]/75 bg-[#0A0B0D]/95 p-6 sm:p-8 space-y-7">
            {/* Project Header + Verified Links */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 border-b border-[#454A50]/50 pb-6">
              <div className="space-y-1.5">
                <span className="block text-[11px] font-mono uppercase tracking-[0.2em] text-[#AEB4BC]">
                  {activeProject.discipline}
                </span>
                <h4 className="text-[24px] sm:text-[28px] font-black font-sans text-[#FFFFFF] tracking-tight">
                  {activeProject.name}
                </h4>
                <p className="text-[15px] sm:text-[16px] text-[#E1E4E8]/90 font-sans font-light">
                  {activeProject.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => onButtonClickSound?.()}
                    className="px-4 py-2.5 rounded-full bg-gradient-to-r from-[#E1E4E8] to-[#FFFFFF] text-[#050505] font-mono text-[12px] font-bold uppercase tracking-wider inline-flex items-center gap-2 hover:brightness-105 transition-all"
                  >
                    <span>VIEW LIVE PROJECT</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => onButtonClickSound?.()}
                    className="px-4 py-2.5 rounded-full bg-[#17191D] border border-[#454A50] hover:border-[#E1E4E8] text-[#E1E4E8] hover:text-[#FFFFFF] font-mono text-[12px] uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
                  >
                    <Github className="w-4 h-4 text-[#AEB4BC]" />
                    <span>EXPLORE SOURCE CODE</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#AEB4BC]" />
                  </a>
                )}
                {activeProject.tableauUrl && (
                  <a
                    href={activeProject.tableauUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => onButtonClickSound?.()}
                    className="px-4 py-2.5 rounded-full bg-[#17191D] border border-[#454A50] hover:border-[#E1E4E8] text-[#E1E4E8] hover:text-[#FFFFFF] font-mono text-[12px] uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
                  >
                    <BarChart2 className="w-4 h-4 text-[#AEB4BC]" />
                    <span>View Tableau Dashboard</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#AEB4BC]" />
                  </a>
                )}
              </div>
            </div>

            {/* Interactive System Flow Visualization */}
            <div className="space-y-3">
              <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#AEB4BC]">
                SYSTEM ARCHITECTURE &amp; DATA FLOW
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {activeProject.architectureFlow.map((node, nIdx) => (
                  <React.Fragment key={node}>
                    <div className="px-4 py-2.5 rounded-xl bg-[#17191D] border border-[#454A50]/80 text-[13px] sm:text-[14px] font-mono text-[#FFFFFF]">
                      <span className="text-[#AEB4BC] mr-2">0{nIdx + 1}</span>
                      {node}
                    </div>
                    {nIdx < activeProject.architectureFlow.length - 1 && (
                      <ArrowRight
                        aria-hidden="true"
                        className="w-4 h-4 text-[#AEB4BC] shrink-0"
                      />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* 5-Part Verified Engineering Analysis */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="p-5 rounded-xl bg-[#17191D]/65 border border-[#454A50]/55 space-y-2">
                <h5 className="text-[13px] font-mono uppercase tracking-[0.18em] text-[#FFFFFF]">
                  The Problem Being Addressed
                </h5>
                <p className="text-[15px] sm:text-[16px] text-[#E1E4E8] font-sans font-light leading-relaxed">
                  {activeProject.problem}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#17191D]/65 border border-[#454A50]/55 space-y-2">
                <h5 className="text-[13px] font-mono uppercase tracking-[0.18em] text-[#FFFFFF]">
                  The Engineering Approach
                </h5>
                <p className="text-[15px] sm:text-[16px] text-[#E1E4E8] font-sans font-light leading-relaxed">
                  {activeProject.approach}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#17191D]/65 border border-[#454A50]/55 space-y-2">
                <h5 className="text-[13px] font-mono uppercase tracking-[0.18em] text-[#FFFFFF]">
                  Important Technical Decisions
                </h5>
                <p className="text-[15px] sm:text-[16px] text-[#E1E4E8] font-sans font-light leading-relaxed">
                  {activeProject.decisions}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#17191D]/65 border border-[#454A50]/55 space-y-2">
                <h5 className="text-[13px] font-mono uppercase tracking-[0.18em] text-[#FFFFFF]">
                  What I Implemented
                </h5>
                <p className="text-[15px] sm:text-[16px] text-[#E1E4E8] font-sans font-light leading-relaxed">
                  {activeProject.implemented}
                </p>
              </div>

              <div className="md:col-span-2 p-5 rounded-xl bg-[#17191D]/85 border border-[#E1E4E8]/35 space-y-2">
                <h5 className="text-[13px] font-mono uppercase tracking-[0.18em] text-[#FFFFFF]">
                  What I Learned
                </h5>
                <p className="text-[15px] sm:text-[16px] text-[#E1E4E8] font-sans font-light leading-relaxed">
                  {activeProject.learned}
                </p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ========================================================= */}
      {/* 04. MY ENGINEERING PRINCIPLES                             */}
      {/* ========================================================= */}
      <section
        aria-label="My Engineering Principles"
        className="space-y-6 border-t border-[#454A50]/50 pt-8"
      >
        <div className="space-y-1">
          <span className="block text-[12px] font-mono uppercase tracking-[0.22em] text-[#AEB4BC]">
            04 // ENGINEERING PRINCIPLES
          </span>
          <h3 className="text-[22px] sm:text-[26px] font-bold font-sans text-[#FFFFFF] tracking-tight">
            Core Disciplines That Guide Every Build
          </h3>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {blueprint.principles.map((principle, idx) => (
            <li
              key={principle}
              className={`rounded-xl border border-[#454A50]/65 bg-[#17191D]/65 p-5 flex items-start gap-4 ${
                idx === blueprint.principles.length - 1 ? "md:col-span-2" : ""
              }`}
            >
              <span className="text-[15px] font-mono font-bold text-[#AEB4BC] shrink-0 pt-0.5">
                0{idx + 1}
              </span>
              <p className="text-[16px] sm:text-[17px] font-sans text-[#FFFFFF] leading-snug">
                {principle}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
