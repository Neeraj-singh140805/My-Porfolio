"use client";

import React, { useState } from "react";
import { useCity, DISTRICTS, DistrictId } from "@/lib/cityContext";
import { soundFx } from "@/lib/sounds";
import {
  Compass,
  Zap,
  Sparkles,
  Terminal,
  Volume2,
  VolumeX,
  Menu,
  X,
  Layers,
  MapPin,
} from "lucide-react";

interface CityNavigationProps {
  onOpenAiGuide: () => void;
  onOpenTerminal: () => void;
}

export function CityNavigation({ onOpenAiGuide, onOpenTerminal }: CityNavigationProps) {
  const {
    activeDistrict,
    targetDistrict,
    goToDistrict,
    openRecruiterExpress,
    soundEnabled,
    toggleSound,
    viewMode,
    setViewMode,
  } = useCity();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const districtNavItems: Array<{ id: DistrictId; label: string }> = [
    { id: "overview", label: "OVERVIEW" },
    { id: "projects", label: "PROJECTS" },
    { id: "research", label: "AI RESEARCH" },
    { id: "workshop", label: "WORKSHOP" },
    { id: "origin", label: "ORIGIN TOWER" },
    { id: "connection", label: "CONNECTION" },
  ];

  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-40 px-4 sm:px-6 pointer-events-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">
          {/* Left: City Brand / Logo */}
          <button
            onClick={() => goToDistrict("overview")}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-full border border-white/10 bg-[#080d1a]/85 backdrop-blur-xl shadow-2xl hover:border-cyan-400/40 transition-all group"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee] group-hover:scale-125 transition-transform" />
            <div className="flex flex-col text-left">
              <span className="text-xs font-bold tracking-tight text-white font-mono">
                NEERAJ SINGH
              </span>
              <span className="text-[9px] font-mono text-cyan-400/80 tracking-wider">
                THE AI CITY // v2.0
              </span>
            </div>
          </button>

          {/* Center: Desktop District Navigation Pill */}
          <nav className="hidden lg:flex items-center gap-1 px-3 py-1.5 rounded-full border border-white/10 bg-[#080d1a]/85 backdrop-blur-xl shadow-2xl">
            {districtNavItems.map((item) => {
              const isActive = activeDistrict === item.id || targetDistrict === item.id;
              const d = DISTRICTS[item.id];

              return (
                <button
                  key={item.id}
                  onClick={() => goToDistrict(item.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all duration-200 relative ${
                    isActive
                      ? "text-black font-semibold bg-gradient-to-r from-cyan-400 to-blue-400 shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                      : "text-white/60 hover:text-white hover:bg-white/[0.06]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Quick Recruiter Express & Tools */}
          <div className="flex items-center gap-2">
            {/* Recruiter Express Button */}
            <button
              onClick={openRecruiterExpress}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-amber-400/40 bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-300 hover:text-white hover:border-amber-300 shadow-[0_0_15px_rgba(251,191,36,0.25)] text-xs font-mono font-semibold transition-all hover:scale-105 active:scale-95"
              title="30-Second Recruiter Express Summary"
            >
              <Zap className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span className="hidden sm:inline">RECRUITER EXPRESS</span>
            </button>

            {/* AI Guide Trigger */}
            <button
              onClick={() => {
                soundFx.playPulse();
                onOpenAiGuide();
              }}
              className="p-2 rounded-full border border-white/10 bg-[#080d1a]/85 backdrop-blur-xl text-white/70 hover:text-cyan-300 hover:border-cyan-400/40 transition-all"
              title="City AI Guide (Cmd+K)"
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
            </button>

            {/* City Command Terminal */}
            <button
              onClick={() => {
                soundFx.playClick();
                onOpenTerminal();
              }}
              className="p-2 rounded-full border border-white/10 bg-[#080d1a]/85 backdrop-blur-xl text-white/70 hover:text-cyan-300 hover:border-cyan-400/40 transition-all"
              title="City CLI Terminal (` or /)"
            >
              <Terminal className="w-4 h-4" />
            </button>

            {/* 3D / 2D Matrix Switcher */}
            <button
              onClick={() => {
                soundFx.playClick();
                setViewMode(viewMode === "3d" ? "flat" : "3d");
              }}
              className="hidden sm:flex p-2 rounded-full border border-white/10 bg-[#080d1a]/85 backdrop-blur-xl text-white/70 hover:text-cyan-300 hover:border-cyan-400/40 transition-all"
              title={`Switch to ${viewMode === "3d" ? "2D Tactical Matrix" : "3D City"}`}
            >
              <Layers className="w-4 h-4" />
            </button>

            {/* Audio Toggle */}
            <button
              onClick={toggleSound}
              className="hidden sm:flex p-2 rounded-full border border-white/10 bg-[#080d1a]/85 backdrop-blur-xl text-white/70 hover:text-cyan-300 hover:border-cyan-400/40 transition-all"
              title="Toggle Synthesized Audio"
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4 text-cyan-400" />
              ) : (
                <VolumeX className="w-4 h-4 text-white/40" />
              )}
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-full border border-white/10 bg-[#080d1a]/85 backdrop-blur-xl text-white/80"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#020409]/95 backdrop-blur-2xl p-6 pt-24 lg:hidden flex flex-col justify-between animate-in fade-in">
          <div className="space-y-4">
            <div className="text-xs font-mono text-cyan-400 tracking-wider">
              SELECT CITY DISTRICT:
            </div>
            <div className="grid grid-cols-1 gap-2">
              {districtNavItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    goToDistrict(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`p-3.5 rounded-xl border text-left text-xs font-mono flex items-center justify-between ${
                    activeDistrict === item.id
                      ? "bg-cyan-500/10 border-cyan-400 text-cyan-300 font-bold"
                      : "bg-white/[0.02] border-white/10 text-white/70 hover:bg-white/[0.05]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-[10px] text-white/40">
                    {DISTRICTS[item.id].code}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex items-center justify-between">
            <button
              onClick={() => {
                openRecruiterExpress();
                setMobileMenuOpen(false);
              }}
              className="w-full py-3 rounded-xl bg-amber-500 text-black font-semibold text-xs font-mono flex items-center justify-center gap-2"
            >
              <Zap className="w-4 h-4" />
              <span>LAUNCH RECRUITER EXPRESS (30s)</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
