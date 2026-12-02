"use client";

import React, { useState, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { soundFx } from "@/lib/sounds";

export function SoundToggle() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(soundFx.isEnabled());
  }, []);

  const toggleSound = () => {
    const newState = soundFx.toggle();
    setEnabled(newState);
  };

  return (
    <button
      onClick={toggleSound}
      className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-mono border transition-all backdrop-blur-md ${
        enabled
          ? "border-cyan-500/40 bg-cyan-500/10 text-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.3)]"
          : "border-white/10 bg-white/[0.04] hover:bg-white/[0.08] text-white/60 hover:text-white"
      }`}
      title={enabled ? "Audio UI FX: ON" : "Audio UI FX: OFF"}
      aria-label="Toggle UI Audio Sounds"
    >
      {enabled ? <Volume2 className="w-3.5 h-3.5 text-cyan-400" /> : <VolumeX className="w-3.5 h-3.5" />}
      <span className="hidden sm:inline">{enabled ? "SFX On" : "SFX"}</span>
    </button>
  );
}
