"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ArrowRight, Award, GraduationCap, Code2, Compass } from "lucide-react";

// 3D Portal Archway Scene with floating megaliths and volumetric lighting
function VistaArchwayMesh() {
  const portalRingRef = useRef<THREE.Group>(null);
  const megalithsRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();
    if (portalRingRef.current) {
      portalRingRef.current.rotation.z += delta * 0.08;
    }
    if (megalithsRef.current) {
      megalithsRef.current.rotation.y = Math.sin(time * 0.15) * 0.08;
    }
  });

  return (
    <group position={[1.5, -0.4, 0]}>
      {/* 01. MASSIVE PORTAL RING ARCHWAY */}
      <group ref={portalRingRef} position={[0, 0.8, -2]}>
        {/* Outer Heavy Circular Arch Frame */}
        <mesh>
          <torusGeometry args={[3.2, 0.22, 24, 72]} />
          <meshStandardMaterial
            color="#0A0E16"
            metalness={0.92}
            roughness={0.25}
          />
        </mesh>

        {/* Luminous Electric Blue Inset Ring */}
        <mesh position={[0, 0, 0.03]}>
          <torusGeometry args={[3.08, 0.04, 12, 72]} />
          <meshBasicMaterial color="#287BFF" />
        </mesh>

        {/* Secondary Ice Blue Counter Ring */}
        <mesh position={[0, 0, -0.03]}>
          <torusGeometry args={[3.32, 0.02, 8, 72]} />
          <meshBasicMaterial color="#70DFFF" />
        </mesh>

        {/* Radial Aperture Nodes */}
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i / 8) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 3.2, Math.sin(angle) * 3.2, 0]}
            >
              <boxGeometry args={[0.2, 0.45, 0.3]} />
              <meshStandardMaterial
                color="#C7D0DA"
                metalness={0.9}
                roughness={0.15}
              />
            </mesh>
          );
        })}
      </group>

      {/* 02. FLOATING MONOLITHIC MEGALITHS IN THE DISTANCE */}
      <group ref={megalithsRef} position={[2, 1, -6]}>
        <mesh position={[-1, 1.2, 0]} rotation={[0.2, 0.4, 0.1]}>
          <boxGeometry args={[0.9, 2.8, 0.9]} />
          <meshStandardMaterial
            color="#070B12"
            metalness={0.8}
            roughness={0.6}
          />
        </mesh>
        <mesh position={[2, -0.5, -1]} rotation={[-0.3, 0.2, 0.3]}>
          <boxGeometry args={[1.2, 2.2, 1.1]} />
          <meshStandardMaterial
            color="#0A0E16"
            metalness={0.8}
            roughness={0.5}
          />
        </mesh>
        <mesh position={[0.5, 2.5, -2]} rotation={[0.4, -0.5, 0.2]}>
          <boxGeometry args={[0.8, 1.6, 0.8]} />
          <meshStandardMaterial
            color="#080C14"
            metalness={0.7}
            roughness={0.6}
          />
        </mesh>
      </group>

      {/* 03. METALLIC OBSERVATION BALCONY FLOOR */}
      <mesh position={[0, -1.8, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[10, 8]} />
        <meshStandardMaterial
          color="#06090F"
          metalness={0.95}
          roughness={0.2}
        />
      </mesh>

      {/* 04. CINEMATIC LIGHTING */}
      <pointLight position={[0, 1, -1.5]} color="#287BFF" intensity={18} distance={12} />
      <pointLight position={[2, 3, 2]} color="#70DFFF" intensity={10} distance={10} />
      <ambientLight intensity={0.4} />
    </group>
  );
}

