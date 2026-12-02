"use client";

import React, { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { useCity } from "@/lib/cityContext";
import { soundFx } from "@/lib/sounds";
import { PROJECTS_DATA, Project } from "@/data/portfolioData";
import { ArrowRight, BarChart2, Radio, HeartPulse, Disc3 } from "lucide-react";

interface ProjectDistrict3DProps {
  onSelectProject: (project: Project) => void;
}

export function ProjectDistrict3D({ onSelectProject }: ProjectDistrict3DProps) {
  const { activeDistrict, goToDistrict, selectBuilding, selectedBuilding } = useCity();

  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Animated refs
  const exoplanetRingsRef = useRef<THREE.Group>(null);
  const audioBeatsRef = useRef<THREE.Group>(null);
  const healthRingsRef = useRef<THREE.Mesh>(null);
  const dataTowerBeaconsRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (typeof document !== "undefined" && document.hidden) return;
    const t = clock.getElapsedTime();

    // 1. NASA Exoplanet scan rings rotation
    if (exoplanetRingsRef.current) {
      exoplanetRingsRef.current.rotation.y = t * 0.8;
      exoplanetRingsRef.current.rotation.z = Math.sin(t * 0.5) * 0.2;
    }

    // 2. Harmonix audio equalizer wave pulsation
    if (audioBeatsRef.current) {
      audioBeatsRef.current.children.forEach((child, i) => {
        const mesh = child as THREE.Mesh;
        const scaleY = 1.0 + Math.sin(t * 4.0 + i * 1.2) * 0.35;
        mesh.scale.set(1, scaleY, 1);
      });
    }

    // 3. Wellora bio-pulse
    if (healthRingsRef.current) {
      const s = 1.0 + Math.sin(t * 3.5) * 0.12;
      healthRingsRef.current.scale.set(s, s, s);
    }

    // 4. Zomato data stream pulse
    if (dataTowerBeaconsRef.current) {
      dataTowerBeaconsRef.current.rotation.y = t * 0.4;
    }
  });

  const getProject = (id: string) => {
    return PROJECTS_DATA.find((p) => p.id === id);
  };

  const handleClick = (id: string) => {
    soundFx.playClick();
    selectBuilding(id);
    goToDistrict("projects");
    const proj = getProject(id);
    if (proj) {
      onSelectProject(proj);
    }
  };

  return (
    <group position={[0, 0, 0]}>
      {/* ======================================================== */}
      {/* 1. ZOMATO DELIVERY DATA TOWER (Pos: [-2.8, 0, -1.8])     */}
      {/* ======================================================== */}
      <group
        position={[-2.8, 0, -1.8]}
        onClick={(e) => {
          e.stopPropagation();
          handleClick("zomato-analytics");
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          if (typeof document !== "undefined") document.body.style.cursor = "pointer";
          setHoveredId("zomato-analytics");
        }}
        onPointerOut={() => {
          if (typeof document !== "undefined") document.body.style.cursor = "default";
          setHoveredId(null);
        }}
      >
        {/* Tiered Computational Tower Base */}
        <mesh position={[0, 2.5, 0]}>
          <boxGeometry args={[1.8, 5.0, 1.8]} />
          <meshStandardMaterial
            color="#071524"
            roughness={0.15}
            metalness={0.85}
            emissive="#0284c7"
            emissiveIntensity={hoveredId === "zomato-analytics" ? 0.75 : 0.25}
          />
        </mesh>

        {/* Data Floor Strips */}
        <mesh position={[0, 1.4, 0]}>
          <boxGeometry args={[1.88, 0.12, 1.88]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>
        <mesh position={[0, 2.8, 0]}>
          <boxGeometry args={[1.88, 0.12, 1.88]} />
          <meshBasicMaterial color="#f97316" />
        </mesh>
        <mesh position={[0, 4.2, 0]}>
          <boxGeometry args={[1.88, 0.12, 1.88]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>

        {/* Telemetry Antenna & Emitter */}
        <mesh position={[0, 5.4, 0]}>
          <cylinderGeometry args={[0.08, 0.25, 1.2, 8]} />
          <meshBasicMaterial color="#f97316" />
        </mesh>

        {/* Holographic Radar Rings */}
        <group ref={dataTowerBeaconsRef} position={[0, 5.8, 0]}>
          <mesh rotation={[Math.PI / 4, 0, 0]}>
            <torusGeometry args={[0.7, 0.03, 8, 24]} />
            <meshBasicMaterial color="#38bdf8" transparent opacity={0.6} />
          </mesh>
        </group>

        {/* Floating Building HUD Label */}
        {hoveredId === "zomato-analytics" && (
          <Html position={[0, 6.8, 0]} center distanceFactor={14}>
            <div className="pointer-events-none select-none px-4 py-2.5 rounded-2xl bg-[#060a14]/95 border border-cyan-400 text-white shadow-[0_0_25px_rgba(56,189,248,0.5)] backdrop-blur-xl w-64 text-center space-y-1 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider">
                <BarChart2 className="w-3.5 h-3.5 text-orange-400" />
                <span>Data Science Tower</span>
              </div>
              <div className="text-xs font-bold text-white">Zomato Delivery Analytics</div>
              <div className="text-[10px] text-white/70">45K+ Records • Tableau • ~26m to ~47m SLA</div>
              <div className="pt-1 text-[9px] font-mono text-amber-300 font-semibold tracking-wider">
                [ CLICK TO LAUNCH CASE STUDY ]
              </div>
            </div>
          </Html>
        )}
      </group>

      {/* ======================================================== */}
      {/* 2. NASA EXOPLANET OBSERVATION SPIRE (Pos: [2.8, 0, -1.8]) */}
      {/* ======================================================== */}
      <group
        position={[2.8, 0, -1.8]}
        onClick={(e) => {
          e.stopPropagation();
          handleClick("exoplanet-discovery");
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          if (typeof document !== "undefined") document.body.style.cursor = "pointer";
          setHoveredId("exoplanet-discovery");
        }}
        onPointerOut={() => {
          if (typeof document !== "undefined") document.body.style.cursor = "default";
          setHoveredId(null);
        }}
      >
        {/* Tapered Astronomical Observatory Spire */}
        <mesh position={[0, 3.2, 0]}>
          <cylinderGeometry args={[0.5, 1.1, 6.4, 8]} />
          <meshStandardMaterial
            color="#081e33"
            roughness={0.15}
            metalness={0.9}
            emissive="#06b6d4"
            emissiveIntensity={hoveredId === "exoplanet-discovery" ? 0.8 : 0.3}
          />
        </mesh>

        {/* Observatory Cupola Sphere */}
        <mesh position={[0, 6.6, 0]}>
          <sphereGeometry args={[0.7, 16, 16]} />
          <meshStandardMaterial
            color="#0369a1"
            metalness={0.8}
            roughness={0.2}
            emissive="#22d3ee"
            emissiveIntensity={0.6}
          />
        </mesh>

        {/* Orbiting Planetary Scan Rings */}
        <group ref={exoplanetRingsRef} position={[0, 5.0, 0]}>
          <mesh rotation={[Math.PI / 3, 0, 0]}>
            <torusGeometry args={[1.5, 0.04, 12, 36]} />
            <meshBasicMaterial color="#22d3ee" />
          </mesh>
          <mesh rotation={[-Math.PI / 4, 0, 0]}>
            <torusGeometry args={[1.9, 0.03, 12, 36]} />
            <meshBasicMaterial color="#38bdf8" transparent opacity={0.6} />
          </mesh>
        </group>

        {/* Floating Building HUD Label */}
        {hoveredId === "exoplanet-discovery" && (
          <Html position={[0, 7.8, 0]} center distanceFactor={14}>
            <div className="pointer-events-none select-none px-4 py-2.5 rounded-2xl bg-[#060a14]/95 border border-cyan-400 text-white shadow-[0_0_25px_rgba(6,182,212,0.5)] backdrop-blur-xl w-64 text-center space-y-1 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider">
                <Radio className="w-3.5 h-3.5 text-cyan-300" />
                <span>Observatory Spire</span>
              </div>
              <div className="text-xs font-bold text-white">NASA Exoplanet Discovery</div>
              <div className="text-[10px] text-white/70">5,000+ Records • Observational Bias • 7 Regimes</div>
              <div className="pt-1 text-[9px] font-mono text-cyan-300 font-semibold tracking-wider">
                [ CLICK TO LAUNCH CASE STUDY ]
              </div>
            </div>
          </Html>
        )}
      </group>

      {/* ======================================================== */}
      {/* 3. HARMONIX AUDIO WAVE COMPLEX (Pos: [2.8, 0, 2.2])      */}
      {/* ======================================================== */}
      <group
        position={[2.8, 0, 2.2]}
        onClick={(e) => {
          e.stopPropagation();
          handleClick("harmonix-music");
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          if (typeof document !== "undefined") document.body.style.cursor = "pointer";
          setHoveredId("harmonix-music");
        }}
        onPointerOut={() => {
          if (typeof document !== "undefined") document.body.style.cursor = "default";
          setHoveredId(null);
        }}
      >
        {/* Equalizer Rib Array */}
        <group ref={audioBeatsRef} position={[0, 0, 0]}>
          <mesh position={[-0.8, 1.4, 0]}>
            <boxGeometry args={[0.5, 2.8, 1.0]} />
            <meshStandardMaterial
              color="#130926"
              metalness={0.8}
              roughness={0.2}
              emissive="#7c3aed"
              emissiveIntensity={hoveredId === "harmonix-music" ? 0.8 : 0.3}
            />
          </mesh>
          <mesh position={[-0.25, 2.0, 0]}>
            <boxGeometry args={[0.5, 4.0, 1.0]} />
            <meshStandardMaterial
              color="#170b2e"
              metalness={0.8}
              roughness={0.2}
              emissive="#a855f7"
              emissiveIntensity={hoveredId === "harmonix-music" ? 0.9 : 0.4}
            />
          </mesh>
          <mesh position={[0.3, 2.6, 0]}>
            <boxGeometry args={[0.5, 5.2, 1.0]} />
            <meshStandardMaterial
              color="#170b2e"
              metalness={0.8}
              roughness={0.2}
              emissive="#c084fc"
              emissiveIntensity={hoveredId === "harmonix-music" ? 1.0 : 0.4}
            />
          </mesh>
          <mesh position={[0.85, 1.8, 0]}>
            <boxGeometry args={[0.5, 3.6, 1.0]} />
            <meshStandardMaterial
              color="#130926"
              metalness={0.8}
              roughness={0.2}
              emissive="#8b5cf6"
              emissiveIntensity={hoveredId === "harmonix-music" ? 0.8 : 0.3}
            />
          </mesh>
        </group>

        {/* Floating Building HUD Label */}
        {hoveredId === "harmonix-music" && (
          <Html position={[0, 6.4, 0]} center distanceFactor={14}>
            <div className="pointer-events-none select-none px-4 py-2.5 rounded-2xl bg-[#060a14]/95 border border-purple-400 text-white shadow-[0_0_25px_rgba(168,85,247,0.5)] backdrop-blur-xl w-64 text-center space-y-1 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-purple-300 font-bold uppercase tracking-wider">
                <Disc3 className="w-3.5 h-3.5 text-purple-400" />
                <span>Audio Architecture</span>
              </div>
              <div className="text-xs font-bold text-white">Harmonix Audio Platform</div>
              <div className="text-[10px] text-white/70">React • Web Audio API • Firebase • &lt;120ms Latency</div>
              <div className="pt-1 text-[9px] font-mono text-purple-300 font-semibold tracking-wider">
                [ CLICK TO LAUNCH CASE STUDY ]
              </div>
            </div>
          </Html>
        )}
      </group>

      {/* ======================================================== */}
      {/* 4. WELLORA HEALTH SOFTWARE NODE (Pos: [-2.8, 0, 2.2])   */}
      {/* ======================================================== */}
      <group
        position={[-2.8, 0, 2.2]}
        onClick={(e) => {
          e.stopPropagation();
          handleClick("wellora-fitness");
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          if (typeof document !== "undefined") document.body.style.cursor = "pointer";
          setHoveredId("wellora-fitness");
        }}
        onPointerOut={() => {
          if (typeof document !== "undefined") document.body.style.cursor = "default";
          setHoveredId(null);
        }}
      >
        {/* Hexagonal Health Structure Base */}
        <mesh position={[0, 2.0, 0]}>
          <cylinderGeometry args={[1.2, 1.4, 4.0, 6]} />
          <meshStandardMaterial
            color="#05241b"
            metalness={0.8}
            roughness={0.2}
            emissive="#10b981"
            emissiveIntensity={hoveredId === "wellora-fitness" ? 0.8 : 0.3}
          />
        </mesh>

        {/* Cross Beacon Indicator */}
        <mesh ref={healthRingsRef} position={[0, 4.4, 0]}>
          <boxGeometry args={[1.6, 0.25, 0.4]} />
          <meshBasicMaterial color="#34d399" />
        </mesh>
        <mesh position={[0, 4.4, 0]}>
          <boxGeometry args={[0.4, 0.25, 1.6]} />
          <meshBasicMaterial color="#34d399" />
        </mesh>

        {/* Floating Building HUD Label */}
        {hoveredId === "wellora-fitness" && (
          <Html position={[0, 5.8, 0]} center distanceFactor={14}>
            <div className="pointer-events-none select-none px-4 py-2.5 rounded-2xl bg-[#060a14]/95 border border-emerald-400 text-white shadow-[0_0_25px_rgba(52,211,153,0.5)] backdrop-blur-xl w-64 text-center space-y-1 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-wider">
                <HeartPulse className="w-3.5 h-3.5 text-emerald-400" />
                <span>Full-Stack Health Node</span>
              </div>
              <div className="text-xs font-bold text-white">Wellora Fitness & Habit Engine</div>
              <div className="text-[10px] text-white/70">MERN • Express REST API • JWT • &lt;95ms Response</div>
              <div className="pt-1 text-[9px] font-mono text-emerald-300 font-semibold tracking-wider">
                [ CLICK TO LAUNCH CASE STUDY ]
              </div>
            </div>
          </Html>
        )}
      </group>
    </group>
  );
}
