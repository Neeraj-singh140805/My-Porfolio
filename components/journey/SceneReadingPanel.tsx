"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ExternalLink,
  FileDown,
  Github,
  Loader2,
  Send,
  X,
} from "lucide-react";
import { buildProjectReadingPayload, ReadingPayload, SceneId } from "./types";
import { EMAIL_REGEX, sendContactEmail } from "@/lib/emailjs";
import { EngineeringBlueprintView } from "./EngineeringBlueprintView";
import {
  AchievementGalleryFilter,
  AchievementsGalleryView,
} from "./AchievementsGalleryView";
import {
  ProjectDiscipline,
  PROJECTS_DATA,
} from "@/data/portfolioData";

interface SceneReadingPanelProps {
  activeSceneId: SceneId;
  navLabel: string;
  readingPayload: ReadingPayload;
  selectedProjectIndex: number;
  onSelectProject: (index: number, payload: ReadingPayload) => void;
  selectedAchievementCategory: AchievementGalleryFilter;
  onSelectAchievementCategory: (cat: AchievementGalleryFilter) => void;
  onClose: () => void;
  onButtonClickSound?: () => void;
}

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    honeypot: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMsg, setStatusMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setStatus("error");
      setStatusMsg(
        "Please fill in all required fields: Full Name, Email Address, Subject, and Message."
      );
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setStatus("error");
      setStatusMsg("Please enter a valid email address.");
      return;
    }

    if (formData.honeypot.trim().length > 0) {
      setStatus("success");
      setStatusMsg("MESSAGE SENT SUCCESSFULLY. I'll get back to you soon.");
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        honeypot: "",
      });
      return;
    }

    setIsSubmitting(true);
    setStatus("idle");
    setStatusMsg("");

    try {
      await sendContactEmail({
        name: trimmedName,
        email: trimmedEmail,
        subject: trimmedSubject,
        message: trimmedMessage,
      });

      setStatus("success");
      setStatusMsg("MESSAGE SENT SUCCESSFULLY. I'll get back to you soon.");
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        honeypot: "",
      });
    } catch {
      setStatus("error");
      setStatusMsg("MESSAGE COULD NOT BE SENT. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 pt-2">
      <input
        type="text"
        name="honeypot"
        value={formData.honeypot}
        onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="journey-contact-name"
            className="block text-[13px] font-mono text-[#AEB4BC] uppercase mb-1.5"
          >
            Full Name *
          </label>
          <input
            id="journey-contact-name"
            name="name"
            type="text"
            required
            disabled={isSubmitting}
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            onKeyDown={(e) => e.stopPropagation()}
            placeholder="e.g. Elena Rostova"
            className="w-full px-4 py-3 rounded-xl bg-[#17191D]/80 border border-[#454A50]/70 hover:border-[#AEB4BC]/70 focus:border-[#E1E4E8] focus:outline-none disabled:opacity-60 text-white text-[15px] font-sans transition-colors"
          />
        </div>
        <div>
          <label
            htmlFor="journey-contact-email"
            className="block text-[13px] font-mono text-[#AEB4BC] uppercase mb-1.5"
          >
            Email Address *
          </label>
          <input
            id="journey-contact-email"
            name="email"
            type="email"
            required
            disabled={isSubmitting}
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            onKeyDown={(e) => e.stopPropagation()}
            placeholder="elena@company.com"
            className="w-full px-4 py-3 rounded-xl bg-[#17191D]/80 border border-[#454A50]/70 hover:border-[#AEB4BC]/70 focus:border-[#E1E4E8] focus:outline-none disabled:opacity-60 text-white text-[15px] font-sans transition-colors"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="journey-contact-subject"
          className="block text-[13px] font-mono text-[#AEB4BC] uppercase mb-1.5"
        >
          Subject *
        </label>
        <input
          id="journey-contact-subject"
          name="subject"
          type="text"
          required
          disabled={isSubmitting}
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          onKeyDown={(e) => e.stopPropagation()}
          placeholder="e.g. Software Engineer / AI Internship Opportunity"
          className="w-full px-4 py-3 rounded-xl bg-[#17191D]/80 border border-[#454A50]/70 hover:border-[#AEB4BC]/70 focus:border-[#E1E4E8] focus:outline-none disabled:opacity-60 text-white text-[15px] font-sans transition-colors"
        />
      </div>

      <div>
        <label
          htmlFor="journey-contact-message"
          className="block text-[13px] font-mono text-[#AEB4BC] uppercase mb-1.5"
        >
          Message *
        </label>
        <textarea
          id="journey-contact-message"
          name="message"
          required
          rows={4}
          disabled={isSubmitting}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          onKeyDown={(e) => e.stopPropagation()}
          placeholder="Discuss an internship role, collaborative project, or engineering question..."
          className="w-full px-4 py-3 rounded-xl bg-[#17191D]/80 border border-[#454A50]/70 hover:border-[#AEB4BC]/70 focus:border-[#E1E4E8] focus:outline-none disabled:opacity-60 text-white text-[15px] font-sans transition-colors resize-none"
        />
      </div>

      {status === "success" && (
        <div
          role="status"
          className="p-3.5 rounded-xl bg-[#17191D] border border-[#E1E4E8]/55 text-[#FFFFFF] font-mono text-sm flex items-center gap-2.5"
        >
          <CheckCircle2 className="w-4 h-4 text-[#E1E4E8] shrink-0" />
          <span>{statusMsg}</span>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="p-3.5 rounded-xl bg-[#17191D] border border-[#AEB4BC]/55 text-[#E1E4E8] font-mono text-sm flex items-center gap-2.5"
        >
          <X className="w-4 h-4 shrink-0" />
          <span>{statusMsg}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-gradient-to-r from-[#E1E4E8] to-[#FFFFFF] hover:brightness-105 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed text-[#050505] font-mono text-[13px] font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2.5 shadow-[0_8px_24px_rgba(225,228,232,0.2)]"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>SENDING MESSAGE...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>TRANSMIT MESSAGE DIRECTLY</span>
          </>
        )}
      </button>
    </form>
  );
}

export function SceneReadingPanel({
  activeSceneId,
  navLabel,
  readingPayload,
  selectedProjectIndex,
  onSelectProject,
  selectedAchievementCategory,
  onSelectAchievementCategory,
  onClose,
  onButtonClickSound,
}: SceneReadingPanelProps) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const isClosingRef = useRef(false);

  const activeProjectRecord =
    PROJECTS_DATA.find((p) => p.id === readingPayload.projectId) ||
    PROJECTS_DATA[selectedProjectIndex] ||
    PROJECTS_DATA[0];

  const [activeDiscipline, setActiveDiscipline] = useState<ProjectDiscipline>(
    readingPayload.projectDiscipline || activeProjectRecord?.discipline || "software-development"
  );

  useEffect(() => {
    const nextDiscipline =
      readingPayload.projectDiscipline || activeProjectRecord?.discipline;
    if (nextDiscipline) {
      setActiveDiscipline(nextDiscipline);
    }
  }, [readingPayload.projectDiscipline, readingPayload.projectId, activeProjectRecord?.discipline]);

  const handleSelectProjectItem = (projId: string) => {
    const idx = PROJECTS_DATA.findIndex((p) => p.id === projId);
    if (idx === -1) return;
    const proj = PROJECTS_DATA[idx];
    onButtonClickSound?.();
    setActiveDiscipline(proj.discipline);
    onSelectProject(idx, buildProjectReadingPayload(proj));
  };

  const handleSelectDiscipline = (discipline: ProjectDiscipline) => {
    if (activeDiscipline === discipline) return;
    onButtonClickSound?.();
    setActiveDiscipline(discipline);
    const firstMatchIdx = PROJECTS_DATA.findIndex((p) => p.discipline === discipline);
    if (firstMatchIdx !== -1) {
      onSelectProject(firstMatchIdx, buildProjectReadingPayload(PROJECTS_DATA[firstMatchIdx]));
    }
  };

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
        { opacity: 0, scale: 0.975, y: 18 },
        { opacity: 1, scale: 1, y: 0, duration: 0.38 },
        "-=0.18"
      );
    }, backdropRef);

    return () => ctx.revert();
  }, []);

  const runExit = () => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;
    onButtonClickSound?.();

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !panelRef.current) {
      onClose();
      return;
    }

    const tl = gsap.timeline({ onComplete: onClose });
    tl.to(panelRef.current, {
      opacity: 0,
      scale: 0.985,
      y: 10,
      duration: 0.2,
      ease: "power2.in",
    });
    if (backdropRef.current) {
      tl.to(backdropRef.current, { opacity: 0, duration: 0.16 }, "-=0.12");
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
          runExit();
        }
      }}
      className="pointer-events-auto fixed inset-0 z-40 flex items-center justify-center bg-[#050505]/74 backdrop-blur-[6px] sm:p-4 lg:p-6 overflow-hidden"
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="scene-panel-title"
        className="relative w-screen h-[100dvh] sm:w-[95vw] sm:h-[90vh] lg:w-[92vw] lg:max-w-[1500px] lg:h-[90vh] overflow-y-auto overflow-x-hidden overscroll-contain touch-pan-y bg-[#050505]/94 border-0 sm:border sm:border-[#454A50]/60 sm:rounded-3xl shadow-[0_40px_120px_rgba(0,0,0,0.94)] px-6 py-7 sm:px-10 sm:py-9 lg:px-14 lg:py-11 xl:px-16 text-[#FFFFFF]"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 65% 45% at 18% 0%, rgba(225, 228, 232, 0.06), transparent 70%)",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {/* Top Header */}
        <header className="flex items-start justify-between gap-6 border-b border-[#454A50]/50 pb-5 sm:pb-6">
          <div className="space-y-2 min-w-0">
            <span className="block text-[13px] sm:text-[14px] lg:text-[15px] font-mono text-[#E1E4E8] uppercase tracking-[0.2em]">
              {readingPayload.eyebrow ||
                `// ${navLabel} • ${readingPayload.category || "ARCHIVE"}`}
            </span>
            <h2
              id="scene-panel-title"
              className="text-[28px] sm:text-[38px] lg:text-[46px] font-black font-sans text-white leading-[1.08] tracking-tight"
            >
              {readingPayload.title}
            </h2>
            {readingPayload.subtitle && (
              <p className="text-[16px] sm:text-[19px] lg:text-[22px] text-[#AEB4BC] font-sans font-light leading-snug max-w-4xl">
                {readingPayload.subtitle}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={runExit}
            aria-label="Close details panel"
            title="Close (Esc)"
            className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#17191D] hover:bg-[#454A50]/40 border border-[#454A50]/70 hover:border-[#E1E4E8]/60 text-[#AEB4BC] hover:text-white transition-colors shrink-0"
          >
            <span className="hidden sm:inline text-[13px] font-mono uppercase tracking-wider">
              Close
            </span>
            <X className="w-5 h-5" />
          </button>
        </header>

        {/* Two-Category Project Selector when inspecting Scene 04 / Projects */}
        {activeSceneId === 4 && (
          <div className="py-4 border-b border-[#454A50]/50 space-y-4">
            {/* Prominent Category Switcher */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="text-[12px] font-mono text-[#AEB4BC] uppercase tracking-[0.2em]">
                SELECT ENGINEERING DISCIPLINE
              </div>
              <div className="text-[11px] font-mono text-[#AEB4BC]/80">
                Two Core Strengths • Software Engineering &amp; Data Analytics
              </div>
            </div>

            <div
              role="tablist"
              aria-label="Project Categories"
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              {(
                [
                  {
                    id: "software-development" as ProjectDiscipline,
                    num: "CATEGORY 01",
                    label: "SOFTWARE DEVELOPMENT",
                    subtitle: "Full-Stack Products & Interactive AI Lab",
                    count: "3 Core • 2 Lab",
                  },
                  {
                    id: "data-analytics" as ProjectDiscipline,
                    num: "CATEGORY 02",
                    label: "DATA ANALYTICS",
                    subtitle: "BI Dashboards & Empirical Data Studies",
                    count: "3 Studies",
                  },
                ]
              ).map((cat) => {
                const isSelected = activeDiscipline === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectDiscipline(cat.id)}
                    className={`group px-4 py-3.5 rounded-2xl border text-left transition-all duration-300 motion-reduce:transition-none flex items-center justify-between gap-3 ${
                      isSelected
                        ? "bg-[#E1E4E8] text-[#050505] border-[#FFFFFF] shadow-[0_10px_28px_rgba(225,228,232,0.16)]"
                        : "bg-[#17191D]/90 text-[#AEB4BC] border-[#454A50]/70 hover:border-[#E1E4E8]/60 hover:text-[#FFFFFF]"
                    }`}
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div
                        className={`text-[10px] font-mono uppercase tracking-[0.2em] ${
                          isSelected ? "text-[#050505]/70" : "text-[#AEB4BC]"
                        }`}
                      >
                        {cat.num}
                      </div>
                      <div className="text-[14px] sm:text-[15px] font-mono font-bold tracking-wider truncate">
                        {cat.label}
                      </div>
                      <div
                        className={`text-[12px] font-sans truncate ${
                          isSelected ? "text-[#050505]/75" : "text-[#AEB4BC]/80"
                        }`}
                      >
                        {cat.subtitle}
                      </div>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-mono shrink-0 border ${
                        isSelected
                          ? "bg-[#050505] text-[#FFFFFF] border-[#050505]"
                          : "bg-[#050505]/70 text-[#E1E4E8] border-[#454A50]/70"
                      }`}
                    >
                      {cat.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Category-Filtered Project Selector */}
            <div
              key={activeDiscipline}
              className="space-y-3 transition-opacity duration-300 motion-reduce:transition-none"
            >
              {activeDiscipline === "software-development" ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                    {PROJECTS_DATA.filter(
                      (p) => p.discipline === "software-development" && !p.isExperiment
                    ).map((proj, idx) => {
                      const isActive = activeProjectRecord?.id === proj.id;
                      const shortTitle = proj.title.split("—")[0].trim();
                      return (
                        <button
                          key={proj.id}
                          type="button"
                          onClick={() => handleSelectProjectItem(proj.id)}
                          className={`p-3.5 rounded-xl text-left font-mono transition-all duration-200 motion-reduce:transition-none border ${
                            isActive
                              ? "bg-[#E1E4E8] text-[#050505] border-[#FFFFFF] font-bold shadow-[0_6px_20px_rgba(225,228,232,0.18)]"
                              : proj.isLatest
                              ? "bg-[#17191D] text-[#FFFFFF] border-[#E1E4E8]/55 hover:border-[#FFFFFF]"
                              : "bg-[#17191D]/85 text-[#AEB4BC] border-[#454A50]/60 hover:text-white hover:border-[#AEB4BC]/70"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-[11px] opacity-75">0{idx + 1}</span>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider ${
                                isActive
                                  ? "bg-[#050505] text-[#FFFFFF]"
                                  : proj.isLatest
                                  ? "bg-[#E1E4E8]/15 text-[#FFFFFF] border border-[#E1E4E8]/45"
                                  : "bg-[#050505]/70 text-[#AEB4BC] border border-[#454A50]/70"
                              }`}
                            >
                              {proj.isLatest ? "Latest • Live" : proj.statusLabel || proj.badge}
                            </span>
                          </div>
                          <span className="truncate block text-[14px] font-bold">
                            {shortTitle}
                          </span>
                          <span
                            className={`truncate block text-[11px] font-sans mt-0.5 ${
                              isActive ? "text-[#050505]/75" : "text-[#AEB4BC]"
                            }`}
                          >
                            {proj.tagline}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Preserved Interactive Experiments inside Software Development */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 pt-1">
                    <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#AEB4BC] shrink-0">
                      Interactive Experiments:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 flex-1">
                      {PROJECTS_DATA.filter(
                        (p) => p.discipline === "software-development" && p.isExperiment
                      ).map((proj) => {
                        const isActive = activeProjectRecord?.id === proj.id;
                        const shortTitle = proj.title.replace("[Lab Demo]", "").trim();
                        return (
                          <button
                            key={proj.id}
                            type="button"
                            onClick={() => handleSelectProjectItem(proj.id)}
                            className={`px-3 py-2 rounded-lg text-left font-mono transition-all duration-200 motion-reduce:transition-none border flex items-center justify-between gap-2 ${
                              isActive
                                ? "bg-[#E1E4E8] text-[#050505] border-[#FFFFFF] font-bold"
                                : "bg-[#17191D]/60 text-[#AEB4BC] border-[#454A50]/50 hover:text-white hover:border-[#AEB4BC]/60"
                            }`}
                          >
                            <span className="truncate text-[12px]">{shortTitle}</span>
                            <span
                              className={`px-1.5 py-0.5 rounded text-[10px] uppercase shrink-0 ${
                                isActive
                                  ? "bg-[#050505] text-[#FFFFFF]"
                                  : "bg-[#050505]/70 text-[#AEB4BC] border border-[#454A50]/60"
                              }`}
                            >
                              Lab Demo
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                  {PROJECTS_DATA.filter((p) => p.discipline === "data-analytics").map(
                    (proj, idx) => {
                      const isActive = activeProjectRecord?.id === proj.id;
                      const shortTitle = proj.title.split("—")[0].trim();
                      return (
                        <button
                          key={proj.id}
                          type="button"
                          onClick={() => handleSelectProjectItem(proj.id)}
                          className={`p-3.5 rounded-xl text-left font-mono transition-all duration-200 motion-reduce:transition-none border ${
                            isActive
                              ? "bg-[#E1E4E8] text-[#050505] border-[#FFFFFF] font-bold shadow-[0_6px_20px_rgba(225,228,232,0.18)]"
                              : "bg-[#17191D]/85 text-[#AEB4BC] border-[#454A50]/60 hover:text-white hover:border-[#AEB4BC]/70"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-[11px] opacity-75">0{idx + 1}</span>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider ${
                                isActive
                                  ? "bg-[#050505] text-[#FFFFFF]"
                                  : "bg-[#050505]/70 text-[#AEB4BC] border border-[#454A50]/70"
                              }`}
                            >
                              {proj.tableauUrl ? "Tableau BI" : "Data Study"}
                            </span>
                          </div>
                          <span className="truncate block text-[14px] font-bold">
                            {shortTitle}
                          </span>
                          <span
                            className={`truncate block text-[11px] font-sans mt-0.5 ${
                              isActive ? "text-[#050505]/75" : "text-[#AEB4BC]"
                            }`}
                          >
                            {proj.tagline}
                          </span>
                        </button>
                      );
                    }
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Continuous Editorial Body */}
        <div className="py-6 sm:py-8 space-y-8">
          {/* Project Visual Banner or Architectural Status Frame for Latest In-Development Software */}
          {readingPayload.image ? (
            readingPayload.image === "/avatar.jpg" ? (
              <div className="flex items-center gap-5 p-5 rounded-2xl bg-[#17191D]/80 border border-[#454A50]/60 max-w-2xl">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-[#E1E4E8] shrink-0">
                  <Image
                    src={readingPayload.image}
                    alt="Neeraj Singh"
                    width={96}
                    height={96}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-1">
                  <div className="text-[20px] sm:text-[22px] font-bold text-white">
                    Neeraj Singh
                  </div>
                  <div className="text-[14px] sm:text-[15px] text-[#E1E4E8] font-mono">
                    Software Developer &amp; AI Engineer
                  </div>
                  <div className="text-[14px] text-[#AEB4BC]">
                    Newton School of Technology, Rishihood University (2024–2028)
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative w-full h-52 sm:h-64 lg:h-72 rounded-2xl overflow-hidden border border-[#454A50]/70 shadow-xl">
                <Image
                  src={readingPayload.image}
                  alt={readingPayload.title}
                  fill
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-65" />
              </div>
            )
          ) : (
            activeSceneId === 4 && (
              <div className="relative w-full rounded-2xl overflow-hidden border border-[#E1E4E8]/40 bg-gradient-to-br from-[#17191D] via-[#0B0C0E] to-[#050505] p-6 sm:p-8 shadow-xl">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="space-y-2.5 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2">
                      {readingPayload.projectIsLatest && (
                        <span className="px-3 py-1 rounded-full bg-[#E1E4E8] text-[#050505] text-[11px] font-mono font-bold uppercase tracking-widest">
                          LATEST SOFTWARE PROJECT
                        </span>
                      )}
                      {readingPayload.projectStatus && (
                        <span className="px-3 py-1 rounded-full bg-[#050505]/90 border border-[#454A50] text-[#E1E4E8] text-[11px] font-mono uppercase tracking-wider">
                          {readingPayload.projectStatus}
                        </span>
                      )}
                    </div>
                    <div className="text-[22px] sm:text-[26px] font-black font-sans text-[#FFFFFF] tracking-tight">
                      {readingPayload.title}
                    </div>
                    <p className="text-[14px] sm:text-[15px] text-[#AEB4BC] font-sans leading-relaxed">
                      {readingPayload.subtitle}
                    </p>
                  </div>
                  <div className="hidden sm:flex items-center gap-2 px-4 py-3 rounded-xl bg-[#050505]/70 border border-[#454A50]/70 font-mono text-[12px] text-[#E1E4E8] shrink-0">
                    <span className="w-2 h-2 rounded-full bg-[#FFFFFF]" />
                    <span>FULL-STACK AI</span>
                  </div>
                </div>
              </div>
            )
          )}

          {/* Prominent Project Action Buttons (Scene 04 Case Studies) */}
          {activeSceneId === 4 &&
            readingPayload.links &&
            readingPayload.links.length > 0 && (
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                {readingPayload.links.map((link, lIdx) => {
                  const isLive = link.kind === "live";
                  const isGithub = link.kind === "github";
                  return (
                    <a
                      key={lIdx}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => onButtonClickSound?.()}
                      className={`px-5 py-3 rounded-full font-mono text-[13px] tracking-wider uppercase transition-all flex items-center justify-center gap-2.5 ${
                        isLive
                          ? "bg-gradient-to-r from-[#E1E4E8] to-[#FFFFFF] text-[#050505] font-bold shadow-[0_6px_22px_rgba(225,228,232,0.18)] hover:brightness-105"
                          : "bg-[#17191D] hover:bg-[#454A50]/45 border border-[#454A50] hover:border-[#E1E4E8] text-[#E1E4E8] hover:text-[#FFFFFF]"
                      }`}
                    >
                      {isGithub && <Github className="w-4 h-4 shrink-0" />}
                      <span>{link.label}</span>
                      <ExternalLink
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isLive ? "text-[#050505]" : "text-[#AEB4BC]"
                        }`}
                      />
                    </a>
                  );
                })}
              </div>
            )}

          {/* Chronological Academic Progression (Scene 03 // MY JOURNEY) */}
          {readingPayload.educationStages && readingPayload.educationStages.length > 0 && (
            <section
              aria-label="Academic Foundations Timeline"
              className="space-y-6 border-t border-[#454A50]/50 pt-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-[20px] sm:text-[22px] lg:text-[24px] font-bold font-sans text-[#FFFFFF] tracking-tight flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#E1E4E8] shrink-0" />
                  <span>Academic Progression</span>
                </h3>
                <span className="text-[11px] sm:text-[12px] font-mono uppercase tracking-[0.22em] text-[#AEB4BC]">
                  Class 10 → Class 12 → B.Tech (2024–2028)
                </span>
              </div>

              <div className="relative pl-6 lg:pl-0">
                {/* Mobile vertical connector */}
                <div
                  aria-hidden="true"
                  className="lg:hidden absolute left-[7px] top-6 bottom-6 w-px bg-gradient-to-b from-[#454A50] via-[#AEB4BC]/60 to-[#E1E4E8]"
                />
                {/* Desktop horizontal architectural connector */}
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute left-10 right-10 top-[22px] h-px bg-gradient-to-r from-[#454A50] via-[#AEB4BC]/60 to-[#E1E4E8]"
                />

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7">
                  {readingPayload.educationStages.map((edu) => (
                    <article
                      key={edu.step}
                      className="relative group"
                    >
                      {/* Timeline Node */}
                      <div className="flex items-center gap-3 mb-3 lg:mb-4">
                        <span
                          aria-hidden="true"
                          className={`relative z-10 flex items-center justify-center w-[15px] h-[15px] -ml-[25px] lg:ml-0 rounded-full border transition-colors duration-300 motion-reduce:transition-none ${
                            edu.current
                              ? "bg-[#FFFFFF] border-[#FFFFFF] shadow-[0_0_12px_rgba(255,255,255,0.45)]"
                              : "bg-[#050505] border-[#AEB4BC] group-hover:border-[#FFFFFF]"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              edu.current ? "bg-[#050505]" : "bg-[#AEB4BC] group-hover:bg-[#FFFFFF]"
                            }`}
                          />
                        </span>
                        <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#AEB4BC]">
                          {edu.step} · {edu.stage}
                        </span>
                      </div>

                      {/* Stage Card */}
                      <div
                        className={`h-full rounded-2xl border p-6 sm:p-7 transition-colors duration-300 motion-reduce:transition-none flex flex-col justify-between gap-4 ${
                          edu.current
                            ? "bg-[#17191D]/90 border-[#E1E4E8]/45 hover:border-[#FFFFFF]/70"
                            : "bg-[#17191D]/65 border-[#454A50]/65 hover:border-[#AEB4BC]/65"
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-[12px] sm:text-[13px] font-mono text-[#E1E4E8] tracking-wide">
                              {edu.degreeOrLevel}
                            </span>
                            {edu.duration && (
                              <span className="px-2.5 py-0.5 rounded-full bg-[#050505]/85 border border-[#454A50]/80 text-[11px] font-mono text-[#FFFFFF] tracking-wider">
                                {edu.duration}
                              </span>
                            )}
                          </div>

                          <h4 className="text-[20px] sm:text-[22px] font-bold font-sans text-[#FFFFFF] tracking-tight leading-snug">
                            {edu.institution}
                          </h4>

                          <div className="h-px w-full bg-gradient-to-r from-[#454A50]/80 via-[#454A50]/35 to-transparent" />

                          <p className="text-[15px] sm:text-[16px] text-[#E1E4E8]/90 font-sans font-light leading-[1.65]">
                            {edu.description}
                          </p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Categorized Technical Arsenal Grid (Scene 05 // THINKING BEYOND -> SKILLS) */}
          {readingPayload.skillGroups && readingPayload.skillGroups.length > 0 && (
            <section
              aria-label="Skills and Technical Arsenal"
              className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8"
            >
              {readingPayload.skillGroups.map((group) => (
                <article
                  key={group.number}
                  className="h-full rounded-2xl bg-[#17191D]/80 border border-[#454A50]/65 hover:border-[#E1E4E8]/55 transition-colors duration-300 motion-reduce:transition-none p-6 sm:p-7 flex flex-col gap-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <span className="block text-[12px] font-mono uppercase tracking-[0.22em] text-[#AEB4BC]">
                        CATEGORY {group.number}
                      </span>
                      <h3 className="text-[20px] sm:text-[22px] lg:text-[24px] font-bold font-sans text-[#FFFFFF] tracking-tight leading-snug">
                        {group.title}
                      </h3>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#050505]/85 border border-[#454A50]/80 text-[12px] font-mono text-[#E1E4E8] shrink-0">
                      {group.items.length} Skills
                    </span>
                  </div>

                  <div className="h-px w-full bg-gradient-to-r from-[#454A50]/85 via-[#454A50]/35 to-transparent" />

                  <ul className="flex flex-wrap gap-2.5" aria-label={group.title}>
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="px-3.5 py-2 rounded-xl bg-[#050505]/85 border border-[#454A50]/75 hover:border-[#E1E4E8]/75 hover:bg-[#17191D] text-[14px] sm:text-[15px] font-mono text-[#E1E4E8] hover:text-[#FFFFFF] transition-colors duration-200 motion-reduce:transition-none"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </section>
          )}

          {/* Interactive Engineering Experience (Scene 06 // ENGINEERING / MY APPROACH) */}
          {readingPayload.engineeringBlueprint && (
            <EngineeringBlueprintView
              blueprint={readingPayload.engineeringBlueprint}
              onButtonClickSound={onButtonClickSound}
            />
          )}

          {/* Sections in spacious 2-column editorial grid */}
          {readingPayload.sections && readingPayload.sections.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 xl:gap-x-16 gap-y-8">
              {readingPayload.sections.map((sec, idx) => (
                <div
                  key={idx}
                  className="space-y-3 border-t border-[#454A50]/50 pt-5"
                >
                  <h3 className="text-[20px] sm:text-[22px] lg:text-[24px] font-bold font-sans text-[#FFFFFF] tracking-tight flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#E1E4E8] shrink-0" />
                    <span>{sec.heading}</span>
                  </h3>

                  {sec.body && (
                    <p className="text-[16px] sm:text-[17px] lg:text-[18px] text-[#E1E4E8] font-sans font-light leading-[1.64] whitespace-pre-line">
                      {sec.body}
                    </p>
                  )}

                  {sec.tags && sec.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {sec.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-3.5 py-1.5 rounded-full bg-[#17191D]/90 border border-[#454A50]/75 text-[13px] font-mono text-[#E1E4E8]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {sec.metrics && (
                    <div className="grid grid-cols-2 gap-3 pt-2">
                      {sec.metrics.map((m, mIdx) => (
                        <div
                          key={mIdx}
                          className="p-3.5 rounded-xl bg-[#17191D]/80 border border-[#454A50]/60"
                        >
                          <div className="text-[12px] sm:text-[13px] font-mono text-[#AEB4BC] uppercase truncate">
                            {m.label}
                          </div>
                          <div className="text-[16px] sm:text-[18px] font-mono font-bold text-[#FFFFFF] truncate mt-0.5">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Curated Exhibition Gallery for Scene 07 Achievements */}
          {activeSceneId === 7 && readingPayload.achievementsGallery && (
            <AchievementsGalleryView
              selectedCategory={selectedAchievementCategory}
              onSelectCategory={onSelectAchievementCategory}
              onButtonClickSound={onButtonClickSound}
            />
          )}

          {/* Embedded Contact Form for Scene 08 / Contact */}
          {(activeSceneId === 8 || readingPayload.isContactForm) && (
            <div className="pt-4 border-t border-[#454A50]/50 max-w-3xl">
              <div className="text-[14px] font-mono text-[#E1E4E8] uppercase tracking-[0.18em] mb-2 flex items-center gap-2">
                <Send className="w-4 h-4 text-[#FFFFFF]" />
                <span>DIRECT INBOX TRANSMISSION</span>
              </div>
              <ContactForm />
            </div>
          )}
        </div>

        {/* Bottom Footer Actions */}
        <footer className="border-t border-[#454A50]/50 pt-5 sm:pt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5">
            {readingPayload.links?.map((link, lIdx) => {
              const isLive = link.kind === "live";
              const isGithub = link.kind === "github";
              return (
                <a
                  key={lIdx}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onButtonClickSound?.()}
                  className={`px-4 py-2.5 rounded-full font-mono text-[13px] transition-all flex items-center gap-2 ${
                    isLive
                      ? "bg-gradient-to-r from-[#E1E4E8] to-[#FFFFFF] text-[#050505] font-bold hover:brightness-105"
                      : "bg-[#17191D] hover:bg-[#454A50]/40 border border-[#454A50] hover:border-[#E1E4E8] text-[#E1E4E8] hover:text-white"
                  }`}
                >
                  {isGithub && <Github className="w-4 h-4 text-[#AEB4BC]" />}
                  <span>{link.label}</span>
                  <ExternalLink
                    className={`w-3.5 h-3.5 ${
                      isLive ? "text-[#050505]" : "text-[#AEB4BC]"
                    }`}
                  />
                </a>
              );
            })}
            <a
              href="/resume.pdf"
              download
              onClick={() => onButtonClickSound?.()}
              className="px-4 py-2.5 rounded-full bg-[#17191D] hover:bg-[#454A50]/40 border border-[#454A50] hover:border-[#E1E4E8] text-[#E1E4E8] hover:text-white font-mono text-[13px] uppercase tracking-wider transition-all flex items-center gap-2"
            >
              <FileDown className="w-4 h-4 text-[#AEB4BC]" />
              <span>RESUME</span>
            </a>
          </div>

          <button
            type="button"
            onClick={runExit}
            className="group px-7 py-3.5 rounded-full bg-gradient-to-r from-[#E1E4E8] to-[#FFFFFF] text-[#050505] font-mono text-[13px] sm:text-[14px] font-bold tracking-widest uppercase hover:brightness-105 active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 shadow-[0_8px_28px_rgba(225,228,232,0.2)] shrink-0"
          >
            <span>RESUME JOURNEY</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </footer>
      </div>
    </div>
  );
}
