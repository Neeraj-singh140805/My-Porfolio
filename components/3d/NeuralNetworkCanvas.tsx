"use client";

import React, { useState, useEffect, Suspense } from "react";
import dynamic from "next/dynamic";
import { FallbackBackground } from "./FallbackBackground";

const Canvas = dynamic(
  () => import("@react-three/fiber").then((mod) => mod.Canvas),
  { ssr: false }
);

const SecretCoreBackground = dynamic(
  () => import("./SecretCoreBackground").then((mod) => mod.SecretCoreBackground),
  { ssr: false }
);

export function NeuralNetworkCanvas() {
  const [mounted, setMounted] = useState(false);
  const [supportsWebGL, setSupportsWebGL] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    setMounted(true);

    // Check reduced motion
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(motionQuery.matches);

    // Check WebGL support
    try {
      const testCanvas = document.createElement("canvas");
      const gl =
        testCanvas.getContext("webgl") ||
        testCanvas.getContext("experimental-webgl");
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
      {/* Deep Void Black Atmosphere */}
      <div className="absolute inset-0 bg-[#030508]" />

      {/* Controlled Electric-Blue Atmospheric Lighting Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-600/10 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute top-2/3 right-1/4 translate-x-1/3 w-[600px] h-[600px] bg-sky-500/10 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-blue-700/10 blur-[150px] rounded-full pointer-events-none" />

      {/* Persistent 3D Secret Core WebGL Canvas */}
      <Suspense fallback={<FallbackBackground />}>
        <Canvas
          camera={{ position: [0, 1.2, 13.5], fov: 55 }}
          dpr={[1, 1.5]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <SecretCoreBackground />
        </Canvas>
      </Suspense>

      {/* Subtle Depth Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, transparent 35%, rgba(3, 5, 8, 0.8) 100%)",
        }}
      />
    </div>
  );
}
