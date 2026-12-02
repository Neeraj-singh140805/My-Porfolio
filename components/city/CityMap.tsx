"use client";

import React, { useState } from "react";
import { useCity, DISTRICTS, DistrictId } from "@/lib/cityContext";
import { Compass, Minimize2, Maximize2, MapPin } from "lucide-react";

export function CityMap() {
  const { activeDistrict, targetDistrict, goToDistrict, hoveredBuilding } = useCity();
  const [collapsed, setCollapsed] = useState(false);

  // Tactical Radar coordinates (percentage based relative to center)
  const districtNodes: Array<{
    id: DistrictId;
    x: number; // 0 to 100%
    y: number; // 0 to 100%
    label: string;
  }> = [
    { id: "overview", x: 50, y: 50, label: "Center / Overview" },
    { id: "projects", x: 50, y: 44, label: "D-01 Projects" },
    { id: "research", x: 22, y: 38, label: "D-02 AI Research" },
    { id: "workshop", x: 78, y: 38, label: "D-03 Workshop" },
    { id: "origin", x: 28, y: 74, label: "D-04 Origin Tower" },
    { id: "connection", x: 72, y: 74, label: "D-05 Connection" },
  ];

  if (collapsed) {
    return (
      <div className="fixed bottom-6 left-6 z-40">
        <button
          onClick={() => setCollapsed(false)}
          className="flex items-center gap-2 px-3 py-2 rounded-full border border-cyan-500/30 bg-[#080d1a]/90 backdrop-blur-md text-xs font-mono text-cyan-300 hover:border-cyan-400 shadow-xl transition-all"
        >
          <Compass className="w-4 h-4 text-cyan-400" />
          <span>RADAR HUD</span>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 left-6 z-40 hidden sm:block">
      <div className="w-56 p-3.5 rounded-2xl border border-cyan-500/30 bg-[#060a14]/90 backdrop-blur-xl shadow-2xl space-y-2.5">
        {/* Radar Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-cyan-400">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="font-semibold tracking-wider">TACTICAL HUD</span>
          </div>
          <button
            onClick={() => setCollapsed(true)}
            className="text-white/40 hover:text-white transition-colors"
          >
            <Minimize2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Circular Radar Canvas */}
        <div className="relative w-full h-36 rounded-xl border border-white/10 bg-[#03060f] overflow-hidden flex items-center justify-center">
          {/* Radar Concentric Rings */}
          <div className="absolute w-28 h-28 rounded-full border border-cyan-500/15" />
          <div className="absolute w-16 h-16 rounded-full border border-cyan-500/25" />
          <div className="absolute inset-0 bg-[radial-gradient(#38bdf810_1px,transparent_1px)] [background-size:12px_12px]" />

          {/* Sweeping Radar Line */}
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-transparent pointer-events-none" />

          {/* District Interactive Nodes */}
          {districtNodes.map((node) => {
            const isSelected = activeDistrict === node.id || targetDistrict === node.id;
            const d = DISTRICTS[node.id];

            return (
              <button
                key={node.id}
                onClick={() => goToDistrict(node.id)}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 group p-1"
                title={`${d.name} (${d.code})`}
              >
                <div
                  className={`w-3 h-3 rounded-full border transition-all duration-300 flex items-center justify-center ${
                    isSelected
                      ? "scale-125 border-cyan-300 shadow-[0_0_12px_#38bdf8]"
                      : "border-white/30 hover:border-cyan-400/80 hover:scale-110"
                  }`}
                  style={{
                    backgroundColor: isSelected ? d.color : `${d.color}44`,
                  }}
                >
                  {isSelected && (
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                  )}
                </div>

                {/* Node Hover Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block whitespace-nowrap px-1.5 py-0.5 rounded bg-black/90 border border-white/20 text-[9px] font-mono text-cyan-200 pointer-events-none z-10">
                  {node.label}
                </div>
              </button>
            );
          })}
        </div>

        {/* Current Target Readout */}
        <div className="text-[10px] font-mono flex items-center justify-between text-white/70">
          <span className="text-white/40">LOCATION:</span>
          <span className="text-cyan-300 font-semibold truncate max-w-[120px]">
            {DISTRICTS[activeDistrict].name}
          </span>
        </div>

        {/* Hovered Building or Landmark */}
        {hoveredBuilding && (
          <div className="text-[9px] font-mono text-amber-300 truncate bg-amber-950/30 px-2 py-1 rounded border border-amber-500/30 animate-pulse">
            TARGET: {hoveredBuilding}
          </div>
        )}
      </div>
    </div>
  );
}
