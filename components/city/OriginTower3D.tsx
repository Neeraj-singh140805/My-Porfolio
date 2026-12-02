"use client";

import React, { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { useCity } from "@/lib/cityContext";
import { soundFx } from "@/lib/sounds";
import { Building2, GraduationCap, Award, Compass, ArrowRight } from "lucide-react";

interface OriginTower3DProps {
  onOpenOriginTower: () => void;
}

export function OriginTower3D({ onOpenOriginTower }: OriginTower3DProps) {
  const { activeDistrict, goToDistrict, selectBuilding } = useCity();
  const [hovered, setHovered] = useState(false);

  // Animated elements
  const beaconRingsRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (typeof document !== "undefined" && document.hidden) return;
    const t = clock.getElapsedTime();

    if (beaconRingsRef.current) {
      beaconRingsRef.current.rotation.y = t * 0.4;
      beaconRingsRef.current.children.forEach((child, i) => {
        const mesh = child as THREE.Mesh;
        mesh.rotation.x = Math.sin(t * 0.5 + i) * 0.2;
      });
    }
  });

  const handleClick = () => {
    soundFx.playClick();
    goToDistrict("origin");
    selectBuilding("origin-tower");
    onOpenOriginTower();
  };

  return (
    <group
      position={[-11, 0, 13]}
      onClick={(e) => {
        e.stopPropagation();
        handleClick();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        if (typeof document !== "undefined") document.body.style.cursor = "pointer";
        setHovered(true);
      }}
      onPointerOut={() => {
        if (typeof document !== "undefined") document.body.style.cursor = "default";
        setHovered(false);
      }}
    >
      {/* Ground Foundation Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
        <ringGeometry args={[3.0, 3.4, 32]} />
        <meshBasicMaterial
          color="#3b82f6"
          transparent
          opacity={activeDistrict === "origin" ? 0.9 : 0.4}
        />
      </mesh>

      {/* Tapered Monolithic Tower Body (5 Tiers) */}
      {/* Tier 1: Ground Floor / Identity */}
      <mesh position={[0, 1.2, 0]}>
        <boxGeometry args={[2.4, 2.4, 2.4]} />
        <meshStandardMaterial
          color="#061329"
          metalness={0.9}
          roughness={0.15}
          emissive="#1d4ed8"
          emissiveIntensity={hovered ? 0.7 : 0.2}
        />
      </mesh>
      <mesh position={[0, 2.45, 0]}>
        <boxGeometry args={[2.48, 0.1, 2.48]} />
        <meshBasicMaterial color="#60a5fa" />
      </mesh>

      {/* Tier 2: Education (Newton School of Technology) */}
      <mesh position={[0, 3.4, 0]}>
        <boxGeometry args={[2.0, 1.8, 2.0]} />
        <meshStandardMaterial
          color="#081836"
          metalness={0.9}
          roughness={0.15}
          emissive="#2563eb"
          emissiveIntensity={hovered ? 0.8 : 0.25}
        />
      </mesh>
      <mesh position={[0, 4.35, 0]}>
        <boxGeometry args={[2.08, 0.1, 2.08]} />
        <meshBasicMaterial color="#38bdf8" />
      </mesh>

      {/* Tier 3: Algorithmic Foundations (159+ LeetCode) */}
      <mesh position={[0, 5.2, 0]}>
        <boxGeometry args={[1.6, 1.6, 1.6]} />
        <meshStandardMaterial
          color="#0a1f44"
          metalness={0.9}
          roughness={0.15}
          emissive="#3b82f6"
          emissiveIntensity={hovered ? 0.9 : 0.3}
        />
      </mesh>
      <mesh position={[0, 6.05, 0]}>
        <boxGeometry args={[1.68, 0.1, 1.68]} />
        <meshBasicMaterial color="#60a5fa" />
      </mesh>

      {/* Tier 4: Verified Proof & Certificates */}
      <mesh position={[0, 6.8, 0]}>
        <boxGeometry args={[1.2, 1.4, 1.2]} />
        <meshStandardMaterial
          color="#0c2554"
          metalness={0.9}
          roughness={0.15}
          emissive="#60a5fa"
          emissiveIntensity={hovered ? 0.9 : 0.35}
        />
      </mesh>
      <mesh position={[0, 7.55, 0]}>
        <boxGeometry args={[1.28, 0.1, 1.28]} />
        <meshBasicMaterial color="#93c5fd" />
      </mesh>

      {/* Tier 5: Current Focus & Research Spire */}
      <mesh position={[0, 8.4, 0]}>
        <cylinderGeometry args={[0.2, 0.5, 1.6, 8]} />
        <meshStandardMaterial
          color="#1e3a8a"
          metalness={0.8}
          roughness={0.2}
          emissive="#93c5fd"
          emissiveIntensity={hovered ? 1.0 : 0.5}
        />
      </mesh>

      {/* Holographic Spire Rings */}
      <group ref={beaconRingsRef} position={[0, 9.4, 0]}>
        <mesh>
          <torusGeometry args={[0.7, 0.03, 8, 24]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>
        <mesh rotation={[Math.PI / 4, 0, 0]}>
          <torusGeometry args={[0.9, 0.02, 8, 24]} />
          <meshBasicMaterial color="#60a5fa" transparent opacity={0.6} />
        </mesh>
      </group>

      {/* Floating Building HUD Label */}
      {hovered && (
        <Html position={[0, 10.6, 0]} center distanceFactor={14}>
          <div className="pointer-events-none select-none px-4 py-2.5 rounded-2xl bg-[#060e1d]/95 border border-blue-400 text-white shadow-[0_0_25px_rgba(59,130,246,0.5)] backdrop-blur-xl w-64 text-center space-y-1 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-blue-300 font-bold uppercase tracking-wider">
              <Building2 className="w-3.5 h-3.5 text-blue-400" />
              <span>District 04 // Origin Tower</span>
            </div>
            <div className="text-xs font-bold text-white">Engineering Journey & Identity</div>
            <div className="text-[10px] text-white/70">5 Floors: Bio • Newton School • 159+ DSA • Proof</div>
            <div className="pt-1 text-[9px] font-mono text-blue-300 font-semibold tracking-wider">
              [ CLICK TO ASCEND TOWER ]
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}
