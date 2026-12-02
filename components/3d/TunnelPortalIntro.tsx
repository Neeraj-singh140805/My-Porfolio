"use client";

import React, { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { FastForward, Play } from "lucide-react";

// Concentric bulkhead tunnel mesh with runway floor lights and central hypercube
function TunnelSceneMesh({ progress }: { progress: number }) {
  const tunnelGroup = useRef<THREE.Group>(null);
  const cubeRef = useRef<THREE.Group>(null);
  const innerCubeRef = useRef<THREE.Mesh>(null);
  const coreLightRef = useRef<THREE.PointLight>(null);

  // Generate 12 bulkhead cylindrical ribs along the Z-axis
  const ribs = useMemo(() => {
    return Array.from({ length: 14 }).map((_, i) => ({
      z: -i * 2.5 + 4,
      radius: 3.4,
    }));
  }, []);

  // Floor grid runway light segments
  const floorRunways = useMemo(() => {
    return Array.from({ length: 28 }).map((_, i) => ({
      z: -i * 1.25 + 4,
      width: 0.12,
      length: 0.8,
    }));
  }, []);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    // Floating central hypercube rotation
    if (cubeRef.current) {
      cubeRef.current.rotation.x += delta * 0.45;
      cubeRef.current.rotation.y += delta * 0.65;
      cubeRef.current.rotation.z += delta * 0.25;
      cubeRef.current.position.y = Math.sin(time * 1.8) * 0.15;
    }

    if (innerCubeRef.current) {
      innerCubeRef.current.rotation.x -= delta * 0.8;
      innerCubeRef.current.rotation.y -= delta * 0.5;
    }

    if (coreLightRef.current) {
      coreLightRef.current.intensity = 16 + Math.sin(time * 4) * 6;
    }
  });

  return (
    <group ref={tunnelGroup}>
      {/* 01. CONCENTRIC BULKHEAD RIBS */}
      {ribs.map((rib, idx) => (
        <group key={idx} position={[0, 0, rib.z]}>
          {/* Outer Bulkhead Ring Frame */}
          <mesh>
            <torusGeometry args={[rib.radius, 0.12, 16, 64]} />
            <meshStandardMaterial
              color="#0A0E16"
              metalness={0.95}
              roughness={0.15}
            />
          </mesh>

          {/* Electric Blue Neon Rim Inset */}
          <mesh position={[0, 0, 0.02]}>
            <torusGeometry args={[rib.radius - 0.05, 0.025, 8, 64]} />
            <meshBasicMaterial
              color={idx % 2 === 0 ? "#287BFF" : "#70DFFF"}
              transparent
              opacity={0.85}
            />
          </mesh>

          {/* Lateral bulkhead bracket supports */}
          {[-1, 1].map((side) => (
            <mesh
              key={side}
              position={[side * (rib.radius - 0.2), -1.8, 0]}
              rotation={[0, 0, side * 0.35]}
            >
              <boxGeometry args={[0.3, 1.2, 0.2]} />
              <meshStandardMaterial
                color="#05070B"
                metalness={0.9}
                roughness={0.3}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* 02. METALLIC REFLECTIVE FLOOR */}
      <mesh position={[0, -2.1, -12]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7, 36]} />
        <meshStandardMaterial
          color="#06090F"
          metalness={0.95}
          roughness={0.12}
        />
      </mesh>

      {/* 03. ELECTRIC BLUE RUNWAY LIGHT STRIPS (LEFT & RIGHT) */}
      {floorRunways.map((rw, idx) => (
        <React.Fragment key={idx}>
          {/* Left runway marker */}
          <mesh position={[-1.3, -2.08, rw.z]}>
            <boxGeometry args={[rw.width, 0.015, rw.length]} />
            <meshBasicMaterial color="#287BFF" />
          </mesh>
          {/* Right runway marker */}
          <mesh position={[1.3, -2.08, rw.z]}>
            <boxGeometry args={[rw.width, 0.015, rw.length]} />
            <meshBasicMaterial color="#70DFFF" />
          </mesh>
        </React.Fragment>
      ))}

      {/* 04. FLOATING CENTRAL CRYSTALLINE HYPERCUBE */}
      <group ref={cubeRef} position={[0, 0, -2.5]}>
        {/* Outer Wireframe / Faceted Tesseract */}
        <mesh>
          <octahedronGeometry args={[1.3, 0]} />
          <meshPhysicalMaterial
            color="#D8E2EC"
            metalness={0.9}
            roughness={0.08}
            transmission={0.4}
            thickness={0.8}
            reflectivity={1}
            clearcoat={1}
            wireframe={false}
          />
        </mesh>

        {/* Outer Electric Blue Wireframe Accent */}
        <mesh>
          <octahedronGeometry args={[1.32, 0]} />
          <meshBasicMaterial color="#70DFFF" wireframe wireframeLinewidth={2} />
        </mesh>

        {/* Inner Counter-Rotating Crystalline Core */}
        <mesh ref={innerCubeRef}>
          <boxGeometry args={[0.85, 0.85, 0.85]} />
          <meshStandardMaterial
            color="#0A1628"
            emissive="#287BFF"
            emissiveIntensity={1.4}
            metalness={0.85}
            roughness={0.15}
          />
        </mesh>

        {/* Inner Core Energy Singularity */}
        <pointLight
          ref={coreLightRef}
          position={[0, 0, 0]}
          color="#287BFF"
          intensity={20}
          distance={10}
        />
        <pointLight
          position={[0, 0.5, 0.5]}
          color="#70DFFF"
          intensity={14}
          distance={6}
        />
      </group>

      {/* End of Tunnel Deep Singularity Light */}
      <pointLight position={[0, 0, -28]} color="#287BFF" intensity={25} distance={35} />

      {/* Tunnel Ambience */}
      <ambientLight intensity={0.35} />
      <directionalLight position={[0, 5, 2]} intensity={1.5} color="#F4F7FB" />
    </group>
  );
}

interface TunnelPortalIntroProps {
  onComplete: () => void;
  autoPlay?: boolean;
}

export function TunnelPortalIntro({ onComplete, autoPlay = true }: TunnelPortalIntroProps) {
  const [progress, setProgress] = useState(0);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    if (!autoPlay) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsDismissed(true);
            onComplete();
          }, 450);
          return 100;
        }
        // Smooth progressive increments
        const step = prev < 70 ? 2.5 : prev < 90 ? 1.8 : 4;
        return Math.min(100, Math.round(prev + step));
      });
    }, 45);

    return () => clearInterval(interval);
  }, [autoPlay, onComplete]);

  const handleSkip = () => {
    setProgress(100);
    setIsDismissed(true);
    onComplete();
  };

  if (isDismissed) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#05070B] flex flex-col justify-between overflow-hidden">
      {/* 3D WebGL Tunnel Canvas */}
      <div className="absolute inset-0">
        <Canvas
          camera={{ position: [0, -0.2, 5.5], fov: 50 }}
          gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
          dpr={Math.min(typeof window !== "undefined" ? window.devicePixelRatio : 1, 2)}
          className="w-full h-full"
        >
          <TunnelSceneMesh progress={progress} />
        </Canvas>
      </div>

      {/* Top Left Metadata Bar */}
      <div className="relative z-10 p-6 sm:p-10 flex items-center justify-between">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-[#0A0E16]/80 border border-white/10 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-[#287BFF] animate-ping" />
          <span className="text-[11px] font-mono tracking-widest text-[#70DFFF] uppercase font-semibold">
            [NS] // THE FORGE
          </span>
        </div>

        <button
          onClick={handleSkip}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#0A0E16]/80 hover:bg-[#111720] border border-white/15 hover:border-[#287BFF]/50 text-white font-mono text-xs tracking-wider transition-all backdrop-blur-md"
        >
          <span>ENTER SYSTEM</span>
          <FastForward className="w-3.5 h-3.5 text-[#70DFFF]" />
        </button>
      </div>

      {/* Bottom Left Status Overlay (EXACT REPLICA OF PANEL 1 MOCKUP) */}
      <div className="relative z-10 p-6 sm:p-12 max-w-xl">
        <div className="p-5 sm:p-6 rounded-xl bg-[#05070B]/75 border border-white/10 backdrop-blur-md space-y-3">
          <div className="space-y-1">
            <div className="text-xs font-mono tracking-widest text-[#F4F7FB] uppercase font-bold flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#287BFF]" />
              SYSTEM INITIALIZING...
            </div>
            <div className="text-[11px] font-mono tracking-wider text-[#8995A5] uppercase">
              FORGE ENVIRONMENT / 001
            </div>
          </div>

          {/* Progress Percentage & Segmented Meter */}
          <div className="space-y-1.5">
            <div className="flex items-baseline justify-between text-xs font-mono">
              <span className="text-xl sm:text-2xl font-bold text-[#70DFFF]">
                {progress}%
              </span>
              <span className="text-[10px] text-[#8995A5] tracking-widest uppercase">
                {progress < 40
                  ? "CALIBRATING GEOMETRY"
                  : progress < 80
                  ? "ALIGNING NEURAL MATRIX"
                  : "READY"}
              </span>
            </div>

            {/* Custom Segmented Progress Bar */}
            <div className="h-1.5 w-full bg-[#0A0E16] rounded-full overflow-hidden border border-white/10 relative">
              <div
                className="h-full bg-gradient-to-r from-[#287BFF] via-[#70DFFF] to-[#287BFF] transition-all duration-100 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-[#8995A5] pt-1 border-t border-white/5">
            <span>CORE: HYPERCUBE TESSERACT</span>
            <span>APERTURE: LOCKED</span>
          </div>
        </div>
      </div>
    </div>
  );
}
