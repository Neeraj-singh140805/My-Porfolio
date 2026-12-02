"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  Compass,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  X,
  Play,
  Pause,
  ChevronDown,
  FileDown,
  Sliders,
  Volume2,
  VolumeX,
  Bot,
} from "lucide-react";
import { useJourney } from "./JourneyContext";
import {
  ACADEMIC_EDUCATION_STAGES,
  buildProjectReadingPayload,
  ENGINEERING_BLUEPRINT,
  TECHNICAL_ARSENAL_GROUPS,
} from "./types";
import { SCENE_ANCHORS, PRIMARY_NAV_ITEMS } from "./cameraPaths";
import {
  PERSONAL_INFO,
  PROJECTS_DATA,
} from "@/data/portfolioData";
import { JourneyAiAgent } from "./JourneyAiAgent";
import { IntroductionReadingPanel } from "./IntroductionReadingPanel";
import { SceneReadingPanel } from "./SceneReadingPanel";
import type { AchievementGalleryFilter } from "./AchievementsGalleryView";

// =========================================================
// MAIN JOURNEY HUD COMPONENT
// =========================================================
export function JourneyHUD() {
  const {
    progress,
    activeSceneId,
    sceneState,
    isIntroActive,
    isPaused,
    readingPayload,
    activeAiMode,
    setActiveAiMode,
    chassisExploded,
    toggleChassisExploded,
    isAudioMuted,
    toggleAudio,
    playAudioClick,
    openAiAgent,
    jumpToScene,
    nextScene,
    prevScene,
    enterExperience,
    skipIntro,
    openReadingMode,
    closeReadingMode,
    restartJourney,
    togglePause,
  } = useJourney();

  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);
  const [selectedAchievementCategory, setSelectedAchievementCategory] =
    useState<AchievementGalleryFilter>("all");

  const titleRef = useRef<HTMLHeadingElement>(null);
  const narrativeRef = useRef<HTMLParagraphElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);

  const currentAnchor =
    SCENE_ANCHORS.find((a) => a.id === activeSceneId) || SCENE_ANCHORS[0];

  // Active primary nav item
  const currentNavItem =
    PRIMARY_NAV_ITEMS.find((item) =>
      item.matchingSceneIds.includes(activeSceneId as any)
    ) || PRIMARY_NAV_ITEMS[0];

  // GSAP Typography Choreography on Scene Switch
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    if (!isIntroActive && sceneState !== "READING") {
      const tl = gsap.timeline();

      if (tagRef.current) {
        tl.fromTo(
          tagRef.current,
          { opacity: 0, y: -8 },
          { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }
        );
      }

      if (titleRef.current) {
        tl.fromTo(
          titleRef.current,
          { opacity: 0, y: 16, filter: "blur(4px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.65, ease: "power3.out" },
          "-=0.25"
        );
      }

      if (narrativeRef.current) {
        tl.fromTo(
          narrativeRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" },
          "-=0.3"
        );
      }
    }
  }, [activeSceneId, isIntroActive, sceneState]);

  // Handle open reading mode tailored to current scene
  const handleInspectActiveScene = () => {
    if (activeSceneId === 1 || activeSceneId === 2) {
      // Scene 01 / 02: HOME — Documentary Introduction Panel
      openReadingMode({
        title: "THE PERSON BEHIND THE CODE.",
        subtitle: "Software Developer & AI Engineer",
        category: "NEERAJ SINGH / INTRODUCTION",
        isIntroduction: true,
      });
    } else if (activeSceneId === 3) {
      // Scene 03: MY JOURNEY (Origin & Education & Milestones)
      openReadingMode({
        title: "My Journey // Academic Foundations & Rigor",
        subtitle: "Class 10 -> Class 12 -> B.Tech Computer Science & AI (2024–2028)",
        category: "Education & Verified Milestones",
        educationStages: ACADEMIC_EDUCATION_STAGES,
        sections: [
          {
            heading: "Undergraduate Specialization & Verified Rigor",
            body: "Focused undergraduate engineering track in Machine Learning pipelines, distributed database systems, discrete algorithms, and full-stack AI architecture alongside hands-on project building.",
            metrics: [
              { label: "Degree & Specialization", value: "B.Tech CS & AI" },
              { label: "Institution", value: "Newton School of Tech" },
              { label: "Academic Span", value: "2024 – 2028" },
              { label: "Coding & Modeling Hours", value: "483+ Verified" },
            ],
          },
          {
            heading: "Algorithmic Problem-Solving (DSA Benchmark)",
            body: "Over 159+ problems solved across Data Structures & Algorithms with verified problem intuition in Dynamic Programming, Graph Traversals (Dijkstra, BFS/DFS), Binary Search Trees, and System Design principles.",
            metrics: [
              { label: "LeetCode Benchmark", value: "159+ Solved" },
              { label: "Focus Domains", value: "Graphs, DP, Trees" },
            ],
          },
          {
            heading: "Hackathons & Competitive Engineering",
            body: "• Hacktoberfest 2026 — 3rd Position: Engineering contributions to the high-performance VAJRA project.\n• Appnova — Cognizance 2026 (IIT Roorkee): Awarded innovation certification at India's premier technical festival.\n• NST AI Hackathon (Newton School): Prototyped and shipped an AI-driven solution under intense competition constraints.",
          },
          {
            heading: "Industry Certifications & Professional Simulations",
            body: "• Google Data Analytics Professional Certificate (Coursera): Data analytics, SQL, Tableau, and R pipelines.\n• Deloitte Australia Data Analytics Simulation (Forage): Enterprise forensic client data auditing, predictive KPI reporting, and executive BI dashboards.\n• Programming with Python (Internshala Trainings): Algorithmic OOP principles, numerical processing, and data structures.\n• Web Development Training (Internshala Trainings): Responsive full-stack frontend architecture and modern web standards.",
          },
        ],
        links: [
          { label: "LeetCode Profile (159+)", url: PERSONAL_INFO.socials.leetcode, isExternal: true },
          { label: "IIT Roorkee Cognizance Credential", url: "https://ibb.co/DgS2j1gN", isExternal: true },
          { label: "NST AI Hackathon Credential", url: "https://ibb.co/DH9VXbmy", isExternal: true },
          { label: "Deloitte Australia Credential", url: "https://ibb.co/KpHnYKVK", isExternal: true },
          { label: "GitHub Repositories", url: PERSONAL_INFO.socials.github, isExternal: true },
        ],
      });
    } else if (activeSceneId === 4) {
      // Scene 04: PROJECTS (The Creations)
      const p = PROJECTS_DATA[selectedProjectIndex] || PROJECTS_DATA[0];
      openReadingMode(buildProjectReadingPayload(p));
    } else if (activeSceneId === 5) {
      // Scene 05: SKILLS (Thinking Beyond -> Skills & Technical Arsenal)
      openReadingMode({
        title: "Skills & Technical Arsenal // The Intelligence",
        subtitle: "Core technical stack across Software Development, AI/ML & Cloud Tools",
        category: "Thinking Beyond // Technical Competencies",
        skillGroups: TECHNICAL_ARSENAL_GROUPS,
        links: [
          { label: "GitHub Profile", url: PERSONAL_INFO.socials.github, isExternal: true },
          { label: "LeetCode 159+ Benchmarks", url: PERSONAL_INFO.socials.leetcode, isExternal: true },
        ],
      });
    } else if (activeSceneId === 6) {
      // Scene 06: ENGINEERING / HOW I BUILD
      openReadingMode({
        eyebrow: "ENGINEERING / MY APPROACH",
        title: "FROM PROBLEM TO PRODUCT.",
        subtitle:
          "I don't just write code. I understand problems, design systems, build solutions, and refine them into working products.",
        category: "Engineering Approach",
        engineeringBlueprint: ENGINEERING_BLUEPRINT,
        links: [
          {
            label: "EXPLORE SOURCE CODE",
            url: PERSONAL_INFO.socials.github,
            isExternal: true,
            kind: "github",
          },
        ],
      });
    } else if (activeSceneId === 7) {
      // Scene 07: ACHIEVEMENTS (Proof of Work Gallery)
      openReadingMode({
        eyebrow: "ACHIEVEMENTS / PROOF OF WORK",
        title: "Achievement Gallery // Proof of Work",
        subtitle:
          "Curated exhibition of verified certifications, awards, and extracurricular initiatives",
        category: "Accredited Exhibition Gallery",
        achievementsGallery: true,
        links: [
          {
            label: "LeetCode 159+ Profile",
            url: PERSONAL_INFO.socials.leetcode,
            isExternal: true,
          },
          {
            label: "GitHub Repositories",
            url: PERSONAL_INFO.socials.github,
            isExternal: true,
            kind: "github",
          },
        ],
      });
    } else if (activeSceneId === 8) {
      // Scene 08: CONTACT (The Secret Core)
      openReadingMode({
        title: "Contact Console // The Secret Core",
        subtitle: "The machine was never the secret. The engineer was.",
        category: "Direct Transmission Console",
        isContactForm: true,
        sections: [
          {
            heading: "Neeraj Singh — Software Developer & AI Engineer",
            body: "Every conduit, algorithm, and mechanical layer in this digital universe was architected and built to solve real problems. Actively seeking Software Development Engineer (SDE) and AI/ML Engineering internship roles.",
            metrics: [
              { label: "Direct Email", value: PERSONAL_INFO.email },
              { label: "Response Window", value: "< 24 Hours" },
              { label: "Location", value: "Delhi NCR, India" },
              { label: "Availability", value: "Immediate" },
            ],
          },
        ],
        links: [
          { label: "Email Directly", url: PERSONAL_INFO.socials.email, isExternal: true },
          { label: "Download Resume PDF", url: "/resume.pdf", isExternal: true },
          { label: "LinkedIn Profile", url: PERSONAL_INFO.socials.linkedin, isExternal: true },
          { label: "GitHub Repositories", url: PERSONAL_INFO.socials.github, isExternal: true },
        ],
      });
    } else {
      openReadingMode();
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-20 flex flex-col justify-between p-3 sm:p-6 md:p-8 select-none">
      {/* ========================================================= */}
      {/* 01. PERSISTENT TOP NAVIGATION BAR (8 VISITOR LABELS)       */}
      {/* ========================================================= */}
      <header className="pointer-events-auto flex items-center justify-between gap-3 w-full max-w-7xl mx-auto">
        {/* Brand Anchor */}
        <button
          onClick={() => {
            playAudioClick();
            restartJourney();
          }}
          className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#17191D]/90 border border-[#454A50]/60 hover:border-[#E1E4E8]/70 text-white font-mono text-xs tracking-wider transition-all backdrop-blur-md shadow-lg group shrink-0"
        >
          <span className="w-2 h-2 rounded-full bg-[#AEB4BC] group-hover:bg-[#FFFFFF] animate-pulse" />
          <span className="font-bold text-[#FFFFFF]">[NS] // THE JOURNEY INSIDE</span>
        </button>

        {/* Mobile Waypoint Selector Button (visible on screens < xl) */}
        <button
          onClick={() => {
            playAudioClick();
            setIsMobileNavOpen((prev) => !prev);
          }}
          className="xl:hidden flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#17191D]/90 border border-[#454A50]/60 text-white font-mono text-[11px] backdrop-blur-md"
        >
          <Compass className="w-3.5 h-3.5 text-[#E1E4E8]" />
          <span>{currentNavItem.label}</span>
          <ChevronDown className="w-3 h-3 text-[#AEB4BC]" />
        </button>

        {/* 7 Visitor-Friendly Navigation Labels */}
        <nav className="hidden xl:flex items-center gap-1 p-1 rounded-full bg-[#17191D]/90 border border-[#454A50]/55 backdrop-blur-md shadow-2xl">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive = item.matchingSceneIds.includes(activeSceneId as any);
            return (
              <button
                key={item.id}
                onClick={() => {
                  playAudioClick();
                  jumpToScene(item.targetSceneId);
                }}
                className={`px-2.5 py-1 rounded-full text-[10.5px] font-mono uppercase tracking-wider transition-all ${
                  isActive
                    ? "bg-[#E1E4E8] text-[#050505] font-bold shadow-[0_0_14px_rgba(225,228,232,0.3)]"
                    : "text-[#AEB4BC] hover:text-[#FFFFFF] hover:bg-white/[0.06]"
                }`}
                title={item.cinematicSubtitle}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Controls & Telemetry Badge */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Neeraj.AI Neural Agent Launcher */}
          <button
            onClick={() => {
              playAudioClick();
              openAiAgent();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#17191D]/95 border border-[#AEB4BC]/55 hover:border-[#FFFFFF] text-[#E1E4E8] hover:text-white font-mono text-[10px] tracking-wider transition-all backdrop-blur-md shadow-[0_0_16px_rgba(225,228,232,0.14)] hover:shadow-[0_0_22px_rgba(255,255,255,0.22)] active:scale-95 group"
            title="Open Neeraj.AI Chatbot"
          >
            <Bot className="w-3.5 h-3.5 text-[#FFFFFF] group-hover:scale-110 transition-transform animate-pulse" />
            <span className="font-bold">AI CHATBOT</span>
          </button>

          {/* Direct Resume Download Action */}
          <a
            href="/resume.pdf"
            download
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#17191D]/90 border border-[#454A50]/60 hover:border-[#E1E4E8]/70 text-[#AEB4BC] hover:text-white font-mono text-[10px] tracking-wider transition-all backdrop-blur-md shadow-md"
            title="Download Neeraj Singh Resume (PDF)"
          >
            <FileDown className="w-3.5 h-3.5 text-[#E1E4E8]" />
            <span>RESUME</span>
          </a>

          {/* Audio Synthesizer Toggle */}
          <button
            onClick={() => {
              playAudioClick();
              toggleAudio();
            }}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-[10px] font-mono transition-all backdrop-blur-md ${
              !isAudioMuted
                ? "bg-[#E1E4E8]/15 border-[#E1E4E8] text-[#FFFFFF] shadow-[0_0_12px_rgba(225,228,232,0.2)]"
                : "bg-[#17191D]/90 border-[#454A50]/60 text-[#AEB4BC] hover:text-white"
            }`}
            title={isAudioMuted ? "Unmute Ambient Sound" : "Mute Sound"}
          >
            {!isAudioMuted ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#FFFFFF] animate-pulse" />
                <span className="hidden xl:inline">AUDIO ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5" />
                <span className="hidden xl:inline">MUTED</span>
              </>
            )}
          </button>

          {/* Active State Pill */}
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#17191D]/90 border border-[#454A50]/60 text-[10px] font-mono tracking-wider text-[#E1E4E8] backdrop-blur-md">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                sceneState === "ARRIVING"
                  ? "bg-[#FFFFFF] animate-ping"
                  : sceneState === "READING"
                  ? "bg-[#AEB4BC]"
                  : "bg-[#E1E4E8] animate-pulse"
              }`}
            />
            <span>{sceneState}</span>
          </div>

          {/* Pause / Resume Button */}
          <button
            onClick={() => {
              playAudioClick();
              togglePause();
            }}
            className="p-1.5 rounded-full bg-[#17191D]/90 border border-[#454A50]/60 text-[#AEB4BC] hover:text-white transition-colors"
            title={isPaused ? "Resume Journey" : "Pause Journey"}
          >
            {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>
        </div>
      </header>

      {/* Mobile Waypoints Sheet Overlay (7 destinations) */}
      {isMobileNavOpen && (
        <div className="pointer-events-auto xl:hidden fixed inset-x-4 top-16 z-30 p-4 rounded-2xl bg-[#050505]/98 border border-[#454A50] backdrop-blur-xl shadow-2xl animate-fadeIn space-y-2">
          <div className="flex items-center justify-between pb-2 border-b border-[#454A50]/50 text-[10px] font-mono text-[#E1E4E8] uppercase">
            <span>// SELECT DESTINATION</span>
            <button
              onClick={() => setIsMobileNavOpen(false)}
              className="p-1 text-[#AEB4BC] hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive = item.matchingSceneIds.includes(activeSceneId as any);
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    playAudioClick();
                    jumpToScene(item.targetSceneId);
                    setIsMobileNavOpen(false);
                  }}
                  className={`p-2.5 rounded-xl text-left font-mono transition-all ${
                    isActive
                      ? "bg-[#E1E4E8] text-[#050505] font-bold"
                      : "bg-[#17191D] text-[#AEB4BC] hover:bg-[#454A50]/40 hover:text-white"
                  }`}
                >
                  <div className={`text-[11px] font-bold ${isActive ? "text-[#050505]" : "text-white"}`}>{item.label}</div>
                  <div className={`text-[9px] truncate ${isActive ? "text-[#17191D]" : "text-[#AEB4BC]"}`}>{item.cinematicSubtitle}</div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 02. MAIN STAGE OVERLAYS (INTRO, EXPLORATION, READING)    */}
      {/* ========================================================= */}
      <main className="w-full max-w-7xl mx-auto my-auto flex items-center justify-between pointer-events-none py-4">
        {/* INTRO INVITATION OVERLAY (SCENE 01) */}
        {isIntroActive && sceneState !== "READING" && (
          <div className="pointer-events-auto max-w-2xl space-y-6 animate-fadeIn">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#17191D]/90 border border-[#454A50]/70 text-[10px] font-mono text-[#E1E4E8] tracking-widest uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FFFFFF] animate-ping" />
                // THE CINEMATIC JOURNEY INSIDE
              </div>
              <p className="text-xs font-mono text-[#AEB4BC] tracking-wide">
                NOT EVERYTHING IS VISIBLE AT FIRST. BEYOND THE SURFACE.
              </p>
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-sans tracking-tight text-white uppercase leading-none">
                ENTER NEERAJ&apos;S <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#E1E4E8] to-[#AEB4BC]">
                  WORLD.
                </span>
              </h1>
              <p className="text-sm sm:text-base text-[#AEB4BC] font-sans font-light leading-relaxed max-w-lg">
                Travel physically through a connected 3D world representing my journey as a Software Developer and AI Engineer.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <button
                onClick={() => {
                  playAudioClick();
                  enterExperience();
                }}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#E1E4E8] to-[#FFFFFF] text-[#050505] font-mono text-xs font-bold tracking-widest uppercase hover:brightness-105 active:scale-[0.98] transition-all flex items-center gap-2.5 shadow-[0_8px_28px_rgba(225,228,232,0.22)]"
              >
                <span>INITIATE DESCENT</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  playAudioClick();
                  handleInspectActiveScene();
                }}
                className="px-6 py-3.5 rounded-full bg-[#17191D]/90 border border-[#AEB4BC]/50 hover:border-[#FFFFFF] hover:bg-[#17191D] text-white font-mono text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-[0_4px_16px_rgba(0,0,0,0.45)]"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#E1E4E8]" />
                <span>INSPECT / READ DETAILS</span>
              </button>

              <button
                onClick={() => {
                  playAudioClick();
                  skipIntro();
                }}
                className="px-5 py-3.5 rounded-full bg-[#050505]/90 border border-[#454A50]/70 hover:border-[#AEB4BC] text-[#AEB4BC] hover:text-white font-mono text-xs uppercase tracking-wider transition-all"
              >
                SKIP TO PROJECTS
              </button>
            </div>

            <p className="text-[11px] font-mono text-[#AEB4BC] flex items-center gap-2 pt-2">
              <ChevronDown className="w-3.5 h-3.5 text-[#E1E4E8] animate-bounce" />
              <span>SCROLL DOWN OR DRAG TO MOVE THROUGH THE WORLD</span>
            </p>
          </div>
        )}

        {/* SCENE EXPLORATION OVERLAY WITH GSAP TRANSITIONS */}
        {!isIntroActive && sceneState !== "READING" && (
          <div className="pointer-events-auto max-w-xl space-y-4">
            <div
              ref={tagRef}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#17191D]/90 border border-[#454A50]/70 text-[10px] font-mono text-[#E1E4E8] tracking-widest uppercase"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFFFFF]" />
              // {currentNavItem.label} • {currentAnchor.name}
            </div>

            <div className="space-y-1">
              <h2
                ref={titleRef}
                className="text-3xl sm:text-5xl font-black font-sans uppercase text-white tracking-tight leading-none"
              >
                {currentAnchor.tagline}
              </h2>
              <p
                ref={narrativeRef}
                className="text-xs sm:text-sm text-[#AEB4BC] font-sans font-light leading-relaxed max-w-md"
              >
                {currentAnchor.narrative}
              </p>
            </div>

            {/* Interactive Scene Specific Quick Controls */}
            {activeSceneId === 5 && (
              <div className="space-y-2 pt-1">
                <div className="text-[10px] font-mono text-[#AEB4BC] uppercase">
                  DEMONSTRATION MODE:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(["attention", "loss", "tokenizer", "rag"] as const).map((m) => (
                    <button
                      key={m}
                      onClick={() => {
                        playAudioClick();
                        setActiveAiMode(m);
                      }}
                      className={`px-3 py-1 rounded-lg text-xs font-mono uppercase transition-all ${
                        activeAiMode === m
                          ? "bg-[#E1E4E8] text-[#050505] font-bold"
                          : "bg-[#17191D] border border-[#454A50]/50 text-[#AEB4BC] hover:text-white"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeSceneId === 6 && (
              <div className="pt-1">
                <button
                  onClick={() => {
                    playAudioClick();
                    toggleChassisExploded();
                  }}
                  className="px-4 py-2 rounded-xl bg-[#17191D]/90 border border-[#AEB4BC]/60 text-[#E1E4E8] font-mono text-xs uppercase flex items-center gap-2 hover:border-[#FFFFFF] hover:text-white transition-all"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>
                    CHASSIS: {chassisExploded ? "EXPLODED VIEW" : "ASSEMBLED VIEW"}
                  </span>
                </button>
              </div>
            )}

            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={() => {
                  playAudioClick();
                  handleInspectActiveScene();
                }}
                className="px-6 py-2.5 rounded-full bg-[#17191D]/90 border border-[#AEB4BC]/55 hover:border-[#FFFFFF] hover:bg-[#17191D] text-white font-mono text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-[0_4px_20px_rgba(0,0,0,0.5)]"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#E1E4E8]" />
                <span>INSPECT / READ DETAILS</span>
              </button>

              <button
                onClick={() => {
                  playAudioClick();
                  nextScene();
                }}
                className="text-xs font-mono text-[#AEB4BC] hover:text-white transition-colors"
              >
                Next Destination →
              </button>
            </div>
          </div>
        )}

      </main>

      {/* ========================================================= */}
      {/* NEAR-FULL-SCREEN INSPECT / READ DETAILS PANELS            */}
      {/* ========================================================= */}
      {sceneState === "READING" && readingPayload?.isIntroduction && (
        <IntroductionReadingPanel
          onClose={closeReadingMode}
          onBeginJourney={() => {
            if (isPaused) {
              togglePause();
            }
            if (isIntroActive || activeSceneId === 1) {
              enterExperience();
            } else {
              closeReadingMode();
            }
          }}
          onJumpToScene={(sceneId) => {
            if (isPaused) {
              togglePause();
            }
            jumpToScene(sceneId);
          }}
          onButtonClickSound={playAudioClick}
        />
      )}

      {sceneState === "READING" && readingPayload && !readingPayload.isIntroduction && (
        <SceneReadingPanel
          activeSceneId={activeSceneId}
          navLabel={currentNavItem.label}
          readingPayload={readingPayload}
          selectedProjectIndex={selectedProjectIndex}
          onSelectProject={(idx, payload) => {
            setSelectedProjectIndex(idx);
            openReadingMode(payload);
          }}
          selectedAchievementCategory={selectedAchievementCategory}
          onSelectAchievementCategory={setSelectedAchievementCategory}
          onClose={closeReadingMode}
          onButtonClickSound={playAudioClick}
        />
      )}

      {/* ========================================================= */}
      {/* 03. BOTTOM NAVIGATION CONTROLS & WAYPOINT CONTROLS        */}
      {/* ========================================================= */}
      <footer className="pointer-events-auto flex items-center justify-between text-[11px] font-mono text-[#AEB4BC] w-full max-w-7xl mx-auto border-t border-[#454A50]/50 pt-3">
        <div className="flex items-center gap-2.5">
          <span className="text-[#FFFFFF] font-bold">
            {currentNavItem.label}
          </span>
          <span className="text-[#454A50]">•</span>
          <span className="text-[#E1E4E8]">
            {currentAnchor.name}
          </span>
          <span className="hidden sm:inline text-[#454A50]">•</span>
          <span className="hidden md:inline text-[#AEB4BC]">
            SCROLL TO TRAVEL • CLICK NAVIGATION • ARROW KEYS
          </span>
        </div>

        <div className="flex items-center gap-2">
          {activeSceneId > 1 && (
            <button
              onClick={() => {
                playAudioClick();
                prevScene();
              }}
              className="px-3 py-1 rounded bg-[#17191D] border border-[#454A50]/60 hover:border-[#E1E4E8]/60 text-white transition-colors flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>PREV</span>
            </button>
          )}

          {activeSceneId < 8 && (
            <button
              onClick={() => {
                playAudioClick();
                nextScene();
              }}
              className="px-3 py-1 rounded bg-[#E1E4E8]/15 hover:bg-[#E1E4E8]/25 text-[#FFFFFF] border border-[#AEB4BC]/50 transition-colors flex items-center gap-1.5"
            >
              <span>NEXT</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </footer>

      {/* ========================================================= */}
      {/* 04. FLOATING PERSISTENT AI CHATBOT DOCK (BOTTOM-RIGHT)    */}
      {/* ========================================================= */}
      <div className="pointer-events-auto fixed bottom-6 right-6 z-30">
        <button
          onClick={() => {
            playAudioClick();
            openAiAgent();
          }}
          className="group relative flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#17191D]/95 border border-[#AEB4BC]/65 hover:border-[#FFFFFF] text-white font-mono text-xs shadow-[0_8px_30px_rgba(0,0,0,0.85)] hover:shadow-[0_0_24px_rgba(225,228,232,0.28)] backdrop-blur-xl transition-all hover:scale-105 active:scale-95"
          title="Open Neeraj.AI Chatbot"
        >
          {/* Pulsing Silver Beacon */}
          <div className="relative flex items-center justify-center">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFFFFF] animate-ping absolute" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#E1E4E8]" />
          </div>

          <div className="flex items-center gap-1.5">
            <Bot className="w-4 h-4 text-[#E1E4E8] group-hover:rotate-12 transition-transform" />
            <span className="font-bold tracking-wider text-white">AI CHATBOT</span>
          </div>

          <span className="hidden sm:inline px-2 py-0.5 rounded-full bg-[#050505] border border-[#454A50] text-[10px] text-[#AEB4BC] font-mono">
            ASK ME ANYTHING
          </span>
        </button>
      </div>

      {/* ========================================================= */}
      {/* 05. NEERAJ.AI NEURAL AGENT / COPILOT TERMINAL             */}
      {/* ========================================================= */}
      <JourneyAiAgent />
    </div>
  );
}
