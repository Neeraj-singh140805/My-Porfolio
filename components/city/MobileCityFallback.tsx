"use client";

import React from "react";
import { useCity, DISTRICTS, DistrictId } from "@/lib/cityContext";
import { FolderGit2, Cpu, Wrench, Building2, Send, ChevronRight, Eye } from "lucide-react";

export function MobileCityFallback() {
  const { activeDistrict, goToDistrict, selectBuilding } = useCity();

  const districtIcons: Record<DistrictId, React.ReactNode> = {
    overview: <Eye className="w-5 h-5 text-cyan-400" />,
    projects: <FolderGit2 className="w-5 h-5 text-cyan-400" />,
    research: <Cpu className="w-5 h-5 text-purple-400" />,
    workshop: <Wrench className="w-5 h-5 text-teal-400" />,
    origin: <Building2 className="w-5 h-5 text-blue-400" />,
    connection: <Send className="w-5 h-5 text-amber-400" />,
  };

  const districtKeys: DistrictId[] = ["projects", "research", "workshop", "origin", "connection"];

  return (
    <div className="relative min-h-screen w-full bg-[#03050c] text-white p-6 pt-24 pb-28 overflow-y-auto">
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#38bdf80f_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

      <div className="max-w-xl mx-auto relative z-10 space-y-6">
        <div className="space-y-2 border-b border-white/10 pb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-cyan-950/40 border border-cyan-500/30 text-cyan-300">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>TACTICAL 2D CITY MATRIX</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            The AI City Districts
          </h2>
          <p className="text-xs sm:text-sm text-white/60">
            Optimized interactive interface for mobile viewports & low-power GPUs. Explore each district below:
          </p>
        </div>

        {/* District Cards */}
        <div className="space-y-3">
          {districtKeys.map((id) => {
            const d = DISTRICTS[id];
            const isActive = activeDistrict === id;

            return (
              <button
                key={id}
                onClick={() => goToDistrict(id)}
                className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between group ${
                  isActive
                    ? "bg-white/[0.08] border-cyan-400 shadow-[0_0_20px_rgba(56,189,248,0.25)]"
                    : "bg-[#080d1a]/80 border-white/10 hover:border-white/20 hover:bg-white/[0.04]"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10">
                    {districtIcons[id]}
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-cyan-400 tracking-wider">
                      {d.code}
                    </div>
                    <div className="text-sm font-bold text-white group-hover:text-cyan-300">
                      {d.name}
                    </div>
                    <div className="text-xs text-white/50">{d.tagline}</div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-white/30 group-hover:text-cyan-400 transition-colors" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
