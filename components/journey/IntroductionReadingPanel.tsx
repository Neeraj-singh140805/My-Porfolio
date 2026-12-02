"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  FileDown,
  MapPin,
  X,
} from "lucide-react";
import { SceneId } from "./types";
import { JOURNEY_DATA, PERSONAL_INFO } from "@/data/portfolioData";

interface ExploreLinkItem {
  number: string;
  label: string;
  subtitle: string;
  targetSceneId: SceneId;
}

const EXPLORE_WORLD_LINKS: ExploreLinkItem[] = [
  {
    number: "01",
    label: "MY JOURNEY",
    subtitle: "Academic milestones & progression",
    targetSceneId: 3,
  },
  {
    number: "02",
    label: "PROJECTS",
    subtitle: "Data, full-stack & AI case studies",
    targetSceneId: 4,
  },
  {
    number: "03",
    label: "SKILLS",
    subtitle: "Languages, frameworks & AI stack",
    targetSceneId: 5,
  },
  {
    number: "04",
    label: "ENGINEERING",
    subtitle: "System architecture & how I build",
    targetSceneId: 6,
  },
  {
    number: "05",
    label: "ACHIEVEMENTS",
    subtitle: "Certifications, hackathons & DSA",
    targetSceneId: 7,
  },
  {
    number: "06",
    label: "CONTACT",
    subtitle: "Direct inbox & professional links",
    targetSceneId: 8,
  },
];

const WHAT_I_BUILD = [
  {
    title: "AI & Machine Learning Applications",
    description:
      "Grounded retrieval-augmented (RAG) pipelines, vector search workflows, NLP sentiment tokenization labs, and predictive modeling.",
  },
  {
    title: "Full-Stack Software Applications",
    description:
      "Production web systems with React, Next.js, Express, MongoDB, Firebase, compound database indexing, and zero-trust JWT authentication.",
  },
  {
    title: "Intelligent Systems & Interactive 3D",
    description:
      "Continuous WebGL and Three.js worlds choreographed with GSAP, decoupled Web Audio DSP engines, and state-driven interactive UIs.",
  },
  {
    title: "Data-Driven Applications",
    description:
      "Empirical analysis and interactive Tableau dashboards built from real datasets—including 45K+ delivery logs and 5K+ NASA records.",
  },
];

const TECHNICAL_WORLD_GROUPS = [
  {
    category: "Programming Languages",
    items: "Python, C, C++, JavaScript (ES6+), TypeScript, SQL",
  },
  {
    category: "Frontend Technologies",
    items: "React, Next.js (App Router), Three.js, React Three Fiber, GSAP, Tailwind CSS",
  },
  {
    category: "Backend Technologies",
    items: "Node.js, Express.js, RESTful APIs, JWT & Bcrypt Auth, Web Audio API",
  },
  {
    category: "AI & ML Technologies",
    items: "PyTorch, Scikit-learn, NumPy, Pandas, LLMs & RAG Architectures, Vector Search",
  },
  {
    category: "Databases & Dev Tools",
    items: "MongoDB Atlas, Firebase Firestore, PostgreSQL / MySQL, Git & GitHub, Tableau, Vercel",
  },
];

interface IntroductionReadingPanelProps {
  onClose: () => void;
  onBeginJourney: () => void;
  onJumpToScene: (sceneId: SceneId) => void;
  onButtonClickSound?: () => void;
}

