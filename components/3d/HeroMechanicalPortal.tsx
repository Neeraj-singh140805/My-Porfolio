"use client";

import React, { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { ArrowRight, FileDown, RotateCcw, Volume2, VolumeX } from "lucide-react";
import Link from "next/link";

// Custom GLSL Shader Material for traveling blue energy along rings
const EnergyRingShaderMaterial = {
  uniforms: {
    uTime: { value: 0 },
    uColor: { value: new THREE.Color("#287BFF") },
    uSecondaryColor: { value: new THREE.Color("#70DFFF") },
  },
  vertexShader: `
    varying vec2 vUv;
    varying vec3 vNormal;
    void main() {
      vUv = uv;
      vNormal = normalize(normalMatrix * normal);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform vec3 uColor;
    uniform vec3 uSecondaryColor;
    varying vec2 vUv;
    varying vec3 vNormal;

    void main() {
      // Periodic traveling energy pulses along the ring circumference (U coordinate)
      float pulse1 = sin(vUv.x * 24.0 - uTime * 5.0);
      float pulse2 = cos(vUv.x * 16.0 + uTime * 3.5);
      float energyWave = pow(max(0.0, pulse1 * 0.7 + pulse2 * 0.3), 3.0) * 2.5;

      // Rim glow using normal
      float rim = 1.0 - max(0.0, dot(vNormal, vec3(0.0, 0.0, 1.0)));
      float totalGlow = energyWave + pow(rim, 2.0) * 0.6;

      vec3 finalColor = mix(uColor, uSecondaryColor, sin(vUv.x * 12.0 - uTime * 2.0) * 0.5 + 0.5);
      gl_FragColor = vec4(finalColor * (1.0 + totalGlow), 0.85);
    }
  `,
};

interface PortalAssemblyProps {
  irisOpen: number; // 0 (closed) to 1 (fully open)
  entered: boolean;
  mousePos: { x: number; y: number };
}

function PortalAssembly({ irisOpen, entered, mousePos }: PortalAssemblyProps) {
  const outerRingRef = useRef<THREE.Group>(null);
  const midRingRef = useRef<THREE.Group>(null);
  const innerRingRef = useRef<THREE.Group>(null);
  const coreVortexRef = useRef<THREE.Group>(null);
  const energyShaderRef = useRef<THREE.ShaderMaterial>(null);
  const irisBladesGroup = useRef<THREE.Group>(null);

  // 10 Mechanical Iris Blades
  const irisBlades = useMemo(() => {
    const blades: Array<{ angle: number; id: number }> = [];
    const count = 10;
    for (let i = 0; i < count; i++) {
      blades.push({
        angle: (i / count) * Math.PI * 2,
        id: i,
      });
    }
    return blades;
  }, []);

  // Orbiting metallic satellite components
  const orbitingSatellites = useMemo(() => {
    return Array.from({ length: 8 }).map((_, i) => ({
      orbitRadius: 3.6 + (i % 3) * 0.4,
      speed: 0.4 + (i % 4) * 0.15,
      tilt: (i * Math.PI) / 4,
      scale: 0.12 + (i % 3) * 0.06,
    }));
  }, []);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    // Update Energy Shader Uniforms
    if (energyShaderRef.current) {
      energyShaderRef.current.uniforms.uTime.value = time;
    }

    // Outer Chrome Ring Rotation (Z-axis + subtle tilt wobble)
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.18;
      outerRingRef.current.rotation.x = Math.sin(time * 0.35) * 0.06;
      outerRingRef.current.rotation.y = Math.cos(time * 0.25) * 0.04;
    }

    // Mid Geared Ring Rotation (Counter-rotating on Z-axis with pitch)
    if (midRingRef.current) {
      midRingRef.current.rotation.z -= delta * 0.28;
      midRingRef.current.rotation.y = Math.sin(time * 0.4) * 0.08;
    }

    // Inner Laser Ring Rotation
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z += delta * 0.42;
    }

    // Dynamic Iris Blades Opening/Closing (sliding + rotating outward)
    if (irisBladesGroup.current) {
      irisBladesGroup.current.children.forEach((child, idx) => {
        const baseAngle = (idx / 10) * Math.PI * 2;
        // When irisOpen increases, rotate blades outward and shift radial position
        const angleOffset = irisOpen * 0.75;
        const radialShift = 1.35 + irisOpen * 0.85;

        child.position.x = Math.cos(baseAngle + angleOffset) * radialShift;
        child.position.y = Math.sin(baseAngle + angleOffset) * radialShift;
        child.rotation.z = baseAngle + angleOffset + Math.PI / 2.8;
      });
    }

    // Deep Core Vortex Rotation
    if (coreVortexRef.current) {
      coreVortexRef.current.rotation.z += delta * 0.65;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* 01. DEEP CENTRAL VORTEX & APERTURE SINGULARITY */}
      <group ref={coreVortexRef} position={[0, 0, -1.8]}>
        {/* Concentric Vortex Ribs */}
        {[-3, -2, -1, 0].map((z, idx) => (
          <mesh key={idx} position={[0, 0, z * 0.6]}>
            <torusGeometry args={[1.2 - idx * 0.15, 0.04, 12, 48]} />
            <meshBasicMaterial
              color={idx % 2 === 0 ? "#287BFF" : "#70DFFF"}
              transparent
              opacity={0.7 - idx * 0.1}
            />
          </mesh>
        ))}

        {/* Central Intense Singularity Light */}
        <pointLight position={[0, 0, -1]} color="#287BFF" intensity={25} distance={12} />
        <pointLight position={[0, 0, 0.5]} color="#70DFFF" intensity={18} distance={8} />

        {/* Deep Black Absorption Disc behind aperture */}
        <mesh position={[0, 0, -2.5]}>
          <circleGeometry args={[2.2, 48]} />
          <meshBasicMaterial color="#020306" />
        </mesh>
      </group>

      {/* 02. MECHANICAL IRIS BLADES ASSEMBLY */}
      <group ref={irisBladesGroup} position={[0, 0, -0.05]}>
        {irisBlades.map((b) => (
          <mesh key={b.id}>
            {/* Curved Titanium Iris Blade Geometry */}
            <planeGeometry args={[1.15, 0.45]} />
            <meshPhysicalMaterial
              color="#0A0E16"
              metalness={0.96}
              roughness={0.14}
              clearcoat={1.0}
              side={THREE.DoubleSide}
            />
          </mesh>
        ))}
      </group>

      {/* 03. INNER CHROME LASER RING WITH TRAVELING ENERGY SHADER */}
      <group ref={innerRingRef} position={[0, 0, 0.1]}>
        {/* Main Inner Ring Frame */}
        <mesh>
          <torusGeometry args={[1.95, 0.12, 20, 72]} />
          <meshPhysicalMaterial
            color="#D8E2EC"
            metalness={0.98}
            roughness={0.08}
            clearcoat={1.0}
            reflectivity={1.0}
          />
        </mesh>

        {/* Traveling Energy Pulse Inset Band */}
        <mesh position={[0, 0, 0.01]}>
          <torusGeometry args={[1.95, 0.035, 12, 72]} />
          <shaderMaterial
            ref={energyShaderRef}
            args={[EnergyRingShaderMaterial]}
            transparent
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Inner Serrated Mechanical Grips */}
        {Array.from({ length: 16 }).map((_, i) => {
          const a = (i / 16) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 1.82, Math.sin(a) * 1.82, 0]}
              rotation={[0, 0, a + Math.PI / 2]}
            >
              <boxGeometry args={[0.06, 0.22, 0.14]} />
              <meshStandardMaterial
                color="#0A0E16"
                metalness={0.9}
                roughness={0.2}
              />
            </mesh>
          );
        })}
      </group>

      {/* 04. MID HYDRAULIC GEARED RING */}
      <group ref={midRingRef} position={[0, 0, 0.35]}>
        <mesh>
          <torusGeometry args={[2.55, 0.14, 20, 64]} />
          <meshPhysicalMaterial
            color="#8995A5"
            metalness={0.92}
            roughness={0.18}
            clearcoat={0.8}
          />
        </mesh>

        {/* 8 Radial Hydraulic Actuators */}
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return (
            <group key={i} rotation={[0, 0, a]}>
              <mesh position={[2.65, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.05, 0.05, 0.38, 12]} />
                <meshStandardMaterial
                  color="#C7D0DA"
                  metalness={0.96}
                  roughness={0.1}
                />
              </mesh>
              {/* Cyan LED pressure indicator */}
              <mesh position={[2.82, 0, 0.06]}>
                <sphereGeometry args={[0.035, 8, 8]} />
                <meshBasicMaterial color="#70DFFF" />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* 05. MASSIVE OUTER CHROME APERTURE BEZEL & BRACKETS */}
      <group ref={outerRingRef} position={[0, 0, -0.2]}>
        {/* Main Polished Chrome Torus Bezel */}
        <mesh>
          <torusGeometry args={[3.25, 0.24, 24, 80]} />
          <meshPhysicalMaterial
            color="#E8EEF5"
            metalness={0.98}
            roughness={0.06}
            clearcoat={1.0}
            clearcoatRoughness={0.05}
            reflectivity={1.0}
          />
        </mesh>

        {/* Electric Blue Neon Accent Circumference */}
        <mesh position={[0, 0, 0.12]}>
          <torusGeometry args={[3.42, 0.02, 12, 80]} />
          <meshBasicMaterial color="#287BFF" />
        </mesh>

        {/* 12 Outer Heavy Bulkhead Mounting Brackets */}
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 3.25, Math.sin(a) * 3.25, 0.08]}
              rotation={[0, 0, a]}
            >
              <boxGeometry args={[0.18, 0.48, 0.3]} />
              <meshStandardMaterial
                color="#06090F"
                metalness={0.95}
                roughness={0.25}
              />
            </mesh>
          );
        })}
      </group>

      {/* 06. SMALL METALLIC SATELLITES ORBITING THE CENTRAL PORTAL */}
      {orbitingSatellites.map((sat, idx) => (
        <group key={idx} rotation={[sat.tilt, idx * 0.8, 0]}>
          <mesh position={[sat.orbitRadius, 0, 0]} scale={sat.scale}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color="#C7D0DA"
              metalness={0.95}
              roughness={0.12}
            />
          </mesh>
          {/* Subtle blue orbit trail glint */}
          <mesh position={[sat.orbitRadius, 0, 0]} scale={sat.scale * 1.3}>
            <octahedronGeometry args={[1, 0]} />
            <meshBasicMaterial color="#70DFFF" wireframe />
          </mesh>
        </group>
      ))}

      {/* Floating Metallic Dust Cloud */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[
              new Float32Array(
                Array.from({ length: 80 * 3 }, () => (Math.random() - 0.5) * 10)
              ),
              3,
            ]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          color="#70DFFF"
          transparent
          opacity={0.65}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

// Camera Controller: Handles subtle parallax, idle hovering, and smooth "ENTER" push-through
function CinematicCameraController({
  entered,
  onTraversalComplete,
  mousePos,
}: {
  entered: boolean;
  onTraversalComplete: () => void;
  mousePos: { x: number; y: number };
}) {
  const { camera } = useThree();
  const transitionProgress = useRef(0);
  const hasFinishedTraversal = useRef(false);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    if (!entered) {
      // Idle floating camera with responsive mouse parallax
      const targetX = mousePos.x * 0.7 + Math.sin(time * 0.4) * 0.15;
      const targetY = -mousePos.y * 0.5 + Math.cos(time * 0.5) * 0.12;
      const targetZ = 7.2 + Math.sin(time * 0.3) * 0.2;

      camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.04);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.04);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.04);
      camera.lookAt(0, 0, 0);
    } else {
      // ENTER CLICKED: Camera zooms smoothly THROUGH the mechanical portal aperture!
      transitionProgress.current = Math.min(1, transitionProgress.current + delta * 0.75);
      const p = transitionProgress.current;

      // Cubic ease-in-out curve
      const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;

      // Travel from z = 7.2 straight through the aperture down to z = -3.5
      camera.position.z = THREE.MathUtils.lerp(7.2, -3.5, eased);
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, 0, 0.08);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0, 0.08);
      camera.lookAt(0, 0, -10);

      if (p >= 0.98 && !hasFinishedTraversal.current) {
        hasFinishedTraversal.current = true;
        onTraversalComplete();
      }
    }
  });

  return null;
}

