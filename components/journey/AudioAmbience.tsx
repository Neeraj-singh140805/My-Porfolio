"use client";

import React, { useEffect, useRef } from "react";
import { useJourney } from "./JourneyContext";

// Singleton Web Audio Synth Engine
class JourneySoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private isRunning: boolean = false;
  private isMuted: boolean = true;

  public init() {
    if (this.ctx || typeof window === "undefined") return;

    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      // Master Gain
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      // Lowpass Filter for Atmospheric Ambience
      this.filterNode = this.ctx.createBiquadFilter();
      this.filterNode.type = "lowpass";
      this.filterNode.frequency.setValueAtTime(160, this.ctx.currentTime);
      this.filterNode.Q.setValueAtTime(2.5, this.ctx.currentTime);
      this.filterNode.connect(this.masterGain);

      // Drone Gain
      this.droneGain = this.ctx.createGain();
      this.droneGain.gain.setValueAtTime(0.35, this.ctx.currentTime);
      this.droneGain.connect(this.filterNode);

      // Osc 1: Deep Fundamental Drone (55Hz - A1)
      const osc1 = this.ctx.createOscillator();
      osc1.type = "sine";
      osc1.frequency.setValueAtTime(55, this.ctx.currentTime);
      osc1.connect(this.droneGain);
      osc1.start();

      // Osc 2: Sub-Harmonic Sine (110Hz - A2)
      const osc2 = this.ctx.createOscillator();
      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(110, this.ctx.currentTime);
      const osc2Gain = this.ctx.createGain();
      osc2Gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
      osc2.connect(osc2Gain);
      osc2Gain.connect(this.droneGain);
      osc2.start();

      this.isRunning = true;
    } catch {
      // AudioContext unavailable or blocked by user policy
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (!this.ctx || !this.masterGain) {
      if (!muted) {
        this.init();
        if (this.ctx && this.masterGain) {
          if (this.ctx.state === "suspended") {
            this.ctx.resume();
          }
          this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
          this.masterGain.gain.linearRampToValueAtTime(0.18, this.ctx.currentTime + 0.3);
        }
      }
      return;
    }

    if (this.ctx.state === "suspended" && !muted) {
      this.ctx.resume();
    }

    const t = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(t);
    if (muted) {
      this.masterGain.gain.linearRampToValueAtTime(0.0001, t + 0.2);
    } else {
      this.masterGain.gain.linearRampToValueAtTime(0.18, t + 0.3);
    }
  }

  public updateMotion(velocity: number) {
    if (this.isMuted || !this.ctx || !this.filterNode) return;
    const t = this.ctx.currentTime;
    // Modulate filter cutoff between 160Hz (idle) and 380Hz (high speed travel)
    const targetFreq = 160 + Math.min(220, velocity * 4500);
    this.filterNode.frequency.setTargetAtTime(targetFreq, t, 0.15);
  }

  public playArrivalChime() {
    if (this.isMuted || !this.ctx || !this.masterGain) return;
    if (this.ctx.state === "suspended") return;

    try {
      const now = this.ctx.currentTime;
      // Dual harmonic sine chime (D5: 587.33Hz, A5: 880Hz)
      const chimeGain = this.ctx.createGain();
      chimeGain.gain.setValueAtTime(0.001, now);
      chimeGain.gain.linearRampToValueAtTime(0.12, now + 0.03);
      chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);
      chimeGain.connect(this.masterGain);

      const oscA = this.ctx.createOscillator();
      oscA.type = "sine";
      oscA.frequency.setValueAtTime(587.33, now);
      oscA.connect(chimeGain);
      oscA.start(now);
      oscA.stop(now + 1.5);

      const oscB = this.ctx.createOscillator();
      oscB.type = "sine";
      oscB.frequency.setValueAtTime(880, now);
      oscB.connect(chimeGain);
      oscB.start(now);
      oscB.stop(now + 1.5);
    } catch {
      // Audio playback suppressed
    }
  }

  public playClickTick() {
    if (this.isMuted || !this.ctx || !this.masterGain) return;
    if (this.ctx.state === "suspended") return;

    try {
      const now = this.ctx.currentTime;
      const tickGain = this.ctx.createGain();
      tickGain.gain.setValueAtTime(0.08, now);
      tickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
      tickGain.connect(this.masterGain);

      const osc = this.ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(1400, now);
      osc.frequency.exponentialRampToValueAtTime(400, now + 0.04);
      osc.connect(tickGain);
      osc.start(now);
      osc.stop(now + 0.05);
    } catch {
      // Audio playback suppressed
    }
  }
}

export const journeySound = new JourneySoundEngine();

export function AudioAmbience() {
  const { isAudioMuted, activeSceneId, progress } = useJourney();
  const prevProgressRef = useRef(progress);
  const prevSceneIdRef = useRef(activeSceneId);

  // Sync mute state with sound engine
  useEffect(() => {
    journeySound.setMuted(isAudioMuted);
  }, [isAudioMuted]);

  // Trigger arrival chime on scene change
  useEffect(() => {
    if (prevSceneIdRef.current !== activeSceneId) {
      prevSceneIdRef.current = activeSceneId;
      journeySound.playArrivalChime();
    }
  }, [activeSceneId]);

  // Modulate engine filter cutoff based on travel speed
  useEffect(() => {
    const delta = Math.abs(progress - prevProgressRef.current);
    prevProgressRef.current = progress;
    journeySound.updateMotion(delta);
  }, [progress]);

  return null;
}
