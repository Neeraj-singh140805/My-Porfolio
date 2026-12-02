"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { soundFx } from "@/lib/sounds";

export type DistrictId =
  | "overview"
  | "projects"
  | "research"
  | "workshop"
  | "origin"
  | "connection";

export interface DistrictInfo {
  id: DistrictId;
  code: string;
  name: string;
  subtitle: string;
  tagline: string;
  position: [number, number, number];
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
  color: string; // e.g. "#38bdf8"
  accent: string;
}

export const DISTRICTS: Record<DistrictId, DistrictInfo> = {
  overview: {
    id: "overview",
    code: "DISTRICT 00",
    name: "The AI City Overview",
    subtitle: "High-Altitude Tactical Grid",
    tagline: "Futuristic digital metropolis engineering landscape",
    position: [0, 0, 0],
    cameraPos: [0, 20, 32],
    cameraTarget: [0, 2, 2],
    color: "#38bdf8",
    accent: "from-cyan-500 to-blue-600",
  },
  projects: {
    id: "projects",
    code: "DISTRICT 01",
    name: "Project District",
    subtitle: "Flagship Architectural Builds",
    tagline: "Data towers, ML research buildings & software complexes",
    position: [0, 0, 0],
    cameraPos: [0, 6.5, 9.5],
    cameraTarget: [0, 1.8, 0],
    color: "#38bdf8",
    accent: "from-cyan-400 to-blue-500",
  },
  research: {
    id: "research",
    code: "DISTRICT 02",
    name: "AI Research Center",
    subtitle: "Deep Learning & RAG Laboratory",
    tagline: "Interactive workspaces, embeddings & tokenizer chambers",
    position: [-16, 0, -4],
    cameraPos: [-16, 7.5, 4.5],
    cameraTarget: [-16, 2.2, -4],
    color: "#a855f7",
    accent: "from-violet-400 to-purple-600",
  },
  workshop: {
    id: "workshop",
    code: "DISTRICT 03",
    name: "Engineering Workshop",
    subtitle: "Systems & Production Workstations",
    tagline: "Full-stack architecture, algorithms & performance tuning",
    position: [16, 0, -4],
    cameraPos: [16, 7.5, 4.5],
    cameraTarget: [16, 2.2, -4],
    color: "#06b6d4",
    accent: "from-cyan-400 to-teal-500",
  },
  origin: {
    id: "origin",
    code: "DISTRICT 04",
    name: "Origin Tower",
    subtitle: "Identity, Milestones & Credentials",
    tagline: "Personal engineering journey from Newton School to AI systems",
    position: [-11, 0, 13],
    cameraPos: [-11, 8.5, 21.5],
    cameraTarget: [-11, 3.0, 13],
    color: "#3b82f6",
    accent: "from-blue-400 to-indigo-600",
  },
  connection: {
    id: "connection",
    code: "DISTRICT 05",
    name: "Connection Hub",
    subtitle: "Transmission & Dispatch Structure",
    tagline: "Direct contact, verified profiles & internship inquiries",
    position: [11, 0, 13],
    cameraPos: [11, 8.5, 21.5],
    cameraTarget: [11, 2.5, 13],
    color: "#fbbf24",
    accent: "from-amber-400 to-yellow-500",
  },
};

interface CityContextType {
  activeDistrict: DistrictId;
  targetDistrict: DistrictId;
  cityEntered: boolean;
  recruiterMode: boolean;
  selectedBuilding: string | null;
  hoveredBuilding: string | null;
  soundEnabled: boolean;
  prefersReducedMotion: boolean;
  isMobile: boolean;
  viewMode: "3d" | "flat";
  // Actions
  goToDistrict: (district: DistrictId) => void;
  enterCity: () => void;
  openRecruiterExpress: () => void;
  closeRecruiterExpress: () => void;
  selectBuilding: (id: string | null) => void;
  setHoveredBuilding: (id: string | null) => void;
  toggleSound: () => void;
  setViewMode: (mode: "3d" | "flat") => void;
}

const CityContext = createContext<CityContextType | undefined>(undefined);

export function CityProvider({ children }: { children: React.ReactNode }) {
  const [activeDistrict, setActiveDistrict] = useState<DistrictId>("overview");
  const [targetDistrict, setTargetDistrict] = useState<DistrictId>("overview");
  const [cityEntered, setCityEntered] = useState(false);
  const [recruiterMode, setRecruiterMode] = useState(false);
  const [selectedBuilding, setSelectedBuilding] = useState<string | null>(null);
  const [hoveredBuilding, setHoveredBuilding] = useState<string | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [viewMode, setViewMode] = useState<"3d" | "flat">("3d");

  // Initial client detections
  useEffect(() => {
    if (typeof window !== "undefined") {
      const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      setPrefersReducedMotion(motionQuery.matches);

      const checkMobile = () => {
        setIsMobile(window.innerWidth < 768);
      };
      checkMobile();
      window.addEventListener("resize", checkMobile);

      // Restore cityEntered if in session
      const entered = sessionStorage.getItem("neeraj_city_entered");
      if (entered === "true") {
        setCityEntered(true);
      }

      return () => window.removeEventListener("resize", checkMobile);
    }
  }, []);

  const enterCity = () => {
    soundFx.playBoot();
    setCityEntered(true);
    setActiveDistrict("projects");
    setTargetDistrict("projects");
    if (typeof window !== "undefined") {
      sessionStorage.setItem("neeraj_city_entered", "true");
    }
  };

  const goToDistrict = (district: DistrictId) => {
    soundFx.playClick();
    setSelectedBuilding(null);
    setTargetDistrict(district);
    // Smooth transition update
    setTimeout(() => {
      setActiveDistrict(district);
    }, 400);
  };

  const openRecruiterExpress = () => {
    soundFx.playPulse();
    setRecruiterMode(true);
  };

  const closeRecruiterExpress = () => {
    soundFx.playClick();
    setRecruiterMode(false);
  };

  const selectBuilding = (id: string | null) => {
    if (id) soundFx.playClick();
    setSelectedBuilding(id);
  };

  const toggleSound = () => {
    const next = soundFx.toggle();
    setSoundEnabled(next);
  };

  return (
    <CityContext.Provider
      value={{
        activeDistrict,
        targetDistrict,
        cityEntered,
        recruiterMode,
        selectedBuilding,
        hoveredBuilding,
        soundEnabled,
        prefersReducedMotion,
        isMobile,
        viewMode,
        goToDistrict,
        enterCity,
        openRecruiterExpress,
        closeRecruiterExpress,
        selectBuilding,
        setHoveredBuilding,
        toggleSound,
        setViewMode,
      }}
    >
      {children}
    </CityContext.Provider>
  );
}

export function useCity() {
  const ctx = useContext(CityContext);
  if (!ctx) throw new Error("useCity must be used within a CityProvider");
  return ctx;
}
