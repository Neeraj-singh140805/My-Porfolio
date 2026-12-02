"use client";

import React, { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { useCity } from "@/lib/cityContext";
import { soundFx } from "@/lib/sounds";
import { Radio, Send, Sparkles, Clock, Globe } from "lucide-react";

interface ConnectionHub3DProps {
  onOpenConnectionHub: () => void;
}

export function ConnectionHub3D({ onOpenConnectionHub }: ConnectionHub3DProps) {
  const { activeDistrict, goToDistrict, selectBuilding } = useCity();
  const [hovered, setHovered] = useState(false);

  // Animated refs
  const dishRef = useRef<THREE.Group>(null);
  const pulseRingRef = useRef<THREE.Mesh>(null);
  const verticalBeamRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (typeof document !== "undefined" && document.hidden) return;
    const t = clock.getElapsedTime();

    // Rotating parabolic comms dish
    if (dishRef.current) {
      dishRef.current.rotation.y = t * 0.5;
      dishRef.current.rotation.x = Math.sin(t * 0.3) * 0.15;
    }

    // Pulsing transmission ring
    if (pulseRingRef.current) {
      const scale = 1.0 + Math.sin(t * 2.5) * 0.18;
      pulseRingRef.current.scale.set(scale, scale, 1);
      (pulseRingRef.current.material as THREE.MeshBasicMaterial).opacity =
        0.4 + Math.sin(t * 2.5) * 0.3;
    }

    // Vertical ion beam pulse
    if (verticalBeamRef.current) {
      const beamScale = 1.0 + Math.sin(t * 4.0) * 0.08;
      verticalBeamRef.current.scale.set(beamScale, 1.0, beamScale);
    }
  });

  const handleClick = () => {
    soundFx.playClick();
    goToDistrict("connection");
    selectBuilding("connection-hub");
    onOpenConnectionHub();
  };

  return (
    <group
      position={[11, 0, 13]}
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
      {/* Ground Foundation Ring & Frequency Grid */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
        <ringGeometry args={[3.2, 3.6, 32]} />
        <meshBasicMaterial
          color="#f59e0b"
          transparent
          opacity={activeDistrict === "connection" ? 0.9 : 0.4}
        />
      </mesh>

      {/* Hexagonal Base Station */}
      <mesh position={[0, 1.0, 0]}>
        <cylinderGeometry args={[2.2, 2.8, 2.0, 6]} />
        <meshStandardMaterial
          color="#1c1206"
          metalness={0.9}
          roughness={0.15}
          emissive="#d97706"
          emissiveIntensity={hovered ? 0.8 : 0.25}
        />
      </mesh>

      {/* Primary Comm Pylon (Lattice Pillar) */}
      <mesh position={[0, 4.0, 0]}>
        <cylinderGeometry args={[1.0, 1.8, 4.0, 6]} />
        <meshStandardMaterial
          color="#291804"
          metalness={0.95}
          roughness={0.1}
          emissive="#b45309"
          emissiveIntensity={hovered ? 0.9 : 0.3}
        />
      </mesh>

      {/* Illuminated Gold Band Accents */}
      <mesh position={[0, 2.2, 0]}>
        <cylinderGeometry args={[2.0, 2.0, 0.1, 6]} />
        <meshBasicMaterial color="#fbbf24" />
      </mesh>
      <mesh position={[0, 4.5, 0]}>
        <cylinderGeometry args={[1.3, 1.3, 0.1, 6]} />
        <meshBasicMaterial color="#fcd34d" />
      </mesh>

      {/* Rotating Parabolic Radar / Transmission Dish */}
      <group ref={dishRef} position={[0, 6.2, 0]}>
        {/* Parabolic Dish Bowl */}
        <mesh rotation={[Math.PI / 3, 0, 0]}>
          <cylinderGeometry args={[1.6, 0.2, 0.4, 16, 1, true]} />
          <meshStandardMaterial
            color="#3d2105"
            metalness={0.9}
            roughness={0.15}
            emissive="#f59e0b"
            emissiveIntensity={hovered ? 1.0 : 0.4}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Feed Horn Spire */}
        <mesh position={[0, 0.6, 0.3]} rotation={[Math.PI / 3, 0, 0]}>
          <cylinderGeometry args={[0.04, 0.08, 1.2, 8]} />
          <meshBasicMaterial color="#fbbf24" />
        </mesh>
      </group>

      {/* Pulsing Horizontal Energy Wave Ring */}
      <mesh ref={pulseRingRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 6.8, 0]}>
        <ringGeometry args={[1.4, 1.6, 32]} />
        <meshBasicMaterial color="#fbbf24" transparent opacity={0.6} side={THREE.DoubleSide} />
      </mesh>

      {/* Vertical Skyward Ion Beam to Space */}
      <mesh ref={verticalBeamRef} position={[0, 12.0, 0]}>
        <cylinderGeometry args={[0.08, 0.16, 12, 12]} />
        <meshBasicMaterial color="#fde68a" transparent opacity={0.65} />
      </mesh>

      {/* Floating Building HUD Billboard on Hover */}
      {hovered && (
        <Html position={[0, 9.5, 0]} center distanceFactor={14}>
          <div className="pointer-events-none select-none px-4 py-2.5 rounded-2xl bg-[#140c03]/95 border border-amber-400 text-white shadow-[0_0_30px_rgba(245,158,11,0.5)] backdrop-blur-xl w-64 text-center space-y-1 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-amber-300 font-bold uppercase tracking-wider">
              <Radio className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span>District 05 // Connection Hub</span>
            </div>
            <div className="text-xs font-bold text-white">Direct Transmission & Channels</div>
            <div className="text-[10px] text-white/70">
              Live IST Frequency • Auto-Draft AI • Instant Dispatch
            </div>
            <div className="pt-1 text-[9px] font-mono text-amber-300 font-semibold tracking-wider">
              [ CLICK TO TRANSMIT INQUIRY ]
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}