export function AboutPortalVista() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative z-10 py-28 sm:py-36 px-6 sm:px-12 lg:px-20 bg-[#05070B] overflow-hidden border-t border-white/10">
      {/* 3D WebGL Vista Canvas in Background */}
      <div className="absolute inset-0 pointer-events-none lg:pointer-events-auto">
        {mounted && (
          <Canvas
            camera={{ position: [0, 0, 6], fov: 48 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            dpr={Math.min(typeof window !== "undefined" ? window.devicePixelRatio : 1, 2)}
            className="w-full h-full"
          >
            <VistaArchwayMesh />
          </Canvas>
        )}
      </div>

      {/* Lone Engineer Silhouette Overlay on Observation Balcony (Right Side) */}
      <div className="hidden lg:block absolute right-[18%] bottom-[12%] z-20 pointer-events-none">
        <svg
          width="110"
          height="220"
          viewBox="0 0 100 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="opacity-95 filter drop-shadow-[0_0_15px_rgba(0,0,0,0.9)]"
        >
          {/* Head & Hood */}
          <circle cx="50" cy="24" r="11" fill="#030407" />
          {/* Neck & Collar */}
          <path d="M44 34 L56 34 L58 42 L42 42 Z" fill="#040609" />
          {/* Torso & Backpack Silhouette */}
          <path
            d="M36 44 C34 56, 32 80, 34 105 L66 105 C68 80, 66 56, 64 44 Z"
            fill="#030407"
          />
          {/* Left Backpack Contour */}
          <path
            d="M32 50 C26 62, 26 82, 34 94 L36 60 Z"
            fill="#020305"
          />
          {/* Legs & Boots */}
          <path
            d="M36 105 L34 165 L32 195 L44 195 L46 135 L54 135 L56 195 L68 195 L66 165 L64 105 Z"
            fill="#030407"
          />
          {/* Subtle Electric Blue Rim Light Glint on Shoulder & Backpack */}
          <path
            d="M32 52 Q26 70 34 90"
            stroke="#70DFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="opacity-70"
          />
          <path
            d="M58 20 Q61 24 58 32"
            stroke="#287BFF"
            strokeWidth="1.2"
            strokeLinecap="round"
            className="opacity-60"
          />
        </svg>
      </div>

      {/* Foreground Content (MATCHING PANEL 6 MOCKUP) */}
      <div className="relative z-30 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Typography, Narrative, and Verified Badges (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            {/* Tagline & Section Subtitle */}
            <div className="space-y-3">
              <div className="text-xs font-mono uppercase tracking-widest text-[#287BFF] flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#287BFF] animate-pulse" />
                // ABOUT ME
              </div>
              <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-[#F4F7FB] font-sans uppercase leading-[0.9]">
                BEYOND <br />
                <span className="text-[#287BFF]">THE CODE.</span>
              </h2>
            </div>

            <p className="text-base sm:text-lg text-[#C7D0DA] font-sans font-light leading-relaxed max-w-xl">
              A journey of curiosity, constant learning and building. Third-year Computer Science and AI undergraduate targeting high-impact Software Development Engineer and AI/ML Engineering roles.
            </p>

            {/* Verified Academic & Algorithmic Credentials */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
              <div className="p-4 rounded-xl bg-[#080C14]/85 border border-white/10 backdrop-blur-md space-y-1.5">
                <div className="flex items-center gap-2 text-[#70DFFF]">
                  <GraduationCap className="w-4 h-4" />
                  <span className="text-xs font-mono font-bold uppercase">
                    ACADEMIC DISCIPLINE
                  </span>
                </div>
                <div className="text-sm font-bold text-[#F4F7FB]">
                  Newton School of Technology
                </div>
                <div className="text-xs text-[#8995A5] font-mono">
                  B.Tech CS &amp; AI (2024–2028)
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#080C14]/85 border border-white/10 backdrop-blur-md space-y-1.5">
                <div className="flex items-center gap-2 text-[#287BFF]">
                  <Code2 className="w-4 h-4" />
                  <span className="text-xs font-mono font-bold uppercase">
                    DSA BENCHMARK
                  </span>
                </div>
                <div className="text-sm font-bold text-[#F4F7FB]">
                  159+ LeetCode Solved
                </div>
                <div className="text-xs text-[#8995A5] font-mono">
                  Arrays, Graphs, DP, Trees
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#287BFF] to-[#70DFFF] text-[#050608] font-mono text-xs font-bold tracking-widest uppercase hover:brightness-110 active:scale-[0.98] transition-all shadow-[0_0_25px_rgba(40,123,255,0.4)]"
              >
                <span>KNOW MORE</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: Floating Spatial Coordinates HUD */}
          <div className="lg:col-span-5 flex flex-col items-end justify-center pointer-events-none">
            <div className="p-5 rounded-xl border border-white/10 bg-[#080C14]/75 backdrop-blur-md text-right space-y-2 max-w-xs">
              <div className="text-[10px] font-mono text-[#287BFF] tracking-widest uppercase">
                OBSERVATION DECK // VISTA 006
              </div>
              <div className="text-xs font-mono text-[#F4F7FB]">
                PORTAL APERTURE: ENGAGED
              </div>
              <p className="text-[11px] font-mono text-[#8995A5] leading-relaxed">
                Transforming mathematical abstractions and scalable infrastructure into production-grade systems.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
