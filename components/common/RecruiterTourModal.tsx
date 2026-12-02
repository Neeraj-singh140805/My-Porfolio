"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  X,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  FileText,
  Mail,
  Zap,
  Copy,
  Check,
  ExternalLink,
  Code2,
  Github,
  Linkedin,
} from "lucide-react";
import { soundFx } from "@/lib/sounds";
import { useChapter } from "@/lib/chapterContext";
import { PROJECTS_DATA, PERSONAL_INFO, Project } from "@/data/portfolioData";

interface RecruiterTourModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject?: (project: Project) => void;
  onOpenConnectionHub?: () => void;
}

interface TourSlide {
  id: string;
  projectId?: string;
  category: string;
  title: string;
  headline: string;
  image: string;
  caption: string;
  contributions: string[];
  tech: string[];
  metric: string;
  metricLabel: string;
}

const TOUR_SLIDES: TourSlide[] = [
  {
    id: "zomato",
    projectId: "zomato-analytics",
    category: "01 // Operational Data Science",
    title: "Zomato Delivery Analytics (45K+ Records)",
    headline: "Diagnosed non-linear traffic and storm weather delivery bottlenecks.",
    image: "/projects/zomato.png",
    caption:
      "Dissected 45,000+ transactional delivery trips to evaluate how rain and road congestion index cause standard ~26-minute dispatch schedules to escalate to ~47 minutes.",
    contributions: [
      "Engineered automated ETL data cleaning pipelines across 45,000+ raw records",
      "Modeled adverse weather latency impact showing non-linear +35% to +48% delays",
      "Constructed multi-parameter Tableau KPI executive scorecards",
    ],
    tech: ["Tableau", "Excel", "Data Analytics", "Statistical Modeling", "Python"],
    metric: "45,000+",
    metricLabel: "Records Analyzed (Avg Rating: 4.63)",
  },
  {
    id: "exoplanet",
    projectId: "exoplanet-discovery",
    category: "02 // Astronomical Data Science",
    title: "NASA Exoplanet Archive Bias Study",
    headline: "Uncovered instrumental detection bias across 5,000+ verified planets.",
    image: "/projects/exoplanet.png",
    caption:
      "Investigated five decades of planetary discoveries across 7 observation regimes to demonstrate radial velocity bias toward massive Hot Jupiters and confirm Transit method dominance post-2009 (>70%).",
    contributions: [
      "Standardized multi-unit astronomical archives (Jupiter masses vs. Earth masses)",
      "Isolated telescope sensitivity thresholds from true physical planetary distributions",
      "Published Looker Studio & Tableau observational frequency reports",
    ],
    tech: ["Tableau", "Looker Studio", "Excel", "Data Cleaning", "Astronomy Archives"],
    metric: "> 70%",
    metricLabel: "Transit Method Share Post-2009",
  },
  {
    id: "production",
    projectId: "harmonix-audio",
    category: "03 // Full-Stack Systems & Audio AI",
    title: "Harmonix Audio & Wellora Health",
    headline: "Engineered scalable web applications with sub-100ms API response latencies.",
    image: "/projects/harmonix.png",
    caption:
      "Architected Harmonix (cloud-synced web audio player with Web Audio API) and Wellora (MERN fitness platform with secure JWT auth and habit tracking loops).",
    contributions: [
      "Separated audio render state from audio buffer clocks to ensure 60 FPS playback",
      "Engineered Express/Node REST backend with indexed MongoDB queries for fitness streaks",
      "Built grounded RAG assistant (Neeraj.AI) with vector chunking and strict guardrails",
    ],
    tech: ["React", "Next.js", "Node.js", "Express", "MongoDB", "Firebase", "JWT"],
    metric: "< 120ms",
    metricLabel: "Audio Latency & <95ms API Response",
  },
  {
    id: "summary",
    category: "04 // Candidate Executive Summary",
    title: "Why Hire Neeraj Singh as an AI Engineer",
    headline: "Strong Computer Science fundamentals paired with proven execution velocity.",
    image: "/avatar.jpg",
    caption:
      "B.Tech in Computer Science & Artificial Intelligence at Newton School of Technology (2024–2028). Dedicated to bridging machine learning research with reliable production software.",
    contributions: [
      "159+ LeetCode DSA algorithmic challenges solved across graphs, DP, and trees",
      "483+ verified hours of coding, data modeling, and prototype engineering",
      "IIT Roorkee Cognizance 2026 certification & NST AI Hackathon competitor",
      "Deloitte Australia enterprise data analytics simulation completed",
    ],
    tech: ["Python", "Machine Learning", "PyTorch", "React", "Next.js", "Tableau"],
    metric: "159+",
    metricLabel: "DSA Solved • 17+ Projects • 483+ Hours",
  },
];

