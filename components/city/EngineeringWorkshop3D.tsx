"use client";

import React, { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { useCity } from "@/lib/cityContext";
import { soundFx } from "@/lib/sounds";
import { Wrench, Code2, Server, Database, Cloud, Terminal, Cpu } from "lucide-react";

interface EngineeringWorkshop3DProps {
  onOpenWorkshop: (workstationId?: string) => void;
}

export function EngineeringWorkshop3D({ onOpenWorkshop }: EngineeringWorkshop3DProps) {
  const { activeDistrict, goToDistrict, selectBuilding } = useCity();
  const [hoveredStation, setHoveredStation] = useState<string | null>(null);

  // Animated elements
  const circuitPulseRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (typeof document !== "undefined" && document.hidden) return;
    const t = clock.getElapsedTime();

    if (circuitPulseRef.current) {
      circuitPulseRef.current.children.forEach((child, i) => {
        const mesh = child as THREE.Mesh;
        const mat = mesh.material as THREE.MeshBasicMaterial;
        if (mat) {
          mat.opacity = 0.4 + Math.sin(t * 3.0 + i) * 0.3;
        }
      });
    }
  });

  const handleClick = (stationId: string) => {
    soundFx.playClick();
    goToDistrict("workshop");
    selectBuilding(stationId);
    onOpenWorkshop(stationId);
  };

  return (
    <group position={[16, 0, -4]}>
      {/* Central Workshop Platform Disc */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
        <ringGeometry args={[4.4, 4.8, 48]} />
        <meshBasicMaterial
          color="#06b6d4"
          transparent
          opacity={activeDistrict === "workshop" ? 0.9 : 0.4}
        />
      </mesh>

      {/* ======================================================== */}
      {/* 1. PROGRAMMING & CORE ALGORITHMS (Front-Left: [-1.8, 0, 1.2]) */}
      {/* ======================================================== */}
      <group
        position={[-1.8, 0, 1.2]}
        onClick={(e) => {
          e.stopPropagation();
          handleClick("programming");
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          if (typeof document !== "undefined") document.body.style.cursor = "pointer";
          setHoveredStation("programming");
        }}
        onPointerOut={() => {
          if (typeof document !== "undefined") document.body.style.cursor = "default";
          setHoveredStation(null);
        }}
      >
        <mesh position={[0, 1.6, 0]}>
          <boxGeometry args={[1.2, 3.2, 1.2]} />
          <meshStandardMaterial
            color="#041b24"
            metalness={0.8}
            roughness={0.2}
            emissive="#0891b2"
            emissiveIntensity={hoveredStation === "programming" ? 0.9 : 0.25}
          />
        </mesh>
        <mesh position={[0, 3.4, 0]}>
          <octahedronGeometry args={[0.5, 0]} />
          <meshBasicMaterial color="#38bdf8" wireframe />
        </mesh>

        {hoveredStation === "programming" && (
          <Html position={[0, 4.6, 0]} center distanceFactor={14}>
            <div className="pointer-events-none select-none px-4 py-2.5 rounded-2xl bg-[#040e14]/95 border border-cyan-400 text-white shadow-[0_0_25px_rgba(6,182,212,0.5)] backdrop-blur-xl w-60 text-center space-y-1 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-cyan-300 font-bold uppercase tracking-wider">
                <Code2 className="w-3.5 h-3.5 text-cyan-400" />
                <span>Station 01 // Programming</span>
              </div>
              <div className="text-xs font-bold text-white">Python • DSA • 159+ LeetCode</div>
              <div className="pt-1 text-[9px] font-mono text-cyan-300 font-semibold tracking-wider">
                [ ENTER WORKSTATION ]
              </div>
            </div>
          </Html>
        )}
      </group>

      {/* ======================================================== */}
      {/* 2. FULL-STACK FRONTEND (Center-Left: [-1.8, 0, -1.2])     */}
      {/* ======================================================== */}
      <group
        position={[-1.8, 0, -1.2]}
        onClick={(e) => {
          e.stopPropagation();
          handleClick("frontend");
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          if (typeof document !== "undefined") document.body.style.cursor = "pointer";
          setHoveredStation("frontend");
        }}
        onPointerOut={() => {
          if (typeof document !== "undefined") document.body.style.cursor = "default";
          setHoveredStation(null);
        }}
      >
        <mesh position={[0, 2.0, 0]}>
          <boxGeometry args={[1.3, 4.0, 1.3]} />
          <meshStandardMaterial
            color="#041b24"
            metalness={0.8}
            roughness={0.2}
            emissive="#06b6d4"
            emissiveIntensity={hoveredStation === "frontend" ? 0.9 : 0.3}
          />
        </mesh>

        {hoveredStation === "frontend" && (
          <Html position={[0, 5.2, 0]} center distanceFactor={14}>
            <div className="pointer-events-none select-none px-4 py-2.5 rounded-2xl bg-[#040e14]/95 border border-cyan-400 text-white shadow-[0_0_25px_rgba(6,182,212,0.5)] backdrop-blur-xl w-60 text-center space-y-1 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-cyan-300 font-bold uppercase tracking-wider">
                <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                <span>Station 02 // Frontend</span>
              </div>
              <div className="text-xs font-bold text-white">React • Next.js • Three.js • Tailwind</div>
              <div className="pt-1 text-[9px] font-mono text-cyan-300 font-semibold tracking-wider">
                [ ENTER WORKSTATION ]
              </div>
            </div>
          </Html>
        )}
      </group>

      {/* ======================================================== */}
      {/* 3. BACKEND & APIS (Front-Right: [1.8, 0, 1.2])            */}
      {/* ======================================================== */}
      <group
        position={[1.8, 0, 1.2]}
        onClick={(e) => {
          e.stopPropagation();
          handleClick("backend");
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          if (typeof document !== "undefined") document.body.style.cursor = "pointer";
          setHoveredStation("backend");
        }}
        onPointerOut={() => {
          if (typeof document !== "undefined") document.body.style.cursor = "default";
          setHoveredStation(null);
        }}
      >
        <mesh position={[0, 1.8, 0]}>
          <cylinderGeometry args={[0.7, 0.9, 3.6, 6]} />
          <meshStandardMaterial
            color="#08222b"
            metalness={0.8}
            roughness={0.2}
            emissive="#0284c7"
            emissiveIntensity={hoveredStation === "backend" ? 0.9 : 0.3}
          />
        </mesh>

        {hoveredStation === "backend" && (
          <Html position={[0, 4.8, 0]} center distanceFactor={14}>
            <div className="pointer-events-none select-none px-4 py-2.5 rounded-2xl bg-[#040e14]/95 border border-cyan-400 text-white shadow-[0_0_25px_rgba(6,182,212,0.5)] backdrop-blur-xl w-60 text-center space-y-1 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-cyan-300 font-bold uppercase tracking-wider">
                <Server className="w-3.5 h-3.5 text-cyan-400" />
                <span>Station 03 // Backend</span>
              </div>
              <div className="text-xs font-bold text-white">Node.js • Express • REST • JWT</div>
              <div className="pt-1 text-[9px] font-mono text-cyan-300 font-semibold tracking-wider">
                [ ENTER WORKSTATION ]
              </div>
            </div>
          </Html>
        )}
      </group>

      {/* ======================================================== */}
      {/* 4. DATA ENGINEERING & BI (Center-Right: [1.8, 0, -1.2])  */}
      {/* ======================================================== */}
      <group
        position={[1.8, 0, -1.2]}
        onClick={(e) => {
          e.stopPropagation();
          handleClick("data-eng");
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          if (typeof document !== "undefined") document.body.style.cursor = "pointer";
          setHoveredStation("data-eng");
        }}
        onPointerOut={() => {
          if (typeof document !== "undefined") document.body.style.cursor = "default";
          setHoveredStation(null);
        }}
      >
        <mesh position={[0, 2.2, 0]}>
          <cylinderGeometry args={[0.8, 0.8, 4.4, 8]} />
          <meshStandardMaterial
            color="#08222b"
            metalness={0.85}
            roughness={0.2}
            emissive="#06b6d4"
            emissiveIntensity={hoveredStation === "data-eng" ? 0.9 : 0.3}
          />
        </mesh>

        {hoveredStation === "data-eng" && (
          <Html position={[0, 5.6, 0]} center distanceFactor={14}>
            <div className="pointer-events-none select-none px-4 py-2.5 rounded-2xl bg-[#040e14]/95 border border-cyan-400 text-white shadow-[0_0_25px_rgba(6,182,212,0.5)] backdrop-blur-xl w-60 text-center space-y-1 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-cyan-300 font-bold uppercase tracking-wider">
                <Database className="w-3.5 h-3.5 text-cyan-400" />
                <span>Station 04 // Data Engineering</span>
              </div>
              <div className="text-xs font-bold text-white">Tableau • 45K+ ETL • Looker Studio</div>
              <div className="pt-1 text-[9px] font-mono text-cyan-300 font-semibold tracking-wider">
                [ ENTER WORKSTATION ]
              </div>
            </div>
          </Html>
        )}
      </group>

      {/* Connecting Circuit Flow Mesh */}
      <group ref={circuitPulseRef} position={[0, 0.1, 0]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[3.2, 0.05, 0.05]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.6} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.05, 0.05, 2.4]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.6} />
        </mesh>
      </group>
    </group>
  );
}
