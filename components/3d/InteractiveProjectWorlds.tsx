"use client";

import React, { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  ArrowRight,
  ExternalLink,
  Github,
  Maximize2,
  Minimize2,
  Sparkles,
  Layers,
  Activity,
  Globe2,
  Music,
  HeartPulse,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { PROJECTS_DATA, Project } from "@/data/portfolioData";

type ProjectWorldKey = "zomato" | "nasa" | "harmonix" | "wellora";

// 01. ZOMATO 3D WORLD: Animated Geospatial Delivery Routes & Data Streams
function ZomatoDeliveryWorld({ isFocused }: { isFocused: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const streamParticlesRef = useRef<THREE.Points>(null);

  // Delivery nodes (restaurants & customer delivery hubs)
  const nodes = useMemo(() => {
    return [
      { pos: [-1.8, -0.6, 0.4], label: "Hub Central", isHub: true },
      { pos: [1.6, -0.4, -0.6], label: "District East", isHub: true },
      { pos: [-0.6, -0.8, -1.4], label: "South Kitchen", isHub: true },
      { pos: [0.8, -0.5, 1.2], label: "North Cluster", isHub: true },
      { pos: [-1.2, -0.7, 1.4], label: "Drop A", isHub: false },
      { pos: [1.9, -0.5, 0.8], label: "Drop B", isHub: false },
      { pos: [-0.2, -0.7, 0.2], label: "Drop C", isHub: false },
      { pos: [0.4, -0.6, -1.8], label: "Drop D", isHub: false },
    ];
  }, []);

  // Arc trajectories between hubs and drops
  const arcs = useMemo(() => {
    const list: THREE.Vector3[][] = [];
    const pairs = [
      [nodes[0].pos, nodes[4].pos],
      [nodes[0].pos, nodes[6].pos],
      [nodes[1].pos, nodes[5].pos],
      [nodes[1].pos, nodes[7].pos],
      [nodes[2].pos, nodes[6].pos],
      [nodes[3].pos, nodes[4].pos],
      [nodes[3].pos, nodes[5].pos],
    ];

    pairs.forEach(([p1, p2]) => {
      const v1 = new THREE.Vector3(...p1);
      const v2 = new THREE.Vector3(...p2);
      const mid = new THREE.Vector3().addVectors(v1, v2).multiplyScalar(0.5);
      mid.y += 0.8; // arch height
      const curve = new THREE.QuadraticBezierCurve3(v1, mid, v2);
      list.push(curve.getPoints(24));
    });

    return list;
  }, [nodes]);

  // Streaming packet points
  const [packetPositions] = useMemo(() => {
    const count = 60;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 4;
      pos[i * 3 + 1] = Math.random() * 1.2 - 0.6;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    return [pos];
  }, []);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.12;
    }
    if (streamParticlesRef.current) {
      const positions = streamParticlesRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < positions.length / 3; i++) {
        positions[i * 3 + 1] += delta * 0.4;
        if (positions[i * 3 + 1] > 1.2) {
          positions[i * 3 + 1] = -0.8;
        }
      }
      streamParticlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef} position={[-3.5, 0, 0]}>
      {/* Base Topographic Grid */}
      <mesh position={[0, -0.9, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4.5, 4.5, 16, 16]} />
        <meshStandardMaterial
          color="#120507"
          wireframe
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* Nodes & Pulsing Beacons */}
      {nodes.map((node, i) => (
        <group key={i} position={node.pos as [number, number, number]}>
          <mesh>
            <sphereGeometry args={[node.isHub ? 0.12 : 0.07, 16, 16]} />
            <meshStandardMaterial
              color={node.isHub ? "#EF4444" : "#F87171"}
              emissive="#DC2626"
              emissiveIntensity={1.5}
            />
          </mesh>
          {/* Ground pulse ring */}
          <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.15, 0.22, 16]} />
            <meshBasicMaterial color="#EF4444" transparent opacity={0.6} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}

      {/* Trajectory Arcs */}
      {arcs.map((points, idx) => {
        const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
        return (
          <line key={idx}>
            <bufferGeometry attach="geometry" {...lineGeo} />
            <lineBasicMaterial color="#EF4444" transparent opacity={0.65} />
          </line>
        );
      })}

      {/* Streaming Packets */}
      <points ref={streamParticlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[packetPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          color="#FCA5A5"
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Core Red Glow */}
      <pointLight position={[0, 0.4, 0]} color="#EF4444" intensity={8} distance={6} />
    </group>
  );
}

