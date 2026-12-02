"use client";

import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { MechanicalPortal } from "./MechanicalPortal";

interface CameraControllerProps {
  mousePos: { x: number; y: number };
  introProgress: number; // 0 (start) to 1 (fully revealed)
  isIntroActive: boolean;
}

function CameraController({
  mousePos,
  introProgress,
  isIntroActive,
}: CameraControllerProps) {
  useFrame((state) => {
    const { camera } = state;

    // Determine target Z position based on intro progress
    let targetZ = 7.2;
    let targetX = 0;
    let targetY = 0;

    if (isIntroActive) {
      if (introProgress < 0.25) {
        // Scene 01: Distant void
        targetZ = 16 - introProgress * 8; // 16 -> 14
        targetX = 0;
        targetY = 0;
      } else if (introProgress < 0.6) {
        // Scene 02: Approaching portal
        const p = (introProgress - 0.25) / 0.35;
        targetZ = 14 - p * 6; // 14 -> 8
        targetX = 0;
        targetY = 0;
      } else if (introProgress < 0.85) {
        // Scene 03: Moving through portal aperture
        const p = (introProgress - 0.6) / 0.25;
        targetZ = 8 - p * 3.5; // 8 -> 4.5
        targetX = p * 0.5;
      } else {
        // Scene 04: Emerging into editorial chamber
        const p = (introProgress - 0.85) / 0.15;
        targetZ = 4.5 + p * 2.7; // 4.5 -> 7.2
        targetX = p * 0.8;
      }
    } else {
      // Steady state: Asymmetrical placement to balance editorial headline
      targetZ = 7.2;
      targetX = 0.8;
    }

    // Add subtle pointer parallax with smooth damping
    const parallaxX = mousePos.x * 0.45;
    const parallaxY = mousePos.y * 0.3;

    camera.position.x = THREE.MathUtils.lerp(
      camera.position.x,
      targetX + parallaxX,
      0.04
    );
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      targetY + parallaxY,
      0.04
    );
    camera.position.z = THREE.MathUtils.lerp(
      camera.position.z,
      targetZ,
      0.05
    );

    // Look slightly toward portal center
    camera.lookAt(targetX * 0.3, 0, 0);
  });

  return null;
}

interface ForgeEnvironmentProps {
  introProgress?: number;
  isIntroActive?: boolean;
}

export function ForgeEnvironment({
  introProgress = 1,
  isIntroActive = false,
}: ForgeEnvironmentProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);
  const [simplified, setSimplified] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Check if mobile or low power
    if (window.innerWidth < 768) {
      setSimplified(true);
    }

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  if (!mounted) {
    return (
      <div className="absolute inset-0 bg-[#050608] flex items-center justify-center">
        <div className="w-48 h-48 rounded-full bg-blue-600/10 blur-3xl animate-pulse" />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden bg-[#050608]">
      <Canvas
        camera={{ position: [0, 0, 16], fov: 48 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        dpr={Math.min(typeof window !== "undefined" ? window.devicePixelRatio : 1, 2)}
        className="w-full h-full"
      >
        {/* Deep Dark Industrial Atmospheric Fog */}
        <fog attach="fog" args={["#050608", 4, 22]} />

        {/* Ambient Dark Baseline */}
        <ambientLight intensity={0.45} />

        {/* Key Volumetric Electric Blue Beam */}
        <spotLight
          position={[5, 7, 6]}
          angle={0.65}
          penumbra={0.8}
          intensity={16}
          color="#287BFF"
          distance={20}
        />

        {/* Cool Rim Lighting from Opposite Flank */}
        <pointLight position={[-6, -4, 4]} intensity={10} color="#70DFFF" distance={16} />

        {/* Backlight Glint */}
        <directionalLight position={[0, -5, -4]} intensity={1.8} color="#C7D0DA" />

        {/* The Core Mechanical Portal */}
        <MechanicalPortal
          introProgress={introProgress}
          mousePos={mousePos}
          simplified={simplified}
        />

        {/* Interactive Camera Controller */}
        <CameraController
          mousePos={mousePos}
          introProgress={introProgress}
          isIntroActive={isIntroActive}
        />
      </Canvas>

      {/* Cinematic Vignette Overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, transparent 30%, #050608 92%)",
        }}
      />
    </div>
  );
}
