"use client";

import React from "react";
import Link from "next/link";
import { useCity, DISTRICTS } from "@/lib/cityContext";
import { soundFx } from "@/lib/sounds";
import {
  FolderGit2,
  Cpu,
  Wrench,
  Building2,
  Send,
  ArrowRight,
  Sparkles,
  Maximize2,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { PROJECTS_DATA, PERSONAL_INFO } from "@/data/portfolioData";

interface DistrictHudOverlayProps {
  onOpenProjectCaseStudy: (projectId: string) => void;
  onOpenAiGuide: () => void;
  onOpenResearchWorkspace?: (workspaceId?: string) => void;
  onOpenWorkshop?: (workstationId?: string) => void;
  onOpenOriginTower?: () => void;
  onOpenConnectionHub?: () => void;
}

export function DistrictHudOverlay({
  onOpenProjectCaseStudy,
  onOpenAiGuide,
  onOpenResearchWorkspace,
  onOpenWorkshop,
  onOpenOriginTower,
  onOpenConnectionHub,
}: DistrictHudOverlayProps) {
  const { activeDistrict, goToDistrict, selectBuilding, selectedBuilding } = useCity();
  const district = DISTRICTS[activeDistrict];

  if (activeDistrict === "overview") return null;

  return (
    <aside className="fixed bottom-6 right-6 z-30 max-w-sm w-full hidden md:block pointer-events-auto">
      <div className="rounded-3xl border border-white/10 bg-[#060a14]/90 backdrop-blur-2xl p-5 shadow-2xl space-y-4 animate-in slide-in-from-bottom-3 duration-300">
        {/* District Header */}
        <div className="flex items-start justify-between border-b border-white/10 pb-3">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
              <span className="text-[10px] font-mono text-cyan-400 tracking-wider font-semibold">
                {district.code}
              </span>
            </div>
            <h3 className="text-lg font-bold text-white font-display">
              {district.name}
            </h3>
            <p className="text-xs text-white/60 font-sans">{district.tagline}</p>
          </div>

          <button
            onClick={() => goToDistrict("overview")}
            className="text-[10px] font-mono text-white/40 hover:text-white px-2 py-1 rounded border border-white/10 hover:border-white/20 transition-colors"
          >
            Overview
          </button>
        </div>

        {/* District Specific Content */}
        {activeDistrict === "projects" && (
          <div className="space-y-2">
            <div className="text-[10px] font-mono text-white/40 uppercase tracking-wider">
              Landmark Project Buildings:
            </div>
            <div className="grid grid-cols-1 gap-1.5">
              {PROJECTS_DATA.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    selectBuilding(p.id);
                    onOpenProjectCaseStudy(p.id);
                  }}
                  className={`p-2.5 rounded-xl border text-left flex items-center justify-between group transition-all ${
                    selectedBuilding === p.id
                      ? "bg-cyan-500/15 border-cyan-400 text-white"
                      : "bg-white/[0.02] border-white/10 text-white/70 hover:bg-white/[0.05] hover:border-cyan-400/40"
                  }`}
                >
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-cyan-300">
                      {p.title}
                    </div>
                    <div className="text-[10px] font-mono text-white/40">
                      {p.category} • {p.badge}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-white/30 group-hover:text-cyan-400 transition-colors" />
                </button>
              ))}
            </div>

            <Link
              href="/projects"
              onClick={() => soundFx.playClick()}
              className="w-full py-2 rounded-xl text-[11px] font-mono border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/10 flex items-center justify-center gap-1.5 transition-all text-center"
            >
              <span>Visit Full Projects Laboratory</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        {activeDistrict === "research" && (
          <div className="space-y-3">
            <div className="text-[10px] font-mono text-white/40 uppercase tracking-wider">
              Active Neural Workspaces:
            </div>
            <div className="p-3 rounded-xl bg-purple-950/20 border border-purple-500/30 text-xs text-purple-200 space-y-1">
              <div className="font-bold text-purple-300 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5" />
                <span>RAG Retrieval & Attention Lab</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                Explore interactive token visualizers, sentiment matrices, and loss convergence curves.
              </p>
            </div>
            <button
              onClick={() => {
                if (onOpenResearchWorkspace) onOpenResearchWorkspace();
                else document.getElementById("chapter-05")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full py-2.5 rounded-xl text-xs font-mono font-semibold bg-purple-500/20 hover:bg-purple-500/30 border border-purple-400/40 text-purple-200 flex items-center justify-center gap-2 transition-all"
            >
              <span>Launch AI Lab Experiments</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <Link
              href="/ai-ml"
              onClick={() => soundFx.playClick()}
              className="w-full py-2 rounded-xl text-[11px] font-mono border border-purple-500/30 text-purple-300 hover:bg-purple-500/10 flex items-center justify-center gap-1.5 transition-all text-center"
            >
              <span>Visit Neural Intelligence Page</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        {activeDistrict === "workshop" && (
          <div className="space-y-3">
            <div className="text-[10px] font-mono text-white/40 uppercase tracking-wider">
              Core Technical Stacks:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                "Python",
                "PyTorch",
                "Next.js",
                "React",
                "TypeScript",
                "Node/Express",
                "MongoDB",
                "Tableau",
                "Three.js",
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-1 rounded-md text-[10px] font-mono bg-cyan-950/30 border border-cyan-500/20 text-cyan-300"
                >
                  {tech}
                </span>
              ))}
            </div>
            <button
              onClick={() => {
                if (onOpenWorkshop) onOpenWorkshop();
                else document.getElementById("chapter-03")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full py-2 rounded-xl text-xs font-mono border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/10 flex items-center justify-center gap-2 transition-all"
            >
              <span>Launch Engineering Workstations</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <Link
              href="/software-engineering"
              onClick={() => soundFx.playClick()}
              className="w-full py-2 rounded-xl text-[11px] font-mono border border-teal-500/30 text-teal-300 hover:bg-teal-500/10 flex items-center justify-center gap-1.5 transition-all text-center"
            >
              <span>Visit The Engineering Core Page</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        {activeDistrict === "origin" && (
          <div className="space-y-3">
            <div className="text-[10px] font-mono text-white/40 uppercase tracking-wider">
              Verified Milestones:
            </div>
            <div className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between p-2 rounded-lg bg-white/[0.02] border border-white/5">
                <span className="text-white/60">LeetCode Solved:</span>
                <span className="font-mono text-cyan-300 font-bold">159+ Problems</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-white/[0.02] border border-white/5">
                <span className="text-white/60">Newton School CS & AI:</span>
                <span className="font-mono text-blue-300 font-bold">2024–2028</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-white/[0.02] border border-white/5">
                <span className="text-white/60">Software Projects:</span>
                <span className="font-mono text-emerald-300 font-bold">17+ Builds</span>
              </div>
            </div>
            <button
              onClick={() => {
                if (onOpenOriginTower) onOpenOriginTower();
                else document.getElementById("chapter-06")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full py-2 rounded-xl text-xs font-mono border border-blue-500/30 text-blue-300 hover:bg-blue-500/10 flex items-center justify-center gap-2 transition-all"
            >
              <span>Ascend Origin Tower (5 Floors)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <Link
              href="/about"
              onClick={() => soundFx.playClick()}
              className="w-full py-2 rounded-xl text-[11px] font-mono border border-blue-500/30 text-blue-300 hover:bg-blue-500/10 flex items-center justify-center gap-1.5 transition-all text-center"
            >
              <span>Visit Cinematic Story Page</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        {activeDistrict === "connection" && (
          <div className="space-y-3">
            <div className="text-[10px] font-mono text-white/40 uppercase tracking-wider">
              Direct Transmission:
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-sans">
              Ready to deploy immediate engineering impact for AI and internship roles.
            </p>
            <button
              onClick={() => {
                if (onOpenConnectionHub) onOpenConnectionHub();
                else document.getElementById("chapter-08")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full py-2.5 rounded-xl text-xs font-mono font-bold bg-amber-400 text-black hover:bg-amber-300 flex items-center justify-center gap-2 transition-all"
            >
              <span>Open Comms Station</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <Link
              href="/contact"
              onClick={() => soundFx.playClick()}
              className="w-full py-2 rounded-xl text-[11px] font-mono border border-amber-500/30 text-amber-300 hover:bg-amber-500/10 flex items-center justify-center gap-1.5 transition-all text-center"
            >
              <span>Visit Dedicated Terminal Page</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>
    </aside>
  );
}