// 02. NASA EXOPLANETS 3D WORLD: Rotating Planetary System with Kepler Orbits
function NasaExoplanetWorld({ isFocused }: { isFocused: boolean }) {
  const systemRef = useRef<THREE.Group>(null);
  const planet1Ref = useRef<THREE.Group>(null);
  const planet2Ref = useRef<THREE.Group>(null);
  const planet3Ref = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();
    if (systemRef.current) {
      systemRef.current.rotation.y = time * 0.08;
    }
    // Kepler-style orbital revolutions
    if (planet1Ref.current) {
      planet1Ref.current.rotation.y = time * 0.85;
    }
    if (planet2Ref.current) {
      planet2Ref.current.rotation.y = time * 0.48;
    }
    if (planet3Ref.current) {
      planet3Ref.current.rotation.y = time * 0.28;
    }
  });

  return (
    <group ref={systemRef} position={[-1.2, 0, 0]}>
      {/* Central Host Star with Atmospheric Coronal Glow */}
      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial
          color="#93C5FD"
          emissive="#287BFF"
          emissiveIntensity={2.5}
          roughness={0.2}
        />
      </mesh>
      <pointLight position={[0, 0, 0]} color="#3B82F6" intensity={18} distance={8} />

      {/* Orbit 1: Inner Habitable Planet (Kepler-452b analog) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.2, 1.22, 64]} />
        <meshBasicMaterial color="#3B82F6" transparent opacity={0.4} side={THREE.DoubleSide} />
      </mesh>
      <group ref={planet1Ref}>
        <group position={[1.21, 0, 0]}>
          <mesh>
            <sphereGeometry args={[0.13, 20, 20]} />
            <meshStandardMaterial color="#60A5FA" roughness={0.4} />
          </mesh>
          {/* Cyan atmosphere aura */}
          <mesh scale={1.25}>
            <sphereGeometry args={[0.13, 16, 16]} />
            <meshBasicMaterial color="#70DFFF" wireframe transparent opacity={0.3} />
          </mesh>
        </group>
      </group>

      {/* Orbit 2: Gas Giant with Rings (TESS transit candidate) */}
      <mesh rotation={[-Math.PI / 2 + 0.15, 0, 0]}>
        <ringGeometry args={[2.0, 2.02, 64]} />
        <meshBasicMaterial color="#287BFF" transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>
      <group ref={planet2Ref}>
        <group position={[2.01, 0, 0]}>
          <mesh>
            <sphereGeometry args={[0.22, 24, 24]} />
            <meshStandardMaterial color="#1D4ED8" roughness={0.3} />
          </mesh>
          {/* Planetary rings */}
          <mesh rotation={[Math.PI * 0.35, 0, 0]}>
            <ringGeometry args={[0.3, 0.44, 32]} />
            <meshBasicMaterial color="#93C5FD" transparent opacity={0.6} side={THREE.DoubleSide} />
          </mesh>
        </group>
      </group>

      {/* Orbit 3: Outer Rocky World */}
      <mesh rotation={[-Math.PI / 2 - 0.1, 0, 0]}>
        <ringGeometry args={[2.8, 2.82, 64]} />
        <meshBasicMaterial color="#1E40AF" transparent opacity={0.3} side={THREE.DoubleSide} />
      </mesh>
      <group ref={planet3Ref}>
        <group position={[2.81, 0, 0]}>
          <mesh>
            <sphereGeometry args={[0.16, 18, 18]} />
            <meshStandardMaterial color="#0284C7" roughness={0.5} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

// 03. HARMONIX 3D WORLD: Audio-Reactive Geometry & Frequency Equalizer
function HarmonixAudioWorld({ isFocused }: { isFocused: boolean }) {
  const barsGroup = useRef<THREE.Group>(null);
  const ribbonRef = useRef<THREE.Mesh>(null);

  // 18 Frequency Spectrum Towers in circular arrangement
  const barCount = 18;

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (barsGroup.current) {
      barsGroup.current.children.forEach((bar, idx) => {
        // Simulated audio frequency dynamics (sub-bass to treble)
        const freqWave =
          Math.sin(time * 4.5 + idx * 0.45) * 0.4 +
          Math.cos(time * 2.8 + idx * 0.8) * 0.3 +
          0.8;
        bar.scale.y = Math.max(0.2, freqWave * 1.5);
      });
      barsGroup.current.rotation.y = time * 0.18;
    }

    if (ribbonRef.current) {
      ribbonRef.current.rotation.z = Math.sin(time * 0.5) * 0.15;
    }
  });

  return (
    <group position={[1.2, 0, 0]}>
      {/* Central Audio Equalizer Radial Cluster */}
      <group ref={barsGroup} position={[0, -0.6, 0]}>
        {Array.from({ length: barCount }).map((_, i) => {
          const angle = (i / barCount) * Math.PI * 2;
          const r = 1.35;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * r, 0.4, Math.sin(angle) * r]}
            >
              <boxGeometry args={[0.09, 1.2, 0.09]} />
              <meshPhysicalMaterial
                color="#A855F7"
                emissive="#9333EA"
                emissiveIntensity={1.4}
                metalness={0.9}
                roughness={0.15}
              />
            </mesh>
          );
        })}
      </group>

      {/* Undulating Audio Waveform Torus Ribbon */}
      <mesh ref={ribbonRef} rotation={[Math.PI * 0.3, 0, 0]}>
        <torusGeometry args={[1.9, 0.035, 16, 64]} />
        <meshBasicMaterial color="#E879F9" transparent opacity={0.85} />
      </mesh>

      {/* Core Audio Violet Glow */}
      <pointLight position={[0, 0, 0]} color="#A855F7" intensity={15} distance={7} />
    </group>
  );
}

