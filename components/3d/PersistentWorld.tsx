"use client";

import React, { useState, useEffect, Suspense } from "react";
import dynamic from "next/dynamic";
import { FallbackBackground } from "./FallbackBackground";
import { useChapter } from "@/lib/chapterContext";

const Canvas = dynamic(
  () => import("@react-three/fiber").then((mod) => mod.Canvas),
  { ssr: false }
);

const CinematicNeuralWorld = dynamic(
  () => import("./CinematicNeuralWorld").then((mod) => mod.CinematicNeuralWorld),
  { ssr: false }
);

export function PersistentWorld() {
  const [mounted, setMounted] = useState(false);
  const [supportsWebGL, setSupportsWebGL] = useState(true);
  const { prefersReducedMotion } = useChapter();

  useEffect(() => {
    setMounted(true);

    try {
      const testCanvas = document.createElement("canvas");
      const gl = testCanvas.getContext("webgl") || testCanvas.getContext("experimental-webgl");
      if (!gl) {
        setSupportsWebGL(false);
      }
    } catch {
      setSupportsWebGL(false);
    }
  }, []);

  if (!mounted || !supportsWebGL || prefersReducedMotion) {
    return <FallbackBackground />;
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Cinematic Deep Space Gradient */}
      <div className="absolute inset-0 bg-[#05060A]" />

      {/* Atmospheric lighting glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-cyan-600/10 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute top-2/3 right-1/4 translate-x-1/3 w-[600px] h-[600px] bg-violet-600/10 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />

      {/* Persistent WebGL Canvas */}
      <Suspense fallback={<FallbackBackground />}>
        <Canvas
          camera={{ position: [0, 0, 7.5], fov: 60 }}
          dpr={[1, 1.5]} // Performance capped
          gl={{
            antialias: false,
            alpha: true,
            powerPreference: "high-performance",
          }}
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <CinematicNeuralWorld />
        </Canvas>
      </Suspense>

      {/* Fine subtle noise texture */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff04_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none opacity-50" />
    </div>
  );
}