export function HeroMechanicalPortal() {
  const [entered, setEntered] = useState(false);
  const [irisOpen, setIrisOpen] = useState(0.2); // slight opening at start
  const [revealed, setRevealed] = useState(false);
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

  const handleEnterMachine = () => {
    if (entered) return;
    setEntered(true);
    // Iris opens smoothly as camera enters
    setIrisOpen(1.0);
  };

  const handleResetPortal = () => {
    setEntered(false);
    setIrisOpen(0.2);
    setRevealed(false);
  };

  return (
    <section className="relative min-h-[96vh] flex flex-col justify-center px-6 sm:px-12 lg:px-20 overflow-hidden bg-[#05070B]">
      {/* 3D WebGL Canvas Layer */}
      <div className="absolute inset-0 z-0">
        {mounted && (
          <Canvas
            camera={{ position: [0, 0, 7.2], fov: 48 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            dpr={Math.min(typeof window !== "undefined" ? window.devicePixelRatio : 1, 2)}
            className="w-full h-full"
          >
            <ambientLight intensity={0.45} />
            <directionalLight position={[5, 8, 6]} intensity={2.2} color="#F4F7FB" />
            <pointLight position={[-6, -4, 4]} color="#287BFF" intensity={12} distance={18} />
            <spotLight
              position={[0, 6, 8]}
              angle={0.65}
              penumbra={0.8}
              intensity={16}
              color="#70DFFF"
              distance={20}
            />

            <PortalAssembly
              irisOpen={irisOpen}
              entered={entered}
              mousePos={mousePos}
            />

            <CinematicCameraController
              entered={entered}
              onTraversalComplete={() => setRevealed(true)}
              mousePos={mousePos}
            />
          </Canvas>
        )}
      </div>

      {/* BEFORE ENTERING: Interactive Hero Controls & Portal Entrance HUD */}
      {!revealed && (
        <div
          className={`relative z-10 max-w-7xl mx-auto w-full pt-16 pb-20 transition-all duration-700 ${
            entered ? "opacity-0 scale-95 pointer-events-none" : "opacity-100"
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Heading & Initiation CTA */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0A0E16]/80 border border-[#287BFF]/30 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-[#287BFF] animate-ping" />
                <span className="text-[11px] font-mono tracking-widest text-[#70DFFF] uppercase font-semibold">
                  THE FORGE // SYSTEM ONLINE
                </span>
              </div>

              <div className="space-y-2">
                <div className="text-xs sm:text-sm font-mono tracking-widest text-[#287BFF] uppercase font-semibold">
                  // ENTER THE MECHANICAL CORE
                </div>
                <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-[#F4F7FB] font-sans leading-[0.9] uppercase">
                  ACTIVE
                  <br />
                  <span className="text-[#287BFF]">PORTAL.</span>
                </h1>
              </div>

              <p className="text-base sm:text-lg text-[#C7D0DA] font-sans font-light leading-relaxed max-w-lg">
                Multi-axis chrome rings with mechanical iris blades, traveling energy shaders, and spatial depth. Step through the aperture to explore my engineering body of work.
              </p>

              {/* Enter Button (Triggers Cinematic Travel Through the Portal) */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                <button
                  onClick={handleEnterMachine}
                  className="px-9 py-4 rounded-full bg-gradient-to-r from-[#287BFF] to-[#70DFFF] text-[#050608] font-mono text-xs font-bold tracking-widest uppercase hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(40,123,255,0.45)] group"
                >
                  <span>ENTER THE MACHINE</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </button>

                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 rounded-full bg-[#080C14]/90 border border-white/15 hover:border-[#287BFF]/50 text-[#F4F7FB] font-mono text-xs tracking-wider uppercase hover:bg-white/[0.04] transition-all flex items-center justify-center gap-2 backdrop-blur-md"
                >
                  <FileDown className="w-4 h-4 text-[#70DFFF]" />
                  <span>VIEW RESUME</span>
                </a>
              </div>

              {/* Status Telemetry */}
              <div className="pt-6 flex flex-wrap items-center gap-4 text-[11px] font-mono text-[#8995A5]">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#70DFFF]" />
                  <span>Iris Blades Calibrated</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#287BFF]" />
                  <span>Energy Shader Synchronized</span>
                </div>
              </div>
            </div>

            {/* Right Column: Portal Spatial HUD */}
            <div className="hidden lg:flex lg:col-span-5 flex-col items-end justify-center pointer-events-none">
              <div className="p-5 rounded-2xl border border-white/10 bg-[#080C14]/75 backdrop-blur-md text-right space-y-2 max-w-xs">
                <div className="text-[10px] font-mono text-[#287BFF] tracking-widest uppercase">
                  PORTAL VECTOR // 001
                </div>
                <div className="text-xs font-mono text-[#F4F7FB]">
                  CLICK [ENTER] TO PASS THROUGH
                </div>
                <p className="text-[11px] font-mono text-[#8995A5] leading-relaxed">
                  Real-time physics-calculated camera trajectory with depth-based aperture displacement.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* AFTER ENTERING: Grand Reveal of NEERAJ SINGH & Role */}
      {revealed && (
        <div className="relative z-20 max-w-7xl mx-auto w-full pt-16 pb-20 animate-fadeIn">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Revealed Identity (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0A0E16]/90 border border-[#287BFF]/40 text-[#70DFFF] text-[10px] font-mono uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-[#287BFF] animate-pulse" />
                // APERTURE TRAVERSED • CORE INITIALIZED
              </div>

              {/* Major Editorial Headline */}
              <div className="space-y-1">
                <h1 className="text-6xl sm:text-8xl lg:text-9xl font-black tracking-tighter text-[#F4F7FB] font-sans leading-[0.85] uppercase">
                  NEERAJ
                  <br />
                  <span className="text-[#287BFF]">SINGH</span>
                </h1>
                <div className="pt-2 text-lg sm:text-2xl font-mono text-[#70DFFF] font-semibold tracking-wide">
                  SOFTWARE DEVELOPER &amp; AI ENGINEER
                </div>
              </div>

              {/* Supporting Statements */}
              <div className="space-y-1 text-base sm:text-xl text-[#C7D0DA] font-sans font-light leading-relaxed max-w-xl">
                <p>Building intelligent systems. Engineering meaningful experiences.</p>
                <p className="text-xs sm:text-sm text-[#8995A5] pt-2">
                  Newton School of Technology (2024–2028) • 159+ LeetCode DSA Verified
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                <Link
                  href="#project-worlds"
                  className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#287BFF] to-[#70DFFF] text-[#050608] font-mono text-xs font-bold tracking-widest uppercase hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(40,123,255,0.4)]"
                >
                  <span>EXPLORE MY WORK</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3.5 rounded-full bg-[#080C14]/90 border border-white/15 hover:border-[#287BFF]/50 text-[#F4F7FB] font-mono text-xs tracking-wider uppercase hover:bg-white/[0.04] transition-all flex items-center justify-center gap-2 backdrop-blur-md"
                >
                  <FileDown className="w-4 h-4 text-[#70DFFF]" />
                  <span>VIEW RESUME</span>
                </a>

                <button
                  onClick={handleResetPortal}
                  title="Re-engage Portal Camera"
                  className="p-3.5 rounded-full bg-[#080C14]/90 border border-white/15 hover:border-[#287BFF]/60 text-[#8995A5] hover:text-[#70DFFF] transition-all backdrop-blur-md self-center sm:self-auto"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Column: Spatial Telemetry */}
            <div className="hidden lg:flex lg:col-span-5 flex-col items-end justify-center pointer-events-none">
              <div className="p-5 rounded-2xl border border-white/10 bg-[#080C14]/75 backdrop-blur-md text-right space-y-2 max-w-xs">
                <div className="text-[10px] font-mono text-[#287BFF] tracking-widest uppercase">
                  FORGE CHAMBER // 001
                </div>
                <div className="text-xs font-mono text-[#F4F7FB]">
                  COORDINATES: 28.6139° N, 77.2090° E
                </div>
                <p className="text-[11px] font-mono text-[#8995A5] leading-relaxed">
                  Scroll down to explore project worlds, neural computing, and exploded systems architecture.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Scroll Indicator Pill */}
      <div className="absolute bottom-6 right-10 z-20 hidden lg:flex flex-col items-center gap-2 pointer-events-none opacity-80">
        <div className="w-5 h-9 rounded-full border-2 border-white/20 flex items-start justify-center p-1">
          <div className="w-1.5 h-2.5 rounded-full bg-[#287BFF] animate-bounce" />
        </div>
        <span className="text-[10px] font-mono tracking-widest text-[#8995A5] uppercase">
          SCROLL TO EXPLORE
        </span>
      </div>
    </section>
  );
}