// 04. WELLORA 3D WORLD: Layered Medical Data Structures & Compound DB Index
function WelloraMedicalWorld({ isFocused }: { isFocused: boolean }) {
  const stackGroup = useRef<THREE.Group>(null);
  const ecgLineRef = useRef<THREE.Line>(null);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();
    if (stackGroup.current) {
      stackGroup.current.rotation.y = Math.sin(time * 0.3) * 0.2 + time * 0.05;
      stackGroup.current.position.y = Math.sin(time * 1.2) * 0.08;
    }
  });

  // Layered Holographic Medical Planes
  const planes = [
    { y: -0.6, name: "Database & RBAC", color: "#06B6D4" },
    { y: -0.1, name: "Appointments & Triage", color: "#22D3EE" },
    { y: 0.4, name: "Real-time Telemetry", color: "#67E8F9" },
    { y: 0.9, name: "Presentation Layer", color: "#A5F3FC" },
  ];

  return (
    <group ref={stackGroup} position={[3.5, 0, 0]}>
      {planes.map((p, idx) => (
        <group key={idx} position={[0, p.y, 0]}>
          {/* Translucent Medical Data Plane */}
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.8, 1.4]} />
            <meshPhysicalMaterial
              color="#042F2E"
              metalness={0.8}
              roughness={0.2}
              transmission={0.65}
              transparent
              opacity={0.7}
              side={THREE.DoubleSide}
            />
          </mesh>

          {/* Cyan Luminous Border */}
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.82, 1.42]} />
            <meshBasicMaterial color={p.color} wireframe />
          </mesh>

          {/* Data Points on Plane */}
          {[-0.5, 0.5].map((x, xi) => (
            <mesh key={xi} position={[x, 0.02, 0.3]}>
              <sphereGeometry args={[0.045, 8, 8]} />
              <meshBasicMaterial color={p.color} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Vertical Compound Indexing Bus Rods */}
      {[-0.8, 0.8].map((x, idx) => (
        <mesh key={idx} position={[x, 0.15, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 1.8, 8]} />
          <meshBasicMaterial color="#06B6D4" transparent opacity={0.7} />
        </mesh>
      ))}

      {/* Core Cyan Medical Glow */}
      <pointLight position={[0, 0.2, 0]} color="#06B6D4" intensity={12} distance={6} />
    </group>
  );
}

