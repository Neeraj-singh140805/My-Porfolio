"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";
import { SceneId, SceneState, ReadingPayload, JourneyContextType } from "./types";
import { SCENE_ANCHORS, getCameraFrameAtProgress } from "./cameraPaths";
import { JourneyTransitionEngine } from "./TransitionManager";
import { journeySound } from "./AudioAmbience";

const JourneyContext = createContext<JourneyContextType | null>(null);

export function useJourney(): JourneyContextType {
  const ctx = useContext(JourneyContext);
  if (!ctx) {
    throw new Error("useJourney must be used within a JourneyProvider");
  }
  return ctx;
}

interface JourneyProviderProps {
  children: React.ReactNode;
}

export function JourneyProvider({ children }: JourneyProviderProps) {
  const [progress, setProgress] = useState(0);
  const targetProgressRef = useRef(0);
  const [activeSceneId, setActiveSceneId] = useState<SceneId>(1);
  const [sceneState, setSceneState] = useState<SceneState>("EXPLORING");
  const [isIntroActive, setIsIntroActive] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [readingPayload, setReadingPayload] = useState<ReadingPayload | null>(null);

  // Phase 4 Interactive state
  const [activeAiMode, setActiveAiMode] = useState<"attention" | "loss" | "tokenizer" | "rag">("attention");
  const [chassisExploded, setChassisExploded] = useState(true);

  // Phase 5 Audio Ambient Synthesizer state
  const [isAudioMuted, setIsAudioMuted] = useState(true);

  // Neeraj.AI Neural Agent modal state
  const [isAiAgentOpen, setIsAiAgentOpen] = useState(false);

  // Smooth kinematic animation loop for progress interpolation
  useEffect(() => {
    let animationFrameId: number;

    const tick = () => {
      setProgress((prev) => {
        if (isPaused) return prev;
        const diff = targetProgressRef.current - prev;

        // Velocity threshold check
        if (Math.abs(diff) < 0.0003) {
          const snapped = targetProgressRef.current;
          if (sceneState === "ARRIVING") {
            setSceneState("EXPLORING");
          }
          return snapped;
        }

        // Kinematic inertia lerp factor
        const next = prev + diff * 0.075;

        // Determine nearest anchor
        const { nearestAnchor } = getCameraFrameAtProgress(next);
        if (nearestAnchor.id !== activeSceneId) {
          setActiveSceneId(nearestAnchor.id);
        }

        // If moving significantly and not reading, state is ARRIVING
        if (Math.abs(diff) > 0.004 && sceneState !== "READING") {
          setSceneState("ARRIVING");
        }

        return next;
      });

      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused, activeSceneId, sceneState]);

  // Unified Wheel Handler (Single source of truth)
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (sceneState === "READING" || isAiAgentOpen) {
        return;
      }

      JourneyTransitionEngine.cancelTransitions();

      if (isIntroActive && e.deltaY > 10) {
        setIsIntroActive(false);
      }

      const delta = e.deltaY * 0.00055;
      const nextTarget = Math.max(0, Math.min(1, targetProgressRef.current + delta));
      targetProgressRef.current = nextTarget;
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [sceneState, isIntroActive, isAiAgentOpen]);

  // Touch Swipe Handler for Mobile
  useEffect(() => {
    let touchStartY = 0;

    const handleTouchStart = (e: TouchEvent) => {
      if (sceneState === "READING" || isAiAgentOpen) return;
      touchStartY = e.touches[0].clientY;
      JourneyTransitionEngine.cancelTransitions();
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (sceneState === "READING" || isAiAgentOpen) return;

      const touchY = e.touches[0].clientY;
      const diffY = touchStartY - touchY;
      touchStartY = touchY;

      if (isIntroActive && diffY > 15) {
        setIsIntroActive(false);
      }

      const delta = diffY * 0.0012;
      targetProgressRef.current = Math.max(
        0,
        Math.min(1, targetProgressRef.current + delta)
      );
    };

    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, [sceneState, isIntroActive, isAiAgentOpen]);

  // Keyboard navigation listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isAiAgentOpen) {
          setIsAiAgentOpen(false);
          return;
        }
        if (sceneState === "READING") {
          setReadingPayload(null);
          setSceneState("EXPLORING");
        }
        return;
      }

      if (sceneState === "READING" || isAiAgentOpen) {
        return;
      }

      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        if (isIntroActive) setIsIntroActive(false);

        const currentP = targetProgressRef.current;
        const nextAnchor = SCENE_ANCHORS.find((a) => a.progress > currentP + 0.02);
        const destination = nextAnchor ? nextAnchor.progress : Math.min(1, currentP + 0.14);

        setSceneState("ARRIVING");
        JourneyTransitionEngine.animateToProgress(
          () => targetProgressRef.current,
          destination,
          (val) => {
            targetProgressRef.current = val;
          },
          () => {
            setSceneState("EXPLORING");
          }
        );
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        const currentP = targetProgressRef.current;
        const prevAnchor = [...SCENE_ANCHORS]
          .reverse()
          .find((a) => a.progress < currentP - 0.02);
        const destination = prevAnchor ? prevAnchor.progress : Math.max(0, currentP - 0.14);

        setSceneState("ARRIVING");
        JourneyTransitionEngine.animateToProgress(
          () => targetProgressRef.current,
          destination,
          (val) => {
            targetProgressRef.current = val;
          },
          () => {
            setSceneState("EXPLORING");
          }
        );
      } else if (e.key === " ") {
        e.preventDefault();
        setIsPaused((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [sceneState, isIntroActive, isAiAgentOpen]);

  // Programmatic GSAP Navigation Actions
  const jumpToScene = useCallback((id: SceneId) => {
    setIsIntroActive(false);
    setIsPaused(false);
    setReadingPayload(null);
    setSceneState("ARRIVING");

    const anchor = SCENE_ANCHORS.find((a) => a.id === id);
    if (anchor) {
      setActiveSceneId(anchor.id);
      JourneyTransitionEngine.animateToProgress(
        () => targetProgressRef.current,
        anchor.progress,
        (val) => {
          targetProgressRef.current = val;
        },
        () => {
          setSceneState("EXPLORING");
        }
      );
    }
  }, []);

  const nextScene = useCallback(() => {
    setIsIntroActive(false);
    setReadingPayload(null);
    setSceneState("ARRIVING");

    const currentP = targetProgressRef.current;
    const nextAnchor = SCENE_ANCHORS.find((a) => a.progress > currentP + 0.02);
    const destination = nextAnchor ? nextAnchor.progress : 1.0;

    if (nextAnchor) setActiveSceneId(nextAnchor.id);

    JourneyTransitionEngine.animateToProgress(
      () => targetProgressRef.current,
      destination,
      (val) => {
        targetProgressRef.current = val;
      },
      () => {
        setSceneState("EXPLORING");
      }
    );
  }, []);

  const prevScene = useCallback(() => {
    setIsIntroActive(false);
    setReadingPayload(null);
    setSceneState("ARRIVING");

    const currentP = targetProgressRef.current;
    const prevAnchor = [...SCENE_ANCHORS]
      .reverse()
      .find((a) => a.progress < currentP - 0.02);
    const destination = prevAnchor ? prevAnchor.progress : 0.0;

    if (prevAnchor) setActiveSceneId(prevAnchor.id);

    JourneyTransitionEngine.animateToProgress(
      () => targetProgressRef.current,
      destination,
      (val) => {
        targetProgressRef.current = val;
      },
      () => {
        setSceneState("EXPLORING");
      }
    );
  }, []);

  const enterExperience = useCallback(() => {
    setIsIntroActive(false);
    jumpToScene(2);
  }, [jumpToScene]);

  const skipIntro = useCallback(() => {
    setIsIntroActive(false);
    jumpToScene(4);
  }, [jumpToScene]);

  const openReadingMode = useCallback((payload?: ReadingPayload) => {
    JourneyTransitionEngine.cancelTransitions();
    setSceneState("READING");
    if (payload) {
      setReadingPayload(payload);
    } else {
      const anchor = SCENE_ANCHORS.find((a) => a.id === activeSceneId);
      setReadingPayload({
        title: anchor?.name || "ARCHITECTURAL OVERVIEW",
        subtitle: anchor?.tagline || "",
        sections: [
          {
            heading: "Scene Overview",
            body: anchor?.narrative || "",
          },
        ],
      });
    }
  }, [activeSceneId]);

  const closeReadingMode = useCallback(() => {
    setReadingPayload(null);
    setSceneState("EXPLORING");
  }, []);

  const restartJourney = useCallback(() => {
    JourneyTransitionEngine.cancelTransitions();
    setIsIntroActive(true);
    setReadingPayload(null);
    setSceneState("EXPLORING");
    targetProgressRef.current = 0;
    setActiveSceneId(1);
  }, []);

  const togglePause = useCallback(() => {
    setIsPaused((prev) => !prev);
  }, []);

  const toggleChassisExploded = useCallback(() => {
    setChassisExploded((prev) => !prev);
  }, []);

  const toggleAudio = useCallback(() => {
    setIsAudioMuted((prev) => {
      const next = !prev;
      journeySound.setMuted(next);
      return next;
    });
  }, []);

  const playAudioChime = useCallback(() => {
    journeySound.playArrivalChime();
  }, []);

  const playAudioClick = useCallback(() => {
    journeySound.playClickTick();
  }, []);

  const openAiAgent = useCallback(() => {
    journeySound.playClickTick();
    setIsAiAgentOpen(true);
  }, []);

  const closeAiAgent = useCallback(() => {
    journeySound.playClickTick();
    setIsAiAgentOpen(false);
  }, []);

  const toggleAiAgent = useCallback(() => {
    journeySound.playClickTick();
    setIsAiAgentOpen((prev) => !prev);
  }, []);

  const setTargetProgress = useCallback((p: number) => {
    targetProgressRef.current = Math.max(0, Math.min(1, p));
  }, []);

  return (
    <JourneyContext.Provider
      value={{
        progress,
        targetProgress: targetProgressRef.current,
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
        playAudioChime,
        playAudioClick,
        isAiAgentOpen,
        openAiAgent,
        closeAiAgent,
        toggleAiAgent,
        jumpToScene,
        nextScene,
        prevScene,
        enterExperience,
        skipIntro,
        openReadingMode,
        closeReadingMode,
        restartJourney,
        togglePause,
        setTargetProgress,
      }}
    >
      {children}
    </JourneyContext.Provider>
  );
}
