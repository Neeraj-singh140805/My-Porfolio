"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ExternalLink, Github, Sparkles, Activity, Layers, Disc } from "lucide-react";
import { PROJECTS_DATA } from "@/data/portfolioData";

interface ProjectTabletProps {
  id: string;
  title: string;
  category: string;
  tagline: string;
  image: string;
  glowColor: string;
  accentBorder: string;
  accentBg: string;
  metrics: { label: string; value: string }[];
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  index: number;
}

export function HolographicProjectsShowcase() {
  const [activeProject, setActiveProject] = useState<string | null>(null);

  // 4 curated flagship projects matching the exact 4 mockup tablets
  const tablets: ProjectTabletProps[] = [
    {
      id: "zomato-analytics",
      title: "Zomato",
      category: "Delivery Analytics",
      tagline: "High-throughput delivery analytics processing 45,000+ orders with real-time geospatial dispatch telemetry.",
      image: "/projects/zomato.png",
      glowColor: "rgba(239, 68, 68, 0.45)",
      accentBorder: "border-red-500/50 hover:border-red-400",
      accentBg: "from-red-950/40 via-red-900/10 to-transparent",
      metrics: [
        { label: "Orders Streamed", value: "45,000+" },
        { label: "Query Latency", value: "< 24ms" },
      ],
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Recharts"],
      githubUrl: "https://github.com/neerajsingh22",
      liveUrl: "https://zomato-analytics-dashboard.vercel.app",
      index: 1,
    },
    {
      id: "nasa-exoplanet",
      title: "NASA",
      category: "Exoplanets Analysis",
      tagline: "Orbital astrophysical dashboard classifying 5,000+ candidate exoplanets using Kepler & TESS transit light curves.",
      image: "/projects/nasa.png",
      glowColor: "rgba(59, 130, 246, 0.5)",
      accentBorder: "border-blue-500/50 hover:border-blue-400",
      accentBg: "from-blue-950/40 via-blue-900/10 to-transparent",
      metrics: [
        { label: "Exoplanets Cataloged", value: "5,000+" },
        { label: "Transit Curves", value: "Real-time" },
      ],
      tech: ["Python", "TensorFlow", "React", "D3.js"],
      githubUrl: "https://github.com/neerajsingh22",
      liveUrl: "https://nasa-exoplanets.vercel.app",
      index: 2,
    },
    {
      id: "harmonix-audio",
      title: "Harmonix",
      category: "Audio Experience",
      tagline: "Spatial audio engine decoupling Web Audio render clock from UI thread with sub-120ms latency.",
      image: "/projects/harmonix.png",
      glowColor: "rgba(168, 85, 247, 0.5)",
      accentBorder: "border-purple-500/50 hover:border-purple-400",
      accentBg: "from-purple-950/40 via-purple-900/10 to-transparent",
      metrics: [
        { label: "Audio Clock Drift", value: "< 120ms" },
        { label: "FFT Resolution", value: "2048 Bins" },
      ],
      tech: ["Web Audio API", "Web Workers", "Next.js", "Canvas"],
      githubUrl: "https://github.com/neerajsingh22",
      liveUrl: "https://harmonix-player.vercel.app",
      index: 3,
    },
    {
      id: "wellora-health",
      title: "Wellora",
      category: "Health Tech",
      tagline: "Patient triage & healthcare management platform with compound MongoDB indexing and role-based access control.",
      image: "/projects/wellora.png",
      glowColor: "rgba(6, 182, 212, 0.5)",
      accentBorder: "border-cyan-500/50 hover:border-cyan-400",
      accentBg: "from-cyan-950/40 via-cyan-900/10 to-transparent",
      metrics: [
        { label: "Index Query Speed", value: "14ms Avg" },
        { label: "RBAC Security", value: "Zero Trust" },
      ],
      tech: ["Node.js", "Express", "MongoDB", "React"],
      githubUrl: "https://github.com/neerajsingh22",
      liveUrl: "https://wellora-health.vercel.app",
      index: 4,
    },
  ];

  return (
    <section className="relative z-10 py-24 sm:py-32 px-6 sm:px-12 lg:px-20 bg-[#05070B] overflow-hidden border-t border-white/10">
      {/* Background Perspective Grid Floor Lines */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(40, 123, 255, 0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(40, 123, 255, 0.15) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          transform: "perspective(600px) rotateX(60deg) translateY(120px)",
        }}
      />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        {/* Section Header (MATCHING PANEL 3 MOCKUP) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase tracking-widest text-[#287BFF] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#287BFF] animate-pulse" />
              // SELECTED PROJECTS
            </div>
            <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-[#F4F7FB] font-sans uppercase">
              ENGINEERING <br />
              <span className="text-[#287BFF]">REAL-WORLD SOLUTIONS</span>
            </h2>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0A0E16] hover:bg-[#111722] border border-white/15 hover:border-[#287BFF]/50 text-xs font-mono text-[#F4F7FB] tracking-wider uppercase transition-all shadow-lg hover:shadow-[#287BFF]/20"
          >
            <span>VIEW ALL PROJECTS</span>
            <ArrowRight className="w-4 h-4 text-[#70DFFF]" />
          </Link>
        </div>

        {/* 4 PERSPECTIVE HOLOGRAPHIC DISPLAY TABLETS (MATCHING PANEL 3 MOCKUP) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
          {tablets.map((tablet) => (
            <div
              key={tablet.id}
              className={`group relative rounded-2xl p-4 bg-[#080C14]/90 border transition-all duration-500 flex flex-col justify-between ${tablet.accentBorder} hover:-translate-y-2`}
              style={{
                boxShadow: `0 15px 35px -10px ${tablet.glowColor}`,
              }}
              onMouseEnter={() => setActiveProject(tablet.id)}
              onMouseLeave={() => setActiveProject(null)}
            >
              {/* Tablet Screen Glare & Border Accent */}
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-b ${tablet.accentBg} pointer-events-none opacity-40 group-hover:opacity-75 transition-opacity`}
              />

              <div className="space-y-4 relative z-10">
                {/* Visual Tablet Display Preview */}
                <div className="relative w-full h-44 rounded-xl overflow-hidden border border-white/10 bg-[#0A0E16]">
                  <Image
                    src={tablet.image}
                    alt={tablet.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 300px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070B] via-transparent to-transparent opacity-80" />

                  {/* Tablet Category Tag */}
                  <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-[#05070B]/80 backdrop-blur-md border border-white/10 text-[10px] font-mono text-[#F4F7FB]">
                    0{tablet.index} // {tablet.category}
                  </div>
                </div>

                {/* Tablet Identity & Tagline */}
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-[#F4F7FB] font-sans group-hover:text-white transition-colors">
                    {tablet.title}
                  </h3>
                  <div className="text-[11px] font-mono text-[#8995A5]">
                    {tablet.category}
                  </div>
                  <p className="text-xs text-[#8995A5] line-clamp-2 pt-1 font-sans">
                    {tablet.tagline}
                  </p>
                </div>

                {/* Key Metrics Pill */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  {tablet.metrics.map((m, mIdx) => (
                    <div
                      key={mIdx}
                      className="p-2 rounded-lg bg-[#05070B]/70 border border-white/5"
                    >
                      <div className="text-xs font-mono font-bold text-[#70DFFF]">
                        {m.value}
                      </div>
                      <div className="text-[9px] font-mono text-[#8995A5]">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1 pt-1">
                  {tablet.tech.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/[0.04] text-[#C7D0DA] border border-white/5"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tablet Bottom Interaction Controls */}
              <div className="relative z-10 pt-4 mt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                <Link
                  href={`/projects#${tablet.id}`}
                  className="inline-flex items-center gap-1.5 text-[#70DFFF] hover:text-white font-semibold transition-colors"
                >
                  <span>Inspect System</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>

                <div className="flex items-center gap-2 text-[#8995A5]">
                  {tablet.githubUrl && (
                    <a
                      href={tablet.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                      title="GitHub Repository"
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {tablet.liveUrl && (
                    <a
                      href={tablet.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                      title="Live Deployment"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Holographic Floor Reflection Beneath Each Tablet */}
              <div
                className="absolute -bottom-4 left-4 right-4 h-3 rounded-full blur-md opacity-50 group-hover:opacity-80 transition-opacity pointer-events-none"
                style={{ backgroundColor: tablet.glowColor }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