export function RecruiterTourModal({
  isOpen,
  onClose,
  onSelectProject,
  onOpenConnectionHub,
}: RecruiterTourModalProps) {
  const { goToChapter } = useChapter();
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [progress, setProgress] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const durationPerSlideMs = 7500;
  const intervalStepMs = 100;

  // Auto-play timer (pauses when user hovers or isPlaying is false)
  useEffect(() => {
    if (!isOpen || !isPlaying || isHovered) return;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setCurrentSlideIndex((idx) => {
            if (idx >= TOUR_SLIDES.length - 1) {
              setIsPlaying(false);
              return idx;
            }
            return idx + 1;
          });
          return 0;
        }
        return prev + (intervalStepMs / durationPerSlideMs) * 100;
      });
    }, intervalStepMs);

    return () => clearInterval(timer);
  }, [isOpen, isPlaying, isHovered, currentSlideIndex]);

  // Reset when opened
  useEffect(() => {
    if (isOpen) {
      setCurrentSlideIndex(0);
      setProgress(0);
      setIsPlaying(true);
    }
  }, [isOpen]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        nextSlide();
      } else if (e.key === "ArrowLeft") {
        prevSlide();
      } else if (e.code === "Space") {
        e.preventDefault();
        setIsPlaying((p) => !p);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, currentSlideIndex]);

  const nextSlide = () => {
    soundFx.playClick();
    setProgress(0);
    setCurrentSlideIndex((prev) => Math.min(prev + 1, TOUR_SLIDES.length - 1));
  };

  const prevSlide = () => {
    soundFx.playClick();
    setProgress(0);
    setCurrentSlideIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleCopyEmail = () => {
    soundFx.playClick();
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleLaunchCaseStudy = (projectId?: string) => {
    if (!projectId || !onSelectProject) return;
    const project = PROJECTS_DATA.find((p) => p.id === projectId);
    if (project) {
      soundFx.playClick();
      onClose();
      onSelectProject(project);
    }
  };

  if (!isOpen) return null;

  const currentSlide = TOUR_SLIDES[currentSlideIndex];
  const isFinalSlide = currentSlideIndex === TOUR_SLIDES.length - 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200"
    >
      <div
        className="relative w-full max-w-4xl rounded-3xl border border-white/10 bg-[#080B14] shadow-2xl overflow-hidden flex flex-col font-sans"
        onClick={(e) => e.stopPropagation()}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Top Header & Progress Stepper */}
        <div className="px-5 sm:px-6 py-4 border-b border-white/10 bg-white/[0.02] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-[#E1E4E8]/20 text-[#E1E4E8] border border-[#454A50]">
              <Zap className="w-4 h-4 animate-pulse" />
            </div>
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-2">
                <span>Recruiter Express (30s Executive Summary)</span>
                <span className="text-[10px] font-mono text-[#FFFFFF] bg-[#17191D]/90 px-2 py-0.5 rounded border border-[#454A50]">
                  Slide {currentSlideIndex + 1} of {TOUR_SLIDES.length}
                </span>
                {isHovered && isPlaying && (
                  <span className="text-[10px] font-mono text-white/40 hidden sm:inline">
                    (Paused on hover)
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Play/Pause Button */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors"
              title={isPlaying ? "Pause Tour [Space]" : "Resume Tour [Space]"}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>

            {/* Close Button */}
            <button
              onClick={() => {
                soundFx.playClick();
                onClose();
              }}
              className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors"
              title="Exit Tour [Esc]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Step Progress Bars */}
        <div className="grid grid-cols-4 gap-1 px-5 sm:px-6 pt-3">
          {TOUR_SLIDES.map((slide, idx) => {
            const isCompleted = idx < currentSlideIndex;
            const isCurrent = idx === currentSlideIndex;
            return (
              <div
                key={slide.id}
                onClick={() => {
                  soundFx.playClick();
                  setCurrentSlideIndex(idx);
                  setProgress(0);
                }}
                className="h-1 rounded-full bg-white/10 overflow-hidden cursor-pointer"
                title={`Go to ${slide.title}`}
              >
                <div
                  className="h-full bg-[#E1E4E8] transition-all duration-100 shadow-[0_0_8px_#22d3ee]"
                  style={{
                    width: isCompleted ? "100%" : isCurrent ? `${progress}%` : "0%",
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Slide Content Body */}
        <div className="p-5 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center min-h-[420px] max-h-[70vh] overflow-y-auto">
          {/* Left Column: Story & Key Takeaways (7 cols) */}
          <div className="md:col-span-7 space-y-4 sm:space-y-5">
            <div className="space-y-1.5">
              <span className="text-xs font-mono uppercase tracking-wider text-[#E1E4E8] font-semibold">
                {currentSlide.category}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white font-display">
                {currentSlide.title}
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-cyan-200">
                {currentSlide.headline}
              </p>
            </div>

            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
              {currentSlide.caption}
            </p>

            {/* Key Contributions */}
            <div className="space-y-1.5 p-3.5 rounded-xl border border-white/5 bg-white/[0.02]">
              <div className="text-[10px] font-mono uppercase text-white/40 tracking-wider">
                Key Engineering Highlights:
              </div>
              {currentSlide.contributions.map((c, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-white/80">
                  <span className="text-[#E1E4E8] font-mono mt-0.5 font-bold">›</span>
                  <span>{c}</span>
                </div>
              ))}
            </div>

            {/* Metric Chip & Interactive Jump */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="px-3.5 py-1.5 rounded-xl border border-white/10 bg-white/[0.03]">
                <div className="text-base sm:text-lg font-bold font-mono text-[#FFFFFF]">
                  {currentSlide.metric}
                </div>
                <div className="text-[10px] font-mono text-white/40">
                  {currentSlide.metricLabel}
                </div>
              </div>

              {/* If project slide: Quick Case Study trigger */}
              {currentSlide.projectId && onSelectProject && (
                <button
                  onClick={() => handleLaunchCaseStudy(currentSlide.projectId)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#17191D] border border-[#454A50] text-[#FFFFFF] text-xs font-mono font-semibold hover:bg-[#E1E4E8]/20 transition-all"
                >
                  <span>Launch Deep-Dive Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Visual Frame (5 cols) */}
          <div className="md:col-span-5 flex justify-center items-center">
            <div className="relative w-full h-56 sm:h-72 rounded-2xl overflow-hidden border border-white/10 bg-black/50 shadow-2xl">
              <Image
                src={currentSlide.image}
                alt={currentSlide.title}
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

              {/* Overlay Chip on Image */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-white/70 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10">
                <span className="truncate">{currentSlide.title}</span>
                <span className="text-[#E1E4E8] font-bold ml-2">VERIFIED</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Navigation Bar */}
        <div className="px-5 sm:px-6 py-4 border-t border-white/10 bg-white/[0.02] flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Back/Next buttons */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-start">
            <button
              onClick={prevSlide}
              disabled={currentSlideIndex === 0}
              className="px-3 py-1.5 rounded-xl text-xs font-mono border border-white/10 hover:bg-white/5 text-white/70 hover:text-white disabled:opacity-20 flex items-center gap-1 transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <button
              onClick={nextSlide}
              disabled={currentSlideIndex === TOUR_SLIDES.length - 1}
              className="px-3 py-1.5 rounded-xl text-xs font-mono border border-white/10 hover:bg-white/5 text-white/70 hover:text-white disabled:opacity-20 flex items-center gap-1 transition-all"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Action Links / Contact */}
          {isFinalSlide ? (
            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end">
              {/* Copy Email Button */}
              <button
                onClick={handleCopyEmail}
                className="px-3 py-2 rounded-xl text-xs font-mono border border-white/10 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white flex items-center gap-1.5 transition-colors"
                title="Copy Neeraj's Email"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              {/* Resume Download */}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl text-xs font-mono border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-200 flex items-center gap-1.5 transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-emerald-400" />
                <span>Resume (PDF)</span>
              </a>

              {/* Open Contact Channel */}
              <button
                onClick={() => {
                  soundFx.playClick();
                  onClose();
                  if (onOpenConnectionHub) {
                    onOpenConnectionHub();
                  } else {
                    goToChapter("chapter-08");
                  }
                }}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#E1E4E8] to-[#FFFFFF] hover:brightness-105 text-white flex items-center gap-1.5 shadow-[0_0_15px_rgba(225,228,232,0.3)] transition-all"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Transmit Inquiry</span>
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                soundFx.playClick();
                onClose();
                goToChapter("chapter-04");
              }}
              className="text-xs font-mono text-white/40 hover:text-white transition-colors self-end sm:self-center"
            >
              Exit Tour to Full Metropolis &rsaquo;
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
