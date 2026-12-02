"use client";

import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  ArrowRight,
  GraduationCap,
  Code2,
  Cpu,
  Compass,
  Award,
  BookOpen,
} from "lucide-react";
import Link from "next/link";

// 3D Monumental Portal Ring & Floating Parallax Megaliths
function MonumentalRingMesh({ scrollProgress }: { scrollProgress: number }) {
  const ringRef = useRef<THREE.Group>(null);
  const megalithsRef = useRef<THREE.Group>(null);
  const { camera } = useThree();

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.08;
      ringRef.current.rotation.y = Math.sin(time * 0.25) * 0.05;
    }

    if (megalithsRef.current) {
      megalithsRef.current.children.forEach((child, i) => {
        child.rotation.y += delta * (0.04 + i * 0.015);
        child.position.y += Math.sin(time * 0.8 + i) * 0.003;
      });
    }

    // Camera slowly moves toward the ring as visitor scrolls through this section
    const targetZ = THREE.MathUtils.lerp(6.8, 3.8, scrollProgress);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.06);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0.2 - scrollProgress * 0.3, 0.06);
  });

  return (
    <group position={[1.8, 0, 0]}>
      {/* 01. MONUMENTAL PORTAL RING */}
      <group ref={ringRef} position={[0, 0.5, -2.5]}>
        {/* Outer Heavy Torus Rim */}
        <mesh>
          <torusGeometry args={[3.4, 0.22, 24, 80]} />
          <meshPhysicalMaterial
            color="#C7D0DA"
            metalness={0.96}
            roughness={0.12}
            clearcoat={1.0}
            reflectivity={1.0}
          />
        </mesh>

        {/* Luminous Electric Blue Inset */}
        <mesh position={[0, 0, 0.04]}>
          <torusGeometry args={[3.25, 0.035, 12, 80]} />
          <meshBasicMaterial color="#287BFF" />
        </mesh>

        {/* Laser Ice Blue Edge Accent */}
        <mesh position={[0, 0, -0.04]}>
          <torusGeometry args={[3.55, 0.015, 8, 80]} />
          <meshBasicMaterial color="#70DFFF" />
        </mesh>

        {/* 8 Radial Structural Nodes */}
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 3.4, Math.sin(a) * 3.4, 0]}
              rotation={[0, 0, a]}
            >
              <boxGeometry args={[0.2, 0.5, 0.3]} />
              <meshStandardMaterial color="#0A0E16" metalness={0.9} roughness={0.2} />
            </mesh>
          );
        })}
      </group>

      {/* 02. FLOATING MONOLITHIC MEGALITHS AT DIFFERENT PARALLAX DEPTHS */}
      <group ref={megalithsRef} position={[1.5, 0, -6]}>
        <mesh position={[-2.2, 1.8, -1]} rotation={[0.2, 0.3, 0.1]}>
          <boxGeometry args={[0.9, 3.2, 0.9]} />
          <meshStandardMaterial color="#080C14" roughness={0.6} metalness={0.8} />
        </mesh>

        <mesh position={[2.5, -0.8, -2]} rotation={[-0.3, 0.4, 0.2]}>
          <boxGeometry args={[1.4, 2.6, 1.2]} />
          <meshStandardMaterial color="#06090F" roughness={0.5} metalness={0.85} />
        </mesh>

        <mesh position={[0.4, 3.2, -3]} rotation={[0.4, -0.5, 0.3]}>
          <boxGeometry args={[0.8, 1.8, 0.8]} />
          <meshStandardMaterial color="#0A0E16" roughness={0.7} metalness={0.75} />
        </mesh>
      </group>

      {/* 03. SPECULAR METALLIC OBSERVATION BALCONY FLOOR */}
      <mesh position={[0, -2.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial color="#06090F" metalness={0.96} roughness={0.15} />
      </mesh>

      {/* Lighting */}
      <pointLight position={[0, 1, -2]} color="#287BFF" intensity={20} distance={14} />
      <pointLight position={[2, 3, 2]} color="#70DFFF" intensity={12} distance={10} />
      <ambientLight intensity={0.4} />
    </group>
  );
}

