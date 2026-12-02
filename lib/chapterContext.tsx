"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

export type ChapterId =
  | "chapter-00" // Initialization
  | "chapter-01" // The Engineer (Hero)
  | "chapter-02" // The Spark (About)
  | "chapter-03" // The Toolkit (Skills)
  | "chapter-04" // The Builds (Projects)
  | "chapter-05" // The AI Lab
  | "chapter-06" // The Path (Journey)
  | "chapter-07" // Proof (Certificates)
  | "chapter-08"; // Let's Build (Contact)

export interface ChapterMeta {
  id: ChapterId;
  number: string;
  shortTitle: string;
  fullTitle: string;
  stage: number; // 1 to 6
}

export const CHAPTERS: ChapterMeta[] = [
  { id: "chapter-00", number: "00", shortTitle: "Init", fullTitle: "Initialization", stage: 1 },
  { id: "chapter-01", number: "01", shortTitle: "Who", fullTitle: "The Engineer", stage: 2 },
  { id: "chapter-02", number: "02", shortTitle: "Spark", fullTitle: "The Spark", stage: 3 },
  { id: "chapter-03", number: "03", shortTitle: "Toolkit", fullTitle: "The Toolkit", stage: 4 },
  { id: "chapter-04", number: "04", shortTitle: "Builds", fullTitle: "The Builds", stage: 4 },
  { id: "chapter-05", number: "05", shortTitle: "Lab", fullTitle: "The AI Lab", stage: 5 },
  { id: "chapter-06", number: "06", shortTitle: "Path", fullTitle: "The Path", stage: 5 },
  { id: "chapter-07", number: "07", shortTitle: "Proof", fullTitle: "Proof", stage: 5 },
  { id: "chapter-08", number: "08", shortTitle: "Contact", fullTitle: "Let's Build", stage: 6 },
];

interface ChapterContextType {
  activeChapter: ChapterId;
  activeChapterMeta: ChapterMeta;
  activeStage: number; // 1 to 6
  scrollProgress: number; // 0.0 to 1.0
  storyMode: "story" | "quick";
  setStoryMode: (mode: "story" | "quick") => void;
  introComplete: boolean;
  setIntroComplete: (complete: boolean) => void;
  prefersReducedMotion: boolean;
  goToChapter: (id: ChapterId) => void;
}

const ChapterContext = createContext<ChapterContextType | null>(null);

export function ChapterProvider({ children }: { children: React.ReactNode }) {
  const [activeChapter, setActiveChapter] = useState<ChapterId>("chapter-00");
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [storyMode, setStoryMode] = useState<"story" | "quick">("story");
  const [introComplete, setIntroComplete] = useState<boolean>(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    // Check reduced motion
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(motionQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    motionQuery.addEventListener("change", handler);

    // Check if intro was completed in session
    const storedIntro = sessionStorage.getItem("neeraj-intro-completed");
    if (storedIntro === "true") {
      setIntroComplete(true);
      setActiveChapter("chapter-01");
    }

    return () => motionQuery.removeEventListener("change", handler);
  }, []);

  const activeChapterMeta =
    CHAPTERS.find((c) => c.id === activeChapter) || CHAPTERS[0];

  const goToChapter = useCallback((id: ChapterId) => {
    const targetEl = document.getElementById(id);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth" });
    }
    setActiveChapter(id);
  }, []);

  // Update active chapter and overall progress on scroll
  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;
      setScrollProgress(progress);

      // Section spy based on bounding box
      const chapterElements = CHAPTERS.map((c) => ({
        id: c.id,
        el: document.getElementById(c.id),
      })).filter((item) => item.el !== null);

      for (let i = chapterElements.length - 1; i >= 0; i--) {
        const item = chapterElements[i];
        if (item.el) {
          const rect = item.el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            setActiveChapter(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <ChapterContext.Provider
      value={{
        activeChapter,
        activeChapterMeta,
        activeStage: activeChapterMeta.stage,
        scrollProgress,
        storyMode,
        setStoryMode,
        introComplete,
        setIntroComplete: (complete: boolean) => {
          setIntroComplete(complete);
          if (complete) {
            sessionStorage.setItem("neeraj-intro-completed", "true");
          }
        },
        prefersReducedMotion,
        goToChapter,
      }}
    >
      {children}
    </ChapterContext.Provider>
  );
}

export function useChapter() {
  const ctx = useContext(ChapterContext);
  if (!ctx) {
    throw new Error("useChapter must be used within a ChapterProvider");
  }
  return ctx;
}
