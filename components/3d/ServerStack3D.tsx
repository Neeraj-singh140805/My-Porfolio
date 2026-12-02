"use client";

import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ServerStackMeshProps {
  activeTier: number; // 1 to 4
  onSelectTier: (tier: number) => void;
  mousePos: { x: number; y: number };
}

function ServerStackMesh({ activeTier, onSelectTier, mousePos }: ServerStackMeshProps) {
  const stackGroup = useRef<THREE.Group>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (stackGroup.current) {
      // Subtle isometric perspective rotation
      stackGroup.current.rotation.y = THREE.MathUtils.lerp(
        stackGroup.current.rotation.y,
        Math.PI * 0.25 + mousePos.x * 0.35 + Math.sin(time * 0.15) * 0.05,
        0.04
      );
      stackGroup.current.rotation.x = THREE.MathUtils.lerp(
        stackGroup.current.rotation.x,
        Math.PI * 0.12 - mousePos.y * 0.2,
        0.04
      );
    }
  });

  // 4 Modular Server Tiers (from bottom to top)
  const tiers = [
    { level: 1, y: -1.2, name: "Analytics Engine", w: 2.5, h: 0.35 },
    { level: 2, y: -0.4, name: "Database Layer", w: 2.2, h: 0.35 },
    { level: 3, y: 0.4, name: "API Gateway", w: 1.9, h: 0.35 },
    { level: 4, y: 1.2, name: "Application Layer", w: 1.6, h: 0.35 },
  ];

  return (
    <group ref={stackGroup} position={[0, -0.2, 0]}>
      {/* 00. Base Circuit Grid Plate */}
      <mesh position={[0, -1.8, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4.5, 4.5]} />
        <meshStandardMaterial
          color="#0A0D12"
          metalness={0.9}
          roughness={0.3}
        />
      </mesh>

      {/* Circuit lines on base */}
      <mesh position={[0, -1.79, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.5, 1.9, 32]} />
        <meshBasicMaterial color="#287BFF" transparent opacity={0.5} />
      </mesh>

      {/* 01. Vertical Power Rails & Conduits */}
      {[-1, 1].map((x) =>
        [-1, 1].map((z) => (
          <group key={`${x}-${z}`}>
            <mesh position={[x * 1.1, 0, z * 1.1]}>
              <cylinderGeometry args={[0.045, 0.045, 3.2, 12]} />
              <meshStandardMaterial
                color="#C7D0DA"
                metalness={0.95}
                roughness={0.1}
              />
            </mesh>
            {/* Glowing vertical conduit light */}
            <mesh position={[x * 1.1, 0, z * 1.1]}>
              <cylinderGeometry args={[0.02, 0.02, 3.2, 8]} />
              <meshBasicMaterial color="#70DFFF" />
            </mesh>
          </group>
        ))
      )}

      {/* 02. The 4 Tiered Server Levels */}
      {tiers.map((t) => {
        const isSelected = activeTier === t.level;
        return (
          <group
            key={t.level}
            position={[0, t.y, 0]}
            onClick={() => onSelectTier(t.level)}
          >
            {/* Main Metallic Server Chasis Box */}
            <mesh>
              <boxGeometry args={[t.w, t.h, t.w]} />
              <meshStandardMaterial
                color={isSelected ? "#111720" : "#0A0D12"}
                metalness={0.92}
                roughness={0.2}
              />
            </mesh>

            {/* Glowing Front Edge Bus Rail */}
            <mesh position={[0, 0, t.w / 2 + 0.01]}>
              <boxGeometry args={[t.w * 0.85, 0.04, 0.02]} />
              <meshBasicMaterial
                color={isSelected ? "#70DFFF" : "#287BFF"}
              />
            </mesh>

            {/* Corner LED Indicator */}
            <mesh position={[t.w / 2 - 0.15, 0, t.w / 2 + 0.015]}>
              <sphereGeometry args={[0.03, 8, 8]} />
              <meshBasicMaterial color={isSelected ? "#70DFFF" : "#287BFF"} />
            </mesh>

            {/* Internal Level Light */}
            {isSelected && (
              <pointLight
                position={[0, 0, 0]}
                color="#70DFFF"
                intensity={8}
                distance={3}
              />
            )}
          </group>
        );
      })}

      {/* Global Stack Center Illumination */}
      <pointLight position={[0, 0, 1.5]} color="#287BFF" intensity={12} distance={8} />
      <pointLight position={[0, 0, -1.5]} color="#70DFFF" intensity={8} distance={8} />
    </group>
  );
}

interface ServerStack3DProps {
  activeTier: number;
  onSelectTier: (tier: number) => void;
}

export function ServerStack3D({ activeTier, onSelectTier }: ServerStack3DProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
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
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-56 h-56 rounded-full bg-blue-600/15 blur-3xl animate-pulse" />
      </div>
    );
  }

  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [3.5, 2.5, 5], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={Math.min(typeof window !== "undefined" ? window.devicePixelRatio : 1, 2)}
        className="w-full h-full"
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[5, 8, 5]} intensity={2.2} color="#F4F7FB" />
        <pointLight position={[-4, 2, -3]} color="#287BFF" intensity={10} distance={12} />

        <ServerStackMesh
          activeTier={activeTier}
          onSelectTier={onSelectTier}
          mousePos={mousePos}
        />
      </Canvas>

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, transparent 30%, #050608 88%)",
        }}
      />
    </div>
  );
}