// Camera Controller: Swoops toward selected project or backs out to multi-world overview
function MultiWorldCameraController({
  selectedWorld,
  mousePos,
}: {
  selectedWorld: ProjectWorldKey | null;
  mousePos: { x: number; y: number };
}) {
  const { camera } = useThree();

  // Target positions based on selected project world
  const targets: Record<ProjectWorldKey, { x: number; y: number; z: number }> = {
    zomato: { x: -3.5, y: 0.2, z: 3.2 },
    nasa: { x: -1.2, y: 0.3, z: 3.5 },
    harmonix: { x: 1.2, y: 0.2, z: 3.2 },
    wellora: { x: 3.5, y: 0.3, z: 3.2 },
  };

  useFrame((_, delta) => {
    let tx = 0;
    let ty = 0;
    let tz = 7.5; // Overview distance

    if (selectedWorld && targets[selectedWorld]) {
      tx = targets[selectedWorld].x;
      ty = targets[selectedWorld].y;
      tz = targets[selectedWorld].z;
    } else {
      // Gallery overview with mouse parallax
      tx = mousePos.x * 0.8;
      ty = -mousePos.y * 0.5;
      tz = 7.5;
    }

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, tx, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, ty, 0.05);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, tz, 0.05);

    if (selectedWorld && targets[selectedWorld]) {
      camera.lookAt(targets[selectedWorld].x, 0, 0);
    } else {
      camera.lookAt(0, 0, 0);
    }
  });

  return null;
}

