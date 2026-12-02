"use client";

import React, { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  Server,
  Network,
  Database,
  Cpu,
  Activity,
  Layers,
  ArrowRight,
  Sliders,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";

interface ArchLayerData {
  id: number;
  level: number;
  name: string;
  tag: string;
  baseY: number; // position in exploded mode
  assembledY: number; // position in assembled mode
  width: number;
  height: number;
  color: string;
  glow: string;
  projectOrigin: string;
  techStack: string[];
  metrics: { label: string; value: string }[];
  description: string;
}

function ExplodedChassisMesh({
  explosionFactor, // 0 (assembled) to 1 (fully exploded)
  selectedLayerId,
  onSelectLayer,
  mousePos,
}: {
  explosionFactor: number;
  selectedLayerId: number | null;
  onSelectLayer: (id: number | null) => void;
  mousePos: { x: number; y: number };
}) {
  const stackGroup = useRef<THREE.Group>(null);
  const dataParticlesRef = useRef<THREE.Points>(null);

  // 5 Floating Architectural Tiers
  const layers: ArchLayerData[] = useMemo(() => {
    return [
      {
        id: 5,
        level: 5,
        name: "Presentation & Edge Tier",
        tag: "Next.js 14 / React 18 / Web Audio API",
        baseY: 1.8,
        assembledY: 0.8,
        width: 1.8,
        height: 0.28,
        color: "#1E3A8A",
        glow: "#70DFFF",
        projectOrigin: "Harmonix & Master Portfolio",
        techStack: ["Next.js App Router", "Server Components", "Tailwind CSS"],
        metrics: [
          { label: "Clock Drift", value: "< 120ms" },
          { label: "Frame Rate", value: "60 FPS" },
        ],
        description:
          "Edge-rendered presentation tier with zero-waterfall server components and Web Audio DSP thread clock decoupling.",
      },
      {
        id: 4,
        level: 4,
        name: "API Gateway & Security",
        tag: "Reverse Proxy / Token Bucket / JWT",
        baseY: 0.9,
        assembledY: 0.4,
        width: 2.1,
        height: 0.28,
        color: "#1E293B",
        glow: "#38BDF8",
        projectOrigin: "Wellora Healthcare Platform",
        techStack: ["Node.js", "Express", "JWT Auth", "Rate Limiter"],
        metrics: [
          { label: "Gateway Overhead", value: "< 8ms" },
          { label: "Rate Limit", value: "100 req/min" },
        ],
        description:
          "Non-blocking reverse proxy enforcing strict CORS boundaries, payload schema validation, and token bucket rate limiting.",
      },
      {
        id: 3,
        level: 3,
        name: "Application & Worker Microservices",
        tag: "Asynchronous Pipelines / Event Bus",
        baseY: 0.0,
        assembledY: 0.0,
        width: 2.4,
        height: 0.32,
        color: "#0F172A",
        glow: "#287BFF",
        projectOrigin: "Zomato Delivery Analytics",
        techStack: ["Express", "Worker Threads", "WebSocket Stream"],
        metrics: [
          { label: "Stream Throughput", value: "45K+ Events" },
          { label: "Worker Decoupling", value: "Zero Jitter" },
        ],
        description:
          "Asynchronous stream processing microservices handling high-throughput delivery telemetry and telemetry ingestion.",
      },
      {
        id: 2,
        level: 2,
        name: "Distributed Cache & State",
        tag: "In-Memory Tables / Vector Session Cache",
        baseY: -0.9,
        assembledY: -0.4,
        width: 2.7,
        height: 0.28,
        color: "#172554",
        glow: "#60A5FA",
        projectOrigin: "AI/ML Lab & RAG Engine",
        techStack: ["In-Memory State", "Cosine Index Cache", "Session Store"],
        metrics: [
          { label: "Cache Hit Rate", value: "98.4%" },
          { label: "Lookup Latency", value: "< 2ms" },
        ],
        description:
          "High-speed ephemeral caching of vector embeddings, session tokens, and frequently accessed geospatial clusters.",
      },
      {
        id: 1,
        level: 1,
        name: "Persistence & Database Engine",
        tag: "Compound B-Tree Indices / MongoDB & Postgres",
        baseY: -1.8,
        assembledY: -0.8,
        width: 3.0,
        height: 0.35,
        color: "#0B132B",
        glow: "#2563EB",
        projectOrigin: "Wellora & NASA Exoplanet DB",
        techStack: ["MongoDB", "PostgreSQL", "Compound Indices"],
        metrics: [
          { label: "Indexed Query Time", value: "14ms Avg" },
          { label: "Storage Integrity", value: "ACID Conformance" },
        ],
        description:
          "Compound indexed data storage layer with optimized execution plans, query projection, and connection pooling.",
      },
    ];
  }, []);

  // Vertical data conduit particles traveling between layers
  const [dataPositions, dataDirections] = useMemo(() => {
    const count = 40;
    const pos = new Float32Array(count * 3);
    const dirs = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const cornerIdx = i % 4;
      const signX = cornerIdx === 0 || cornerIdx === 1 ? 1 : -1;
      const signZ = cornerIdx === 0 || cornerIdx === 2 ? 1 : -1;
      pos[i * 3] = signX * 1.35;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 3.5;
      pos[i * 3 + 2] = signZ * 1.35;
      dirs[i] = Math.random() > 0.5 ? 1 : -1;
    }
    return [pos, dirs];
  }, []);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    if (stackGroup.current) {
      // Perspective tilt & mouse parallax
      stackGroup.current.rotation.y = THREE.MathUtils.lerp(
        stackGroup.current.rotation.y,
        Math.PI * 0.25 + mousePos.x * 0.4 + Math.sin(time * 0.15) * 0.05,
        0.04
      );
      stackGroup.current.rotation.x = THREE.MathUtils.lerp(
        stackGroup.current.rotation.x,
        Math.PI * 0.12 - mousePos.y * 0.25,
        0.04
      );
    }

    // Move data conduit particles vertically
    if (dataParticlesRef.current) {
      const positions = dataParticlesRef.current.geometry.attributes.position.array as Float32Array;
      const count = positions.length / 3;

      for (let i = 0; i < count; i++) {
        positions[i * 3 + 1] += dataDirections[i] * delta * 1.4;
        if (positions[i * 3 + 1] > 2.2) {
          positions[i * 3 + 1] = -2.2;
        } else if (positions[i * 3 + 1] < -2.2) {
          positions[i * 3 + 1] = 2.2;
        }
      }
      dataParticlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group ref={stackGroup} position={[0, -0.1, 0]}>
      {/* 00. Base Circuit Grid Board */}
      <mesh position={[0, -2.4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5, 5]} />
        <meshStandardMaterial color="#06090F" metalness={0.95} roughness={0.2} />
      </mesh>
      {/* Circuit lines on base */}
      <mesh position={[0, -2.39, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.6, 2.1, 32]} />
        <meshBasicMaterial color="#287BFF" transparent opacity={0.4} />
      </mesh>

      {/* 01. Vertical Power Rails & Data Conduits (Corner Bus Rods) */}
      {[-1, 1].map((x) =>
        [-1, 1].map((z) => (
          <group key={`${x}-${z}`}>
            <mesh position={[x * 1.35, 0, z * 1.35]}>
              <cylinderGeometry args={[0.04, 0.04, 4.2, 12]} />
              <meshStandardMaterial color="#8995A5" metalness={0.96} roughness={0.1} />
            </mesh>
            <mesh position={[x * 1.35, 0, z * 1.35]}>
              <cylinderGeometry args={[0.018, 0.018, 4.2, 8]} />
              <meshBasicMaterial color="#70DFFF" />
            </mesh>
          </group>
        ))
      )}

      {/* 02. Traveling Data Conduits Particles */}
      <points ref={dataParticlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[dataPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.07}
          color="#70DFFF"
          transparent
          opacity={0.85}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* 03. The 5 Floating Architectural Tiers */}
      {layers.map((layer, idx) => {
        // Interpolate Y position between assembledY and baseY based on explosionFactor
        const currentY = THREE.MathUtils.lerp(
          layer.assembledY,
          layer.baseY,
          explosionFactor
        );
        const isSelected = selectedLayerId === layer.id;

        return (
          <group
            key={layer.id}
            position={[0, currentY, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectLayer(isSelected ? null : layer.id);
            }}
          >
            {/* Metallic Chassis Plate */}
            <mesh>
              <boxGeometry args={[layer.width, layer.height, layer.width]} />
              <meshStandardMaterial
                color={isSelected ? "#111827" : layer.color}
                metalness={0.92}
                roughness={0.18}
              />
            </mesh>

            {/* Glowing Bus Edge Rail */}
            <mesh position={[0, 0, layer.width / 2 + 0.01]}>
              <boxGeometry args={[layer.width * 0.88, 0.04, 0.02]} />
              <meshBasicMaterial color={isSelected ? "#70DFFF" : "#287BFF"} />
            </mesh>

            {/* Corner LED Indicator */}
            <mesh position={[layer.width / 2 - 0.15, 0, layer.width / 2 + 0.02]}>
              <sphereGeometry args={[0.035, 8, 8]} />
              <meshBasicMaterial color={isSelected ? "#70DFFF" : "#287BFF"} />
            </mesh>

            {/* Wireframe Outline Highlight on Selection */}
            {isSelected && (
              <mesh scale={[1.02, 1.05, 1.02]}>
                <boxGeometry args={[layer.width, layer.height, layer.width]} />
                <meshBasicMaterial color="#70DFFF" wireframe />
              </mesh>
            )}
          </group>
        );
      })}

      {/* Ambient Lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 6, 5]} intensity={2.0} color="#F4F7FB" />
      <pointLight position={[0, 0, 2]} color="#287BFF" intensity={10} distance={8} />
      <pointLight position={[0, 0, -2]} color="#70DFFF" intensity={8} distance={8} />
    </group>
  );
}

export function ExplodedArchitecture3D() {
  const [explosionFactor, setExplosionFactor] = useState(1.0); // 1 = exploded, 0 = assembled
  const [selectedLayerId, setSelectedLayerId] = useState<number | null>(5);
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

  const layerInfoMap: Record<
    number,
    {
      name: string;
      tag: string;
      projectOrigin: string;
      techStack: string[];
      metrics: { label: string; value: string }[];
      description: string;
    }
  > = {
    5: {
      name: "Presentation & Edge Tier",
      tag: "Next.js 14 / React 18 / Web Audio API",
      projectOrigin: "Harmonix Audio Engine & Master Portfolio",
      techStack: ["Next.js App Router", "Server Components", "Tailwind CSS"],
      metrics: [
        { label: "Clock Drift", value: "< 120ms" },
        { label: "Render Rate", value: "60 FPS" },
      ],
      description:
        "Edge-rendered presentation tier with zero-waterfall server components and Web Audio DSP thread clock decoupling to prevent frame stutter.",
    },
    4: {
      name: "API Gateway & Security",
      tag: "Reverse Proxy / Token Bucket / JWT",
      projectOrigin: "Wellora Healthcare Platform",
      techStack: ["Node.js", "Express", "JWT Auth", "Rate Limiter"],
      metrics: [
        { label: "Gateway Overhead", value: "< 8ms" },
        { label: "Rate Limit", value: "100 req/min" },
      ],
      description:
        "Non-blocking reverse proxy enforcing strict CORS boundaries, payload schema validation, and token bucket rate limiting.",
    },
    3: {
      name: "Application & Worker Microservices",
      tag: "Asynchronous Pipelines / Event Bus",
      projectOrigin: "Zomato Delivery Analytics",
      techStack: ["Express", "Worker Threads", "WebSocket Stream"],
      metrics: [
        { label: "Stream Throughput", value: "45K+ Events" },
        { label: "Worker Decoupling", value: "Zero Jitter" },
      ],
      description:
        "Asynchronous stream processing microservices handling high-throughput delivery telemetry and telemetry ingestion.",
    },
    2: {
      name: "Distributed Cache & State",
      tag: "In-Memory Tables / Vector Session Cache",
      projectOrigin: "AI/ML Lab & RAG Engine",
      techStack: ["In-Memory State", "Cosine Index Cache", "Session Store"],
      metrics: [
        { label: "Cache Hit Rate", value: "98.4%" },
        { label: "Lookup Latency", value: "< 2ms" },
      ],
      description:
        "High-speed ephemeral caching of vector embeddings, session tokens, and frequently accessed geospatial clusters.",
    },
    1: {
      name: "Persistence & Database Engine",
      tag: "Compound B-Tree Indices / MongoDB & Postgres",
      projectOrigin: "Wellora & NASA Exoplanet DB",
      techStack: ["MongoDB", "PostgreSQL", "Compound Indices"],
      metrics: [
        { label: "Indexed Query Time", value: "14ms Avg" },
        { label: "Storage Integrity", value: "ACID Conformance" },
      ],
      description:
        "Compound indexed data storage layer with optimized execution plans, query projection, and connection pooling.",
    },
  };

  const activeLayer = selectedLayerId ? layerInfoMap[selectedLayerId] : null;

  return (
    <section
      id="systems-architecture"
      className="relative z-10 py-28 sm:py-36 px-6 sm:px-12 lg:px-20 bg-[#05070B] overflow-hidden border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase tracking-widest text-[#287BFF] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#287BFF] animate-pulse" />
              // SYSTEMS ARCHITECTURE
            </div>
            <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-[#F4F7FB] font-sans uppercase">
              EXPLODED SYSTEMS. <br />
              <span className="text-[#287BFF]">ASSEMBLING ARCHITECTURE</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#8995A5] font-mono">
              Toggle between exploded exploded-view and assembled server chassis. Hover or click any tier in 3D.
            </p>
          </div>

          {/* Assembly Mode Controller */}
          <div className="flex items-center gap-4 bg-[#080C14] p-2 rounded-full border border-white/10">
            <button
              onClick={() => setExplosionFactor(1.0)}
              className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider uppercase transition-all ${
                explosionFactor > 0.5
                  ? "bg-[#287BFF] text-[#050608] font-bold shadow-[0_0_15px_rgba(40,123,255,0.4)]"
                  : "text-[#8995A5] hover:text-white"
              }`}
            >
              EXPLODED VIEW
            </button>
            <button
              onClick={() => setExplosionFactor(0.0)}
              className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider uppercase transition-all ${
                explosionFactor <= 0.5
                  ? "bg-[#287BFF] text-[#050608] font-bold shadow-[0_0_15px_rgba(40,123,255,0.4)]"
                  : "text-[#8995A5] hover:text-white"
              }`}
            >
              ASSEMBLED SYSTEM
            </button>
          </div>
        </div>

        {/* 3D WebGL Canvas */}
        <div className="relative w-full h-[480px] sm:h-[580px] rounded-3xl overflow-hidden border border-white/10 bg-[#030508] shadow-2xl">
          {mounted && (
            <Canvas
              camera={{ position: [3.8, 2.2, 5.2], fov: 42 }}
              gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
              dpr={Math.min(typeof window !== "undefined" ? window.devicePixelRatio : 1, 2)}
              className="w-full h-full"
            >
              <ExplodedChassisMesh
                explosionFactor={explosionFactor}
                selectedLayerId={selectedLayerId}
                onSelectLayer={setSelectedLayerId}
                mousePos={mousePos}
              />
            </Canvas>
          )}

          {/* Interactive Tier Quick-Selector Pills (Top Left) */}
          <div className="absolute top-4 left-4 z-20 flex flex-col gap-2 max-w-xs">
            {[5, 4, 3, 2, 1].map((lvl) => {
              const info = layerInfoMap[lvl];
              const isSelected = selectedLayerId === lvl;
              return (
                <button
                  key={lvl}
                  onClick={() => setSelectedLayerId(isSelected ? null : lvl)}
                  className={`px-3 py-1.5 rounded-lg text-left text-xs font-mono transition-all border backdrop-blur-md ${
                    isSelected
                      ? "bg-[#111722] border-[#287BFF] text-[#70DFFF] shadow-[0_0_15px_rgba(40,123,255,0.3)] translate-x-1"
                      : "bg-[#080C14]/80 border-white/10 text-[#8995A5] hover:text-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-bold">0{lvl} // {info.name}</span>
                    <span className="text-[10px] text-[#70DFFF]">{info.metrics[0]?.value}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Exploded Telemetry Overlay Card (Bottom Right) */}
          {activeLayer && (
            <div className="absolute bottom-4 right-4 z-30 p-5 rounded-2xl bg-[#080C14]/95 border border-[#287BFF]/50 backdrop-blur-xl max-w-sm space-y-2 animate-fadeIn shadow-[0_0_25px_rgba(40,123,255,0.35)]">
              <div className="flex items-center justify-between text-[10px] font-mono text-[#287BFF]">
                <span className="uppercase font-bold">SOURCE // {activeLayer.projectOrigin}</span>
                <span className="text-[#70DFFF]">INSPECTED</span>
              </div>

              <h3 className="text-base font-bold text-white font-sans">
                {activeLayer.name}
              </h3>

              <div className="text-[11px] font-mono text-[#8995A5]">
                {activeLayer.tag}
              </div>

              <p className="text-xs text-[#C7D0DA] font-sans leading-relaxed pt-1">
                {activeLayer.description}
              </p>

              {/* Real Metrics */}
              <div className="grid grid-cols-2 gap-2 pt-2">
                {activeLayer.metrics.map((m, idx) => (
                  <div key={idx} className="p-2 rounded bg-black/40 border border-white/5">
                    <div className="text-xs font-mono font-bold text-[#70DFFF]">
                      {m.value}
                    </div>
                    <div className="text-[9px] font-mono text-[#8995A5]">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/software-eng"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[#70DFFF] hover:text-white transition-colors"
                >
                  <span>Explore Systems Blueprint</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
