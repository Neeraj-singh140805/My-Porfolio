"use client";

import React, { useState, useEffect, Suspense } from "react";
import dynamic from "next/dynamic";
import { useCity } from "@/lib/cityContext";
import { MobileCityFallback } from "./MobileCityFallback";

const Canvas = dynamic(
  () => import("@react-three/fiber").then((mod) => mod.Canvas),
  { ssr: false }
);

const CityCamera = dynamic(
  () => import("./CityCamera").then((mod) => mod.CityCamera),
  { ssr: false }
);

const CityEnvironment = dynamic(
  () => import("./CityEnvironment").then((mod) => mod.CityEnvironment),
  { ssr: false }
);

const Districts3D = dynamic(
  () => import("./Districts3D").then((mod) => mod.Districts3D),
  { ssr: false }
);

import { Project } from "@/data/portfolioData";

interface CitySceneProps {
  onSelectProject?: (project: Project) => void;
  onOpenResearchWorkspace?: (workspaceId?: string) => void;
  onOpenWorkshop?: (workstationId?: string) => void;
  onOpenOriginTower?: () => void;
  onOpenConnectionHub?: () => void;
}

export function CityScene({
  onSelectProject,
  onOpenResearchWorkspace,
  onOpenWorkshop,
  onOpenOriginTower,
  onOpenConnectionHub,
}: CitySceneProps) {
  const [mounted, setMounted] = useState(false);
  const [supportsWebGL, setSupportsWebGL] = useState(true);
  const { viewMode, prefersReducedMotion } = useCity();

  useEffect(() => {
    setMounted(true);
    try {
      const testCanvas = document.createElement("canvas");
      const gl = testCanvas.getContext("webgl") || testCanvas.getContext("experimental-webgl");
      if (!gl) setSupportsWebGL(false);
    } catch {
      setSupportsWebGL(false);
    }
  }, []);

  if (!mounted || !supportsWebGL || viewMode === "flat" || prefersReducedMotion) {
    return <MobileCityFallback />;
  }

  return (
    <div className="fixed inset-0 pointer-events-auto z-0 overflow-hidden bg-[#03050C]">
      {/* Deep Space Background Atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#081226_0%,_#03050c_75%)] pointer-events-none" />

      {/* R3F WebGL 3D City Canvas */}
      <Suspense fallback={<MobileCityFallback />}>
        <Canvas
          dpr={[1, 1.5]}
          gl={{
            antialias: false,
            alpha: false,
            powerPreference: "high-performance",
          }}
          camera={{ position: [0, 20, 32], fov: 50 }}
          style={{ position: "absolute", inset: 0 }}
        >
          <CityCamera />
          <CityEnvironment />
          <Districts3D
            onSelectProject={onSelectProject}
            onOpenResearchWorkspace={onOpenResearchWorkspace}
            onOpenWorkshop={onOpenWorkshop}
            onOpenOriginTower={onOpenOriginTower}
            onOpenConnectionHub={onOpenConnectionHub}
          />
        </Canvas>
      </Suspense>

      {/* Fine City Grid Scanlines Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(56,189,248,0.03)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-40" />
    </div>
  );
}