export function InteractiveProjectWorlds() {
  const [selectedWorld, setSelectedWorld] = useState<ProjectWorldKey | null>(null);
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

  const projectDetails: Record<
    ProjectWorldKey,
    {
      id: string;
      title: string;
      subtitle: string;
      tagline: string;
      accent: string;
      glowClass: string;
      metrics: { label: string; value: string }[];
      tech: string[];
      githubUrl: string;
      liveUrl: string;
    }
  > = {
    zomato: {
      id: "zomato-analytics",
      title: "Zomato Delivery Analytics",
      subtitle: "3D Geospatial Node Routing & Telemetry",
      tagline:
        "High-throughput analytics engine processing 45,000+ orders with real-time geospatial dispatch telemetry and optimized aggregation pipelines.",
      accent: "text-red-400 border-red-500/50 bg-red-950/20",
      glowClass: "shadow-[0_0_30px_rgba(239,68,68,0.3)]",
      metrics: [
        { label: "Orders Streamed", value: "45,000+" },
        { label: "Query Latency", value: "< 24ms" },
        { label: "Delivery Routes", value: "Real-time" },
      ],
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Recharts"],
      githubUrl: "https://github.com/neerajsingh22",
      liveUrl: "https://zomato-analytics-dashboard.vercel.app",
    },
    nasa: {
      id: "nasa-exoplanet",
      title: "NASA Exoplanets System",
      subtitle: "Orbital Astrophysics & Kepler Classification",
      tagline:
        "Orbital astrophysical platform classifying 5,000+ candidate exoplanets from Kepler & TESS transit light curves with deep learning confidence intervals.",
      accent: "text-blue-400 border-blue-500/50 bg-blue-950/20",
      glowClass: "shadow-[0_0_30px_rgba(59,130,246,0.3)]",
      metrics: [
        { label: "Exoplanets Cataloged", value: "5,000+" },
        { label: "Transit Curves", value: "Real-time" },
        { label: "Prediction Accuracy", value: "94.2%" },
      ],
      tech: ["Python", "TensorFlow", "React", "D3.js"],
      githubUrl: "https://github.com/neerajsingh22",
      liveUrl: "https://nasa-exoplanets.vercel.app",
    },
    harmonix: {
      id: "harmonix-audio",
      title: "Harmonix Audio Engine",
      subtitle: "Decoupled Web Audio Frequency Spectrum",
      tagline:
        "Web Audio synthesizer and spectrum visualizer decoupling audio DSP clock from main UI thread for guaranteed sub-120ms latency and 60 FPS rendering.",
      accent: "text-purple-400 border-purple-500/50 bg-purple-950/20",
      glowClass: "shadow-[0_0_30px_rgba(168,85,247,0.3)]",
      metrics: [
        { label: "Audio Clock Drift", value: "< 120ms" },
        { label: "FFT Resolution", value: "2048 Bins" },
        { label: "Render Framerate", value: "60 FPS" },
      ],
      tech: ["Web Audio API", "Web Workers", "Canvas", "Next.js"],
      githubUrl: "https://github.com/neerajsingh22",
      liveUrl: "https://harmonix-player.vercel.app",
    },
    wellora: {
      id: "wellora-health",
      title: "Wellora Health Platform",
      subtitle: "Layered Architecture & Compound Indexing",
      tagline:
        "Healthcare triage and clinical management system with compound MongoDB indexing, zero-trust role-based access control, and asynchronous vitals stream.",
      accent: "text-cyan-400 border-cyan-500/50 bg-cyan-950/20",
      glowClass: "shadow-[0_0_30px_rgba(6,182,212,0.3)]",
      metrics: [
        { label: "Indexed Query Time", value: "14ms Avg" },
        { label: "RBAC Security", value: "Zero Trust" },
        { label: "Audit Conformance", value: "Strict" },
      ],
      tech: ["Node.js", "Express", "MongoDB", "React"],
      githubUrl: "https://github.com/neerajsingh22",
      liveUrl: "https://wellora-health.vercel.app",
    },
  };

  const activeData = selectedWorld ? projectDetails[selectedWorld] : null;

  return (
    <section
      id="project-worlds"
      className="relative z-10 py-28 sm:py-36 px-6 sm:px-12 lg:px-20 bg-[#05070B] overflow-hidden border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase tracking-widest text-[#287BFF] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#287BFF] animate-pulse" />
              // INTERACTIVE 3D WORLDS
            </div>
            <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-[#F4F7FB] font-sans uppercase">
              PROJECT WORLDS. <br />
              <span className="text-[#287BFF]">LIVING ENVIRONMENTS</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#8995A5] font-mono">
              Click any project world to swoop the 3D camera into its live simulation.
            </p>
          </div>

          {/* Quick World Select Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {(["zomato", "nasa", "harmonix", "wellora"] as ProjectWorldKey[]).map((key) => {
              const isSelected = selectedWorld === key;
              return (
                <button
                  key={key}
                  onClick={() => setSelectedWorld(isSelected ? null : key)}
                  className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider uppercase transition-all border ${
                    isSelected
                      ? "bg-[#287BFF] text-[#050608] border-[#70DFFF] font-bold shadow-[0_0_20px_rgba(40,123,255,0.4)]"
                      : "bg-[#080C14] text-[#C7D0DA] border-white/10 hover:border-white/30"
                  }`}
                >
                  {key.toUpperCase()}
                </button>
              );
            })}

            {selectedWorld && (
              <button
                onClick={() => setSelectedWorld(null)}
                className="px-3 py-2 rounded-full bg-white/5 hover:bg-white/10 text-[10px] font-mono text-[#8995A5] hover:text-white transition-colors"
                title="Back to Multi-World Orbit"
              >
                RESET CAMERA
              </button>
            )}
          </div>
        </div>

        {/* 3D WebGL Multi-World Canvas */}
        <div className="relative w-full h-[450px] sm:h-[550px] rounded-3xl overflow-hidden border border-white/10 bg-[#030508] shadow-2xl">
          {mounted && (
            <Canvas
              camera={{ position: [0, 0, 7.5], fov: 46 }}
              gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
              dpr={Math.min(typeof window !== "undefined" ? window.devicePixelRatio : 1, 2)}
              className="w-full h-full"
            >
              <ambientLight intensity={0.35} />
              <directionalLight position={[0, 6, 4]} intensity={1.5} color="#F4F7FB" />

              {/* 4 Distinct Project Environments in 3D Space */}
              <ZomatoDeliveryWorld isFocused={selectedWorld === "zomato"} />
              <NasaExoplanetWorld isFocused={selectedWorld === "nasa"} />
              <HarmonixAudioWorld isFocused={selectedWorld === "harmonix"} />
              <WelloraMedicalWorld isFocused={selectedWorld === "wellora"} />

              <MultiWorldCameraController
                selectedWorld={selectedWorld}
                mousePos={mousePos}
              />
            </Canvas>
          )}

          {/* Interactive HUD Overlay inside the 3D canvas */}
          <div className="absolute top-4 left-4 z-20 pointer-events-none">
            <div className="px-3 py-1.5 rounded-lg bg-[#05070B]/80 border border-white/10 backdrop-blur-md text-[10px] font-mono text-[#8995A5] space-y-0.5">
              <div className="text-[#70DFFF] font-bold">
                {selectedWorld
                  ? `FOCUS: ${selectedWorld.toUpperCase()} SIMULATION`
                  : "ORBITAL VIEW: 4 SIMULATIONS ACTIVE"}
              </div>
              <div>PARALLAX DAMPING: 0.05 • DPR: OPTIMIZED</div>
            </div>
          </div>

          {/* Floating Telemetry Card for Selected World */}
          {activeData && (
            <div
              className={`absolute bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-30 p-6 rounded-2xl bg-[#080C14]/95 border backdrop-blur-xl ${activeData.accent} ${activeData.glowClass} animate-fadeIn`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-[#287BFF]">
                    {activeData.subtitle}
                  </div>
                  <h3 className="text-xl font-bold text-white font-sans">
                    {activeData.title}
                  </h3>
                </div>

                <button
                  onClick={() => setSelectedWorld(null)}
                  className="p-1 rounded-full text-white/60 hover:text-white transition-colors"
                >
                  <Minimize2 className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-[#C7D0DA] pt-2 font-sans leading-relaxed">
                {activeData.tagline}
              </p>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-2 pt-3">
                {activeData.metrics.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-2 rounded-lg bg-[#05070B]/70 border border-white/5"
                  >
                    <div className="text-xs font-mono font-bold text-[#70DFFF]">
                      {m.value}
                    </div>
                    <div className="text-[9px] font-mono text-[#8995A5]">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-4 mt-3 border-t border-white/10">
                <Link
                  href={`/projects#${activeData.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[#70DFFF] hover:text-white font-semibold"
                >
                  <span>Open Full Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <div className="flex items-center gap-3">
                  <a
                    href={activeData.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8995A5] hover:text-white transition-colors"
                    title="Source Code"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={activeData.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8995A5] hover:text-white transition-colors"
                    title="Live App"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
