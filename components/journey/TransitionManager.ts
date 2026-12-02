import gsap from "gsap";
import { SceneId } from "./types";
import { SCENE_ANCHORS } from "./cameraPaths";

export interface TransitionWeights {
  activeScene: SceneId;
  nextScene: SceneId;
  transitionFactor: number; // 0.0 (fully at active) to 1.0 (fully at next)
  isTransitioning: boolean;
}

/**
 * Calculates transition weights and environmental blend factor for any journey progress.
 */
export function getTransitionWeights(progress: number): TransitionWeights {
  const p = Math.max(0, Math.min(1, progress));

  for (let i = 0; i < SCENE_ANCHORS.length - 1; i++) {
    const cur = SCENE_ANCHORS[i];
    const nxt = SCENE_ANCHORS[i + 1];

    if (p >= cur.progress && p <= nxt.progress) {
      const span = nxt.progress - cur.progress;
      const factor = span > 0 ? (p - cur.progress) / span : 0;
      const isTransitioning = factor > 0.08 && factor < 0.92;

      return {
        activeScene: cur.id,
        nextScene: nxt.id,
        transitionFactor: factor,
        isTransitioning,
      };
    }
  }

  return {
    activeScene: 8,
    nextScene: 8,
    transitionFactor: 1.0,
    isTransitioning: false,
  };
}

/**
 * GSAP Choreographer: Smoothly animates progress along the Catmull-Rom spline
 * with cinematic acceleration, deceleration, and state synchronization.
 */
export class JourneyTransitionEngine {
  private static activeTween: gsap.core.Tween | null = null;

  public static animateToProgress(
    currentGetter: () => number,
    targetProgress: number,
    onUpdate: (value: number) => void,
    onComplete?: () => void,
    duration: number = 2.4
  ): void {
    if (this.activeTween) {
      this.activeTween.kill();
    }

    const proxy = { p: currentGetter() };
    const dist = Math.abs(targetProgress - proxy.p);
    const isReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Dynamically scale duration based on distance traveled (min 1.6s, max 3.8s, or 0.3s if reduced motion)
    const dynamicDuration = isReduced
      ? 0.3
      : Math.max(1.6, Math.min(3.8, duration * Math.sqrt(dist * 2.5)));

    this.activeTween = gsap.to(proxy, {
      p: targetProgress,
      duration: dynamicDuration,
      ease: isReduced ? "power1.out" : "power3.inOut",
      onUpdate: () => {
        onUpdate(proxy.p);
      },
      onComplete: () => {
        this.activeTween = null;
        if (onComplete) onComplete();
      },
    });
  }

  public static cancelTransitions(): void {
    if (this.activeTween) {
      this.activeTween.kill();
      this.activeTween = null;
    }
  }
}