export function CinematicAboutPortal() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      // Calculate scroll progress within this section (0 when enters, 1 when leaves)
      const progress = Math.max(0, Math.min(1, (windowHeight - rect.top) / (rect.height + windowHeight)));
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={containerRef}
      id="about-cinematic"
      className="relative z-10 py-32 sm:py-44 px-6 sm:px-12 lg:px-20 bg-[#05070B] overflow-hidden border-t border-white/10"
    >
      {/* 3D WebGL Vista Canvas in Background */}
      <div className="absolute inset-0 pointer-events-none lg:pointer-events-auto">
        {mounted && (
          <Canvas
            camera={{ position: [0, 0, 6.8], fov: 48 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            dpr={Math.min(typeof window !== "undefined" ? window.devicePixelRatio : 1, 2)}
            className="w-full h-full"
          >
            <MonumentalRingMesh scrollProgress={scrollProgress} />
          </Canvas>
        )}
      </div>

      {/* Lone Engineer Silhouette on Balcony */}
      <div className="hidden lg:block absolute right-[20%] bottom-[12%] z-20 pointer-events-none">
        <svg
          width="110"
          height="220"
          viewBox="0 0 100 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="opacity-95 filter drop-shadow-[0_0_20px_rgba(0,0,0,0.9)]"
        >
          <circle cx="50" cy="24" r="11" fill="#030407" />
          <path d="M44 34 L56 34 L58 42 L42 42 Z" fill="#040609" />
          <path d="M36 44 C34 56, 32 80, 34 105 L66 105 C68 80, 66 56, 64 44 Z" fill="#030407" />
          <path d="M32 50 C26 62, 26 82, 34 94 L36 60 Z" fill="#020305" />
          <path d="M36 105 L34 165 L32 195 L44 195 L46 135 L54 135 L56 195 L68 195 L66 165 L64 105 Z" fill="#030407" />
          <path d="M32 52 Q26 70 34 90" stroke="#70DFFF" strokeWidth="1.5" strokeLinecap="round" className="opacity-70" />
          <path d="M58 20 Q61 24 58 32" stroke="#287BFF" strokeWidth="1.2" strokeLinecap="round" className="opacity-60" />
        </svg>
      </div>

      {/* Progressive Narrative Content */}
      <div className="relative z-30 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Progressive Story Disclosure */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <div className="text-xs font-mono uppercase tracking-widest text-[#287BFF] flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#287BFF] animate-pulse" />
                // ABOUT ME • PROGRESSIVE DISCLOSURE
              </div>
              <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-[#F4F7FB] font-sans uppercase leading-[0.9]">
                BEYOND <br />
                <span className="text-[#287BFF]">THE CODE.</span>
              </h2>
            </div>

            <p className="text-base sm:text-lg text-[#C7D0DA] font-sans font-light leading-relaxed max-w-xl">
              I am an aspiring Software Development Engineer and AI Engineer. My work converges high-dimensional mathematical abstractions, low-latency concurrent rendering, and distributed architecture into reliable software products.
            </p>

            {/* Progressive Story Chapters (Subtle transitions instead of generic cards) */}
            <div className="space-y-4 max-w-xl">
              {/* Chapter 1: Academic Discipline */}
              <div className="p-4 rounded-xl bg-[#080C14]/85 border border-white/10 backdrop-blur-md space-y-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[#70DFFF]">
                    <GraduationCap className="w-4 h-4" />
                    <span className="text-xs font-mono font-bold uppercase">
                      Academic Rigor
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-[#8995A5]">2024–2028</span>
                </div>
                <div className="text-sm font-bold text-white font-sans">
                  Newton School of Technology
                </div>
                <p className="text-xs text-[#8995A5] leading-relaxed font-sans">
                  Bachelor of Technology in Computer Science &amp; Artificial Intelligence. Focus on distributed operating systems, transformer math, and data structures.
                </p>
              </div>

              {/* Chapter 2: Algorithmic Verification */}
              <div className="p-4 rounded-xl bg-[#080C14]/85 border border-white/10 backdrop-blur-md space-y-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[#287BFF]">
                    <Code2 className="w-4 h-4" />
                    <span className="text-xs font-mono font-bold uppercase">
                      Problem Solving Benchmark
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-[#70DFFF]">Verified</span>
                </div>
                <div className="text-sm font-bold text-white font-sans">
                  159+ LeetCode DSA Solutions
                </div>
                <p className="text-xs text-[#8995A5] leading-relaxed font-sans">
                  Systematic mastery of dynamic programming, graph traversals, binary search trees, and bitwise optimization.
                </p>
              </div>

              {/* Chapter 3: Engineering Philosophy */}
              <div className="p-4 rounded-xl bg-[#080C14]/85 border border-white/10 backdrop-blur-md space-y-1">
                <div className="flex items-center gap-2 text-[#70DFFF]">
                  <Cpu className="w-4 h-4" />
                  <span className="text-xs font-mono font-bold uppercase">
                    Core Philosophy
                  </span>
                </div>
                <p className="text-xs text-[#8995A5] leading-relaxed font-sans">
                  Treat software engineering as applied physics: optimize critical execution paths, decouple UI from computation loops, and measure every empirical latency boundary.
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#287BFF] to-[#70DFFF] text-[#050608] font-mono text-xs font-bold tracking-widest uppercase hover:brightness-110 active:scale-[0.98] transition-all shadow-[0_0_25px_rgba(40,123,255,0.4)]"
              >
                <span>Read Full Engineering Narrative</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: Spatial Coordinates HUD */}
          <div className="lg:col-span-5 flex flex-col items-end justify-center pointer-events-none">
            <div className="p-5 rounded-2xl border border-white/10 bg-[#080C14]/75 backdrop-blur-md text-right space-y-2 max-w-xs">
              <div className="text-[10px] font-mono text-[#287BFF] tracking-widest uppercase">
                SPATIAL CAMERA // PROGRESSIVE
              </div>
              <div className="text-xs font-mono text-white">
                DEPTH VECTOR: {(6.8 - scrollProgress * 3.0).toFixed(2)}m
              </div>
              <p className="text-[11px] font-mono text-[#8995A5] leading-relaxed">
                As you traverse the page, the observation camera moves toward the monolithic portal ring.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