export function IntroductionReadingPanel({
  onClose,
  onBeginJourney,
  onJumpToScene,
  onButtonClickSound,
}: IntroductionReadingPanelProps) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const bodySectionsRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const isClosingRef = useRef(false);

  // Smooth GSAP Entrance Choreography (respects prefers-reduced-motion)
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !panelRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (backdropRef.current) {
        tl.fromTo(backdropRef.current, { opacity: 0 }, { opacity: 1, duration: 0.28 });
      }

      tl.fromTo(
        panelRef.current,
        { opacity: 0, scale: 0.98, y: 16 },
        { opacity: 1, scale: 1, y: 0, duration: 0.38 },
        "-=0.18"
      );

      if (heroRef.current) {
        tl.fromTo(
          heroRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.34 },
          "-=0.22"
        );
      }

      if (bodySectionsRef.current) {
        const blocks = bodySectionsRef.current.querySelectorAll("[data-editorial-section]");
        if (blocks.length > 0) {
          tl.fromTo(
            blocks,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.3, stagger: 0.05 },
            "-=0.18"
          );
        }
      }

      if (footerRef.current) {
        tl.fromTo(
          footerRef.current,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.28 },
          "-=0.16"
        );
      }
    }, backdropRef);

    return () => ctx.revert();
  }, []);

  const runExitAndAction = (action: () => void) => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;
    onButtonClickSound?.();

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !panelRef.current) {
      action();
      return;
    }

    const tl = gsap.timeline({ onComplete: action });
    tl.to(panelRef.current, {
      opacity: 0,
      scale: 0.985,
      y: 10,
      duration: 0.2,
      ease: "power2.in",
    });
    if (backdropRef.current) {
      tl.to(
        backdropRef.current,
        { opacity: 0, duration: 0.16, ease: "power2.in" },
        "-=0.12"
      );
    }
  };

  return (
    <div
      ref={backdropRef}
      data-lenis-prevent
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      onClick={(e) => {
        if (e.target === backdropRef.current) {
          runExitAndAction(onClose);
        }
      }}
      className="pointer-events-auto fixed inset-0 z-40 flex items-center justify-center bg-[#050505]/74 backdrop-blur-[6px] sm:p-4 lg:p-6 overflow-hidden"
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="intro-panel-headline"
        className="relative w-screen h-[100dvh] sm:w-[95vw] sm:h-[90vh] lg:w-[92vw] lg:max-w-[1500px] lg:h-[90vh] overflow-y-auto overflow-x-hidden overscroll-contain touch-pan-y bg-[#050505]/94 border-0 sm:border sm:border-[#454A50]/60 sm:rounded-3xl shadow-[0_40px_120px_rgba(0,0,0,0.94)] px-6 py-6 sm:px-10 sm:py-8 lg:px-16 lg:py-10 xl:px-20 text-[#FFFFFF]"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 65% 40% at 16% 0%, rgba(225, 228, 232, 0.06), transparent 70%)",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#454A50]/50 pb-4 sm:pb-5">
          <p className="text-[13px] sm:text-[14px] lg:text-[15px] font-mono tracking-[0.22em] text-[#E1E4E8] uppercase">
            NEERAJ SINGH / HOME &amp; ABOUT
          </p>

          <button
            type="button"
            onClick={() => runExitAndAction(onClose)}
            aria-label="Close introduction panel"
            title="Close (Esc)"
            className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#17191D] hover:bg-[#454A50]/40 border border-[#454A50]/70 hover:border-[#E1E4E8]/60 text-[#AEB4BC] hover:text-white transition-colors"
          >
            <span className="hidden sm:inline text-[13px] font-mono uppercase tracking-wider">
              Close
            </span>
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Continuous Editorial Body */}
        <div className="py-7 sm:py-10 space-y-12 lg:space-y-16">
          {/* ========================================================= */}
          {/* SECTION 1 — INTRODUCTION                                  */}
          {/* ========================================================= */}
          <section
            ref={heroRef}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-end"
          >
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-4 sm:gap-5">
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-[#E1E4E8]/70 shrink-0 shadow-[0_0_24px_rgba(225,228,232,0.16)]">
                  <Image
                    src="/avatar.jpg"
                    alt="Neeraj Singh"
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-1">
                  <p className="text-[20px] sm:text-[24px] lg:text-[28px] font-medium font-sans text-[#E1E4E8] tracking-tight">
                    Software Developer &amp;{" "}
                    <span className="text-[#FFFFFF]">AI Engineer</span>
                  </p>
                  <p className="text-[13px] sm:text-[14px] font-mono text-[#AEB4BC] flex items-center gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#E1E4E8]" />
                      {PERSONAL_INFO.location}
                    </span>
                    <span className="text-[#454A50]">•</span>
                    <span>{PERSONAL_INFO.graduationYears}</span>
                  </p>
                </div>
              </div>

              <h1
                id="intro-panel-headline"
                className="text-[36px] sm:text-[48px] lg:text-[56px] xl:text-[62px] font-black font-sans tracking-[-0.03em] leading-[1.03] text-[#FFFFFF]"
              >
                THE PERSON BEHIND THE CODE.
              </h1>
            </div>

            <div className="lg:col-span-5 lg:pb-1 border-l-2 border-[#AEB4BC]/70 pl-5 sm:pl-7 space-y-4">
              <p className="text-[18px] sm:text-[20px] lg:text-[21px] xl:text-[22px] leading-[1.62] text-[#E1E4E8] font-sans font-light">
                I enjoy turning complex problems into meaningful software
                experiences. My journey combines software engineering,
                artificial intelligence, and a curiosity to build things that
                make a difference.
              </p>
              <div className="flex flex-wrap items-center gap-4 text-[13px] sm:text-[14px] font-mono text-[#E1E4E8]">
                <a
                  href={PERSONAL_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white hover:underline"
                >
                  <span>GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#AEB4BC]" />
                </a>
                <a
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white hover:underline"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#AEB4BC]" />
                </a>
                <a
                  href={PERSONAL_INFO.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white hover:underline"
                >
                  <span>LeetCode (159+)</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#AEB4BC]" />
                </a>
              </div>
            </div>
          </section>

          <div ref={bodySectionsRef} className="space-y-12 lg:space-y-16">
            {/* ========================================================= */}
            {/* SECTION 2 — WHO I AM                                      */}
            {/* ========================================================= */}
            <section
              data-editorial-section
              className="border-t border-[#454A50]/50 pt-8 lg:pt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12"
            >
              <div className="lg:col-span-4 space-y-2">
                <p className="text-[13px] lg:text-[14px] font-mono tracking-[0.2em] text-[#AEB4BC] uppercase">
                  01 // WHO I AM
                </p>
                <h2 className="text-[24px] sm:text-[28px] font-bold font-sans tracking-tight text-white">
                  Background &amp; Foundation
                </h2>
              </div>

              <div className="lg:col-span-8 space-y-4">
                <p className="text-[17px] sm:text-[18px] lg:text-[19px] leading-[1.66] text-[#E1E4E8] font-sans font-light">
                  I am a B.Tech Computer Science and Artificial Intelligence
                  student at{" "}
                  <span className="text-white font-medium">
                    {PERSONAL_INFO.university}
                  </span>{" "}
                  ({PERSONAL_INFO.graduationYears}). What began as a curiosity
                  about how software and mathematical models work beneath the
                  surface has grown into a disciplined practice of engineering
                  systems end-to-end.
                </p>
                <p className="text-[17px] sm:text-[18px] lg:text-[19px] leading-[1.66] text-[#AEB4BC] font-sans font-light">
                  My focus sits at the intersection of{" "}
                  <span className="text-[#FFFFFF]">software engineering</span>,{" "}
                  <span className="text-[#FFFFFF]">
                    artificial intelligence and machine learning
                  </span>
                  , and{" "}
                  <span className="text-[#FFFFFF]">full-stack development</span>
                  —building useful, empirical technology designed to solve real
                  operational problems cleanly.
                </p>
              </div>
            </section>

            {/* ========================================================= */}
            {/* SECTION 3 — MY JOURNEY                                    */}
            {/* ========================================================= */}
            <section
              data-editorial-section
              className="border-t border-[#454A50]/50 pt-8 lg:pt-10 space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="text-[13px] lg:text-[14px] font-mono tracking-[0.2em] text-[#AEB4BC] uppercase">
                    02 // MY JOURNEY
                  </p>
                  <h2 className="text-[24px] sm:text-[28px] font-bold font-sans tracking-tight text-white">
                    Education &amp; Key Milestones
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => runExitAndAction(() => onJumpToScene(3))}
                  className="inline-flex items-center gap-2 text-[14px] font-mono text-[#E1E4E8] hover:text-white transition-colors self-start sm:self-auto"
                >
                  <span>Enter The Origin Scene</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                {JOURNEY_DATA.slice(0, 4).map((milestone, idx) => (
                  <div
                    key={idx}
                    className="border-l border-[#454A50] pl-5 py-1 space-y-1.5"
                  >
                    <p className="text-[13px] font-mono text-[#E1E4E8] uppercase tracking-wider">
                      {milestone.year} • {milestone.organization}
                    </p>
                    <h3 className="text-[19px] sm:text-[21px] font-bold text-[#FFFFFF] leading-snug">
                      {milestone.title}
                    </h3>
                    <p className="text-[16px] sm:text-[17px] leading-[1.58] text-[#AEB4BC] font-sans">
                      {milestone.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* ========================================================= */}
            {/* SECTION 4 — WHAT I BUILD                                  */}
            {/* ========================================================= */}
            <section
              data-editorial-section
              className="border-t border-[#454A50]/50 pt-8 lg:pt-10 space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="text-[13px] lg:text-[14px] font-mono tracking-[0.2em] text-[#AEB4BC] uppercase">
                    03 // WHAT I BUILD
                  </p>
                  <h2 className="text-[24px] sm:text-[28px] font-bold font-sans tracking-tight text-white">
                    Systems &amp; Applications
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => runExitAndAction(() => onJumpToScene(4))}
                  className="inline-flex items-center gap-2 text-[14px] font-mono text-[#E1E4E8] hover:text-white transition-colors self-start sm:self-auto"
                >
                  <span>Explore Projects Chamber</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                {WHAT_I_BUILD.map((item, idx) => (
                  <div
                    key={idx}
                    className="border-b border-[#454A50]/50 pb-5 space-y-1.5"
                  >
                    <h3 className="text-[20px] sm:text-[22px] font-bold text-[#FFFFFF]">
                      {item.title}
                    </h3>
                    <p className="text-[16px] sm:text-[17px] leading-[1.58] text-[#AEB4BC]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* ========================================================= */}
            {/* SECTION 5 — MY TECHNICAL WORLD                            */}
            {/* ========================================================= */}
            <section
              data-editorial-section
              className="border-t border-[#454A50]/50 pt-8 lg:pt-10 space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="text-[13px] lg:text-[14px] font-mono tracking-[0.2em] text-[#AEB4BC] uppercase">
                    04 // MY TECHNICAL WORLD
                  </p>
                  <h2 className="text-[24px] sm:text-[28px] font-bold font-sans tracking-tight text-white">
                    Core Stack Overview
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => runExitAndAction(() => onJumpToScene(5))}
                  className="inline-flex items-center gap-2 text-[14px] font-mono text-[#E1E4E8] hover:text-white transition-colors self-start sm:self-auto"
                >
                  <span>Explore Skills Chamber</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-5">
                {TECHNICAL_WORLD_GROUPS.map((group, idx) => (
                  <div key={idx} className="space-y-1">
                    <h3 className="text-[15px] sm:text-[16px] font-mono font-semibold text-[#FFFFFF] uppercase tracking-wide">
                      {group.category}
                    </h3>
                    <p className="text-[16px] sm:text-[17px] leading-[1.58] text-[#AEB4BC]">
                      {group.items}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* ========================================================= */}
            {/* SECTION 6 — BEYOND THE CODE                               */}
            {/* ========================================================= */}
            <section
              data-editorial-section
              className="border-t border-[#454A50]/50 pt-8 lg:pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
            >
              <div className="lg:col-span-6 space-y-4">
                <p className="text-[13px] lg:text-[14px] font-mono tracking-[0.2em] text-[#AEB4BC] uppercase">
                  05 // BEYOND THE CODE
                </p>
                <h2 className="text-[24px] sm:text-[28px] font-bold font-sans tracking-tight text-white">
                  What Motivates Me
                </h2>
                <p className="text-[17px] sm:text-[18px] leading-[1.65] text-[#E1E4E8] font-sans font-light">
                  I am driven by turning abstract theory into tangible, reliable
                  software—whether diagnosing congestion across 45,000+ delivery
                  records, tuning compound MongoDB indexes for millisecond query
                  speeds, or crafting a responsive 3D web interface where
                  engineering precision meets visual storytelling.
                </p>
                <p className="text-[16px] sm:text-[17px] leading-[1.62] text-[#AEB4BC]">
                  Looking ahead, I am actively seeking{" "}
                  <span className="text-[#FFFFFF]">
                    Software Development Engineer (SDE)
                  </span>{" "}
                  and{" "}
                  <span className="text-[#FFFFFF]">
                    AI / Machine Learning Engineering
                  </span>{" "}
                  internship opportunities to contribute to production codebases
                  and learn alongside strong engineering teams.
                </p>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <p className="text-[13px] lg:text-[14px] font-mono tracking-[0.2em] text-[#AEB4BC] uppercase">
                  CURRENTLY LEARNING &amp; EXPLORING
                </p>
                <div className="divide-y divide-[#454A50]/50 border-y border-[#454A50]/50">
                  {PERSONAL_INFO.currentlyLearning.map((item, idx) => (
                    <div
                      key={idx}
                      className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                    >
                      <span className="text-[17px] sm:text-[18px] font-medium text-[#FFFFFF]">
                        {item.name}
                      </span>
                      <span className="text-[13px] sm:text-[14px] font-mono text-[#E1E4E8]">
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ========================================================= */}
            {/* SECTION 7 — EXPLORE MY WORLD                              */}
            {/* ========================================================= */}
            <section
              data-editorial-section
              className="border-t border-[#454A50]/50 pt-8 lg:pt-10 space-y-6"
            >
              <div className="space-y-1.5">
                <p className="text-[13px] lg:text-[14px] font-mono tracking-[0.2em] text-[#AEB4BC] uppercase">
                  06 // EXPLORE MY WORLD
                </p>
                <h2 className="text-[24px] sm:text-[28px] font-bold font-sans tracking-tight text-white">
                  Navigate Directly to Any Chamber
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-4">
                {EXPLORE_WORLD_LINKS.map((item) => (
                  <button
                    key={item.number}
                    type="button"
                    onClick={() =>
                      runExitAndAction(() => onJumpToScene(item.targetSceneId))
                    }
                    className="group text-left border-b border-[#454A50]/50 hover:border-[#E1E4E8]/80 hover:bg-[#17191D]/70 px-3 -mx-3 py-4 rounded-xl transition-all duration-200 flex items-start gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E1E4E8]"
                  >
                    <span className="text-[22px] sm:text-[26px] font-mono font-bold leading-none text-[#AEB4BC] group-hover:text-[#FFFFFF] transition-colors shrink-0 pt-0.5">
                      {item.number}
                    </span>

                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[19px] sm:text-[21px] font-bold font-sans tracking-tight text-[#FFFFFF]">
                          {item.label}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-[#AEB4BC] opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-[#FFFFFF] transition-all duration-200 shrink-0" />
                      </div>
                      <p className="text-[15px] sm:text-[16px] text-[#AEB4BC] group-hover:text-[#E1E4E8] transition-colors">
                        {item.subtitle}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Closing Bar */}
        <footer
          ref={footerRef}
          className="border-t border-[#454A50]/50 pt-5 sm:pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <p className="text-[13px] sm:text-[14px] lg:text-[15px] font-mono tracking-[0.22em] text-[#E1E4E8] uppercase">
            AN INTERACTIVE 3D EXPERIENCE
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="/resume.pdf"
              download
              onClick={() => onButtonClickSound?.()}
              className="px-5 py-3 rounded-full bg-[#17191D] hover:bg-[#454A50]/40 border border-[#454A50] hover:border-[#E1E4E8] text-[#E1E4E8] hover:text-white font-mono text-[13px] sm:text-[14px] uppercase tracking-wider transition-all flex items-center gap-2.5"
            >
              <FileDown className="w-4 h-4 text-[#E1E4E8]" />
              <span>DOWNLOAD RESUME</span>
            </a>

            <button
              type="button"
              onClick={() => runExitAndAction(onBeginJourney)}
              className="group px-7 sm:px-8 py-3 rounded-full bg-gradient-to-r from-[#E1E4E8] to-[#FFFFFF] text-[#050505] font-mono text-[13px] sm:text-[14px] font-bold tracking-widest uppercase hover:brightness-105 active:scale-[0.98] transition-all flex items-center gap-3 shadow-[0_8px_28px_rgba(225,228,232,0.2)] hover:shadow-[0_10px_34px_rgba(255,255,255,0.28)]"
            >
              <span>BEGIN THE JOURNEY</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
