"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { FolderGit2, ExternalLink, ArrowRight, Sparkles, BarChart2, Cpu, Eye, Github } from "lucide-react";
import { PROJECTS_DATA, Project, ProjectDiscipline } from "@/data/portfolioData";
import { CaseStudyModal } from "./CaseStudyModal";
import { soundFx } from "@/lib/sounds";

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectDiscipline>("software-development");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [spotlitProjectIds, setSpotlitProjectIds] = useState<string[]>([]);

  // Listen to skill constellation highlight events
  useEffect(() => {
    const handleHighlight = (e: any) => {
      if (e.detail?.projectIds) {
        setSpotlitProjectIds(e.detail.projectIds);
      }
    };

    window.addEventListener("highlight-projects", handleHighlight);
    return () => window.removeEventListener("highlight-projects", handleHighlight);
  }, []);

  const categories: Array<{ id: ProjectDiscipline; label: string }> = [
    { id: "software-development", label: "SOFTWARE DEVELOPMENT" },
    { id: "data-analytics", label: "DATA ANALYTICS" },
  ];

  const filteredProjects = PROJECTS_DATA.filter((p) => p.discipline === activeCategory);

  const handleCardHover = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("neural-fire"));
    }
  };

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 relative z-10">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border border-[#454A50] bg-[#17191D] text-[#E1E4E8]">
              <FolderGit2 className="w-3.5 h-3.5 text-[#FFFFFF]" />
              <span>02 // PRODUCTION WORK &amp; CASE STUDIES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Featured <span className="text-[#E1E4E8]">Engineering Work</span>
            </h2>
            <p className="text-sm text-white/60 max-w-xl">
              From analyzing 45,000+ delivery records to streaming web architectures and interactive AI prototypes.
            </p>
          </div>

          {/* Two-Category Selector */}
          <div className="flex items-center gap-2 p-1.5 rounded-xl bg-[#17191D] border border-[#454A50]/60 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  soundFx.playClick();
                  setActiveCategory(cat.id);
                }}
                className={`px-4 py-2 rounded-lg text-xs font-mono tracking-wider transition-all ${
                  activeCategory === cat.id
                    ? "bg-[#E1E4E8] text-[#050505] font-bold shadow-[0_4px_14px_rgba(225,228,232,0.2)]"
                    : "text-[#AEB4BC] hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => {
            const isSpotlit = spotlitProjectIds.includes(project.id);

            return (
              <div
                key={project.id}
                onMouseEnter={handleCardHover}
                onClick={() => {
                  soundFx.playClick();
                  setSelectedProject(project);
                }}
                className={`group rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden flex flex-col justify-between backdrop-blur-xl ${
                  isSpotlit
                    ? "border-[#FFFFFF] ring-2 ring-[#E1E4E8]/35 bg-[#17191D] scale-[1.01]"
                    : project.isLatest
                    ? "border-[#E1E4E8]/55 bg-[#17191D]/90 hover:border-[#FFFFFF]"
                    : "border-[#454A50]/60 bg-[#0A0B0D]/90 hover:border-[#E1E4E8]/60 hover:bg-[#17191D]"
                }`}
              >
                {/* Project Image Preview / Banner */}
                <div className="relative h-52 w-full overflow-hidden bg-[#050505] border-b border-white/10">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col justify-end p-5 bg-gradient-to-br from-[#17191D] via-[#0B0C0E] to-[#050505]">
                      <div className="text-lg font-bold text-[#FFFFFF] font-sans">
                        {project.title}
                      </div>
                      <div className="text-xs font-mono text-[#AEB4BC] mt-1">
                        {project.statusLabel || "Full-Stack Software Product"}
                      </div>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/30 to-transparent" />

                  {/* Badge */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-[#050505]/85 backdrop-blur-md text-[#FFFFFF] border border-[#454A50]">
                      {project.isLatest ? "Latest • Live" : project.badge}
                    </span>
                    {project.hasInteractiveChart && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#17191D]/90 text-[#E1E4E8] border border-[#454A50] flex items-center gap-1">
                        <BarChart2 className="w-3 h-3" /> Data Charts
                      </span>
                    )}
                  </div>

                  {/* Quick Case Study Button Overlay */}
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="px-2.5 py-1 rounded-full bg-[#17191D]/90 backdrop-blur-md border border-[#E1E4E8]/40 text-[11px] font-mono text-[#FFFFFF] flex items-center gap-1 shadow-lg">
                      <Eye className="w-3 h-3" /> Read Case Study
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white group-hover:text-[#E1E4E8] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-[#E1E4E8]/85 font-mono line-clamp-1">
                      {project.tagline}
                    </p>
                    <p className="text-xs text-[#AEB4BC] leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech stack tags */}
                  <div className="pt-2 flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-white/[0.04] border border-white/5 text-white/70"
                      >
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className="px-1.5 py-0.5 rounded-md text-[10px] font-mono text-white/40">
                        +{project.tech.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Direct Project Links */}
                  {(project.liveUrl || project.githubUrl || project.tableauUrl) && (
                    <div
                      className="flex flex-wrap items-center gap-2 pt-1"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-full bg-[#E1E4E8] text-[#050505] hover:bg-[#FFFFFF] text-[11px] font-mono font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
                        >
                          <span>VIEW LIVE PROJECT</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-full bg-[#17191D] border border-[#454A50] hover:border-[#E1E4E8] text-[#E1E4E8] hover:text-white text-[11px] font-mono uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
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
                          className="px-3 py-1.5 rounded-full bg-[#17191D] border border-[#454A50] hover:border-[#E1E4E8] text-[#E1E4E8] hover:text-white text-[11px] font-mono uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
                        >
                          <BarChart2 className="w-3 h-3" />
                          <span>Tableau BI</span>
                          <ExternalLink className="w-3 h-3 text-[#AEB4BC]" />
                        </a>
                      )}
                    </div>
                  )}

                  {/* Bottom Footer Action */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                    <span className="text-white/40 flex items-center gap-1">
                      {project.caseStudy.metrics[0]?.label}:{" "}
                      <strong className="text-white">{project.caseStudy.metrics[0]?.value}</strong>
                    </span>
                    <span className="text-[#E1E4E8] flex items-center gap-1 group-hover:translate-x-1 transition-transform font-semibold">
                      Explore Case Study <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal */}
        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
}
