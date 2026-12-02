"use client";

import React from "react";
import { JourneyProvider } from "./JourneyContext";
import { JourneyWorld } from "./JourneyWorld";
import { JourneyHUD } from "./JourneyHUD";
import { AudioAmbience } from "./AudioAmbience";

export function JourneyExperience() {
  return (
    <JourneyProvider>
      <div className="relative w-screen h-screen overflow-hidden bg-[#050505]">
        {/* Procedural Web Audio Ambient Soundscapes */}
        <AudioAmbience />

        {/* Single Shared Canvas hosting the 3D Cinematic World */}
        <JourneyWorld />

        {/* Cinematic HUD, Waypoints, Intro, and Reading Overlays */}
        <JourneyHUD />

        {/* Cinematic Depth Vignette */}
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            background:
              "radial-gradient(circle at center, transparent 40%, rgba(5, 5, 5, 0.88) 100%)",
          }}
        />
      </div>
    </JourneyProvider>
  );
}
