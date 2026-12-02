"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Scene01Invitation() {
  const ring1Ref = useRef<THREE.Group>(null);
  const ring2Ref = useRef<THREE.Group>(null);
  const ring3Ref = useRef<THREE.Group>(null);
  const portalGlowRef = useRef<THREE.PointLight>(null);
  const monolithLightRef = useRef<THREE.Mesh>(null);
  const floatingDebrisRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();

    // Concentric counter-rotating chrome rings orbiting the portal
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = time * 0.28;
      ring1Ref.current.rotation.x = 0.35 + Math.sin(time * 0.15) * 0.08;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -time * 0.22;
      ring2Ref.current.rotation.z = -0.4 + Math.cos(time * 0.12) * 0.06;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = time * 0.16;
      ring3Ref.current.rotation.y = 0.5 + Math.sin(time * 0.1) * 0.05;
    }

    // Subtle pulsing portal aperture light
    if (portalGlowRef.current) {
      portalGlowRef.current.intensity = 22 + Math.sin(time * 2.4) * 8;
    }

    // Tumbling floating basalt fragments
    if (floatingDebrisRef.current) {
      floatingDebrisRef.current.children.forEach((child, i) => {
        child.rotation.x = time * (0.12 + i * 0.04);
        child.rotation.y = time * (0.09 + i * 0.03);
      });
    }
  });

  return (
    <group position={[0, 0, 12]}>
      {/* ========================================================= */}
      {/* 01. STEPPED CIRCULAR REFLECTIVE DAIS TERRACE             */}
      {/* ========================================================= */}
      <group position={[0, -0.6, 12]}>
        {/* Tier 1: Outer Dais Rim */}
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[7.5, 64]} />
          <meshStandardMaterial
            color="#050505"
            metalness={0.92}
            roughness={0.14}
          />
        </mesh>
        {/* Tier 2: Raised Inner Dais */}
        <mesh position={[0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[5.2, 48]} />
          <meshStandardMaterial
            color="#17191D"
            metalness={0.94}
            roughness={0.1}
          />
        </mesh>
        {/* Center Illuminated Silver Beacon Ring */}
        <mesh position={[0, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.8, 2.92, 48]} />
          <meshBasicMaterial color="#E1E4E8" transparent opacity={0.65} />
        </mesh>
      </group>

      {/* ========================================================= */}
      {/* 02. MONUMENTAL BASALT PORTAL MONOLITH (H = 12m)          */}
      {/* ========================================================= */}
      <group position={[0, 4.5, 0]}>
        {/* Left Monolith Pillar */}
        <mesh position={[-2.6, 0, 0]}>
          <boxGeometry args={[2.8, 11, 2.8]} />
          <meshStandardMaterial
            color="#0A0B0D"
            metalness={0.88}
            roughness={0.26}
          />
        </mesh>
        {/* Right Monolith Pillar */}
        <mesh position={[2.6, 0, 0]}>
          <boxGeometry args={[2.8, 11, 2.8]} />
          <meshStandardMaterial
            color="#0A0B0D"
            metalness={0.88}
            roughness={0.26}
          />
        </mesh>

        {/* Faceted Monolith Crown Pediment */}
        <mesh position={[0, 5.8, 0]}>
          <boxGeometry args={[8.0, 1.2, 3.2]} />
          <meshStandardMaterial
            color="#17191D"
            metalness={0.92}
            roughness={0.18}
          />
        </mesh>

        {/* Vertical Aperture Light Slit (Pure White Volumetric Light) */}
        <mesh ref={monolithLightRef} position={[0, 0, -0.15]}>
          <planeGeometry args={[0.3, 10.5]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>

        {/* Volumetric Aperture Point Light */}
        <pointLight
          ref={portalGlowRef}
          position={[0, 0, 1.2]}
          color="#FFFFFF"
          intensity={24}
          distance={18}
        />
        <pointLight position={[0, 0, 4]} color="#AEB4BC" intensity={16} distance={14} />

        {/* ========================================================= */}
        {/* 03. CONCENTRIC COUNTER-ROTATING CHROME RINGS              */}
        {/* ========================================================= */}
        {/* Ring 1 (Inner Heavy Mirror-Chrome Ring) */}
        <group ref={ring1Ref}>
          <mesh>
            <torusGeometry args={[4.4, 0.085, 24, 80]} />
            <meshPhysicalMaterial
              color="#FFFFFF"
              metalness={0.99}
              roughness={0.03}
              clearcoat={1.0}
            />
          </mesh>
          {/* Mechanical Clamp Brackets */}
          {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((ang, i) => (
            <mesh
              key={i}
              position={[Math.cos(ang) * 4.4, Math.sin(ang) * 4.4, 0]}
              rotation={[0, 0, ang + Math.PI / 2]}
            >
              <boxGeometry args={[0.15, 0.28, 0.22]} />
              <meshStandardMaterial color="#454A50" metalness={0.95} roughness={0.16} />
            </mesh>
          ))}
        </group>

        {/* Ring 2 (Mid Polished Chrome Silver Ring) */}
        <group ref={ring2Ref}>
          <mesh>
            <torusGeometry args={[5.6, 0.075, 24, 80]} />
            <meshPhysicalMaterial
              color="#E1E4E8"
              metalness={0.96}
              roughness={0.06}
              clearcoat={1.0}
            />
          </mesh>
        </group>

        {/* Ring 3 (Outer Brushed Aluminium Caliper Ring) */}
        <group ref={ring3Ref}>
          <mesh>
            <torusGeometry args={[6.8, 0.065, 24, 96]} />
            <meshPhysicalMaterial
              color="#AEB4BC"
              metalness={0.94}
              roughness={0.12}
              clearcoat={0.75}
            />
          </mesh>
        </group>
      </group>

      {/* ========================================================= */}
      {/* 04. LONE TRAVELER SILHOUETTE FIGURE                       */}
      {/* ========================================================= */}
      <group position={[0, -0.6, 15]}>
        {/* Body Cloak Silhouette */}
        <mesh position={[0, 0.8, 0]}>
          <cylinderGeometry args={[0.14, 0.28, 1.3, 16]} />
          <meshStandardMaterial color="#050505" roughness={0.92} />
        </mesh>
        {/* Head */}
        <mesh position={[0, 1.55, 0]}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshStandardMaterial color="#050505" roughness={0.92} />
        </mesh>
      </group>

      {/* ========================================================= */}
      {/* 05. FLOATING MONOLITHIC GRAPHITE FRAGMENTS                */}
      {/* ========================================================= */}
      <group ref={floatingDebrisRef}>
        {[
          { pos: [-6.5, 4.2, 2.5], r: 0.8 },
          { pos: [6.8, 5.5, 1.2], r: 0.9 },
          { pos: [-5.2, 8.4, -2.1], r: 1.1 },
          { pos: [5.8, 7.8, -1.8], r: 0.7 },
          { pos: [-4.2, 1.8, 5.0], r: 0.6 },
          { pos: [4.6, 2.2, 4.5], r: 0.7 },
        ].map((f, i) => (
          <mesh key={i} position={f.pos as [number, number, number]}>
            <dodecahedronGeometry args={[f.r, 0]} />
            <meshStandardMaterial
              color="#17191D"
              metalness={0.9}
              roughness={0.26}
            />
          </mesh>
        ))}
      </group>

      {/* ========================================================= */}
      {/* 06. DISTANT CELESTIAL BACKDROP (CRESCENT MOON / HORIZON)  */}
      {/* ========================================================= */}
      <mesh position={[12, 14, -20]} rotation={[0, 0, -0.4]}>
        <circleGeometry args={[5.5, 48]} />
        <meshBasicMaterial color="#17191D" />
      </mesh>
      {/* Crescent Rim Highlight */}
      <mesh position={[12.2, 14.1, -19.9]} rotation={[0, 0, -0.4]}>
        <ringGeometry args={[5.3, 5.5, 48, 1, 0, Math.PI * 0.7]} />
        <meshBasicMaterial color="#AEB4BC" transparent opacity={0.45} />
      </mesh>
    </group>
  );
}
