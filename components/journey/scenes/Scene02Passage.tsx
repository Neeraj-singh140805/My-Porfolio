"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Scene02Passage() {
  const signalParticlesRef = useRef<THREE.Points>(null);
  const ringGroupRef = useRef<THREE.Group>(null);
  const satellitesGroupRef = useRef<THREE.Group>(null);

  // Traveling blue energy signal along the passage runway (Z: +10 to -22)
  const { particlePositions, particleMeta, count } = useMemo(() => {
    const pCount = 56;
    const pos = new Float32Array(pCount * 3);
    const meta: Array<{ z: number; speed: number; seed: number; radius: number }> = [];

    for (let i = 0; i < pCount; i++) {
      const z = 10 - (i / pCount) * 32;
      const speed = 0.08 + Math.random() * 0.06;
      const seed = Math.random() * Math.PI * 2;
      const radius = 0.35 + Math.random() * 0.5;

      pos[i * 3] = Math.cos(seed) * radius;
      pos[i * 3 + 1] = Math.sin(seed) * radius + 0.5;
      pos[i * 3 + 2] = z;

      meta.push({ z, speed, seed, radius });
    }

    return { particlePositions: pos, particleMeta: meta, count: pCount };
  }, []);

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();

    // Circulate traveling signal particles
    if (signalParticlesRef.current) {
      const positions = signalParticlesRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < count; i++) {
        const item = particleMeta[i];
        item.z -= item.speed;
        if (item.z < -22) item.z = 10;

        positions[i * 3] = Math.cos(time * 3 + item.seed) * item.radius;
        positions[i * 3 + 1] = Math.sin(time * 3 + item.seed) * item.radius + 0.6;
        positions[i * 3 + 2] = item.z;
      }
      signalParticlesRef.current.geometry.attributes.position.needsUpdate = true;
    }

    // Rotate passage rings gently
    if (ringGroupRef.current) {
      ringGroupRef.current.children.forEach((child, idx) => {
        child.rotation.z = time * (idx % 2 === 0 ? 0.15 : -0.12);
      });
    }

    // Orbit floating spherical satellites
    if (satellitesGroupRef.current) {
      satellitesGroupRef.current.children.forEach((child, idx) => {
        const angle = time * 0.4 + idx * (Math.PI / 3);
        const r = 4.2 + (idx % 3) * 0.4;
        child.position.x = Math.cos(angle) * r;
        child.position.y = Math.sin(angle) * r + 1.2;
      });
    }
  });

  return (
    <group position={[0, 0, -6]}>
      {/* ========================================================= */}
      {/* 01. DEEP OBSIDIAN REFLECTIVE RUNWAY FLOOR                 */}
      {/* ========================================================= */}
      <mesh position={[0, -0.6, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5.2, 34]} />
        <meshStandardMaterial
          color="#050505"
          metalness={0.96}
          roughness={0.08}
        />
      </mesh>

      {/* Embedded Perspective Runway Guide Lines (Brushed Silver & Chrome) */}
      <mesh position={[-2.4, -0.58, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.08, 34]} />
        <meshBasicMaterial color="#AEB4BC" />
      </mesh>
      <mesh position={[2.4, -0.58, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.08, 34]} />
        <meshBasicMaterial color="#AEB4BC" />
      </mesh>
      <mesh position={[0, -0.58, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.05, 34]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={0.55} />
      </mesh>

      {/* ========================================================= */}
      {/* 02. GRAND CONCENTRIC ARCHITECTURAL CHROME RINGS & ARCHES  */}
      {/* ========================================================= */}
      <group ref={ringGroupRef}>
        {[-10, -5, 0, 5, 10].map((zPos, idx) => (
          <group key={idx} position={[0, 1.8, zPos]}>
            {/* Mirror-Chrome Heavy Outer Torus */}
            <mesh>
              <torusGeometry args={[3.8, 0.11, 24, 72]} />
              <meshPhysicalMaterial
                color="#FFFFFF"
                metalness={0.99}
                roughness={0.03}
                clearcoat={1.0}
              />
            </mesh>

            {/* Inner Slotted Gunmetal Framework */}
            <mesh scale={0.92}>
              <torusGeometry args={[3.8, 0.06, 16, 48]} />
              <meshStandardMaterial
                color="#454A50"
                metalness={0.94}
                roughness={0.18}
              />
            </mesh>

            {/* Fluted Vertical Support Columns Left & Right */}
            <mesh position={[-4.5, -0.8, 0]}>
              <boxGeometry args={[0.6, 4.2, 0.6]} />
              <meshStandardMaterial color="#17191D" metalness={0.9} roughness={0.22} />
            </mesh>
            <mesh position={[4.5, -0.8, 0]}>
              <boxGeometry args={[0.6, 4.2, 0.6]} />
              <meshStandardMaterial color="#17191D" metalness={0.9} roughness={0.22} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ========================================================= */}
      {/* 03. FLOATING MECHANICAL SPHERICAL SATELLITES              */}
      {/* ========================================================= */}
      <group ref={satellitesGroupRef}>
        {Array.from({ length: 6 }).map((_, i) => (
          <mesh key={i} position={[0, 0, (i - 2.5) * 5]}>
            <sphereGeometry args={[0.26, 24, 24]} />
            <meshPhysicalMaterial
              color="#E1E4E8"
              metalness={0.98}
              roughness={0.05}
              clearcoat={1.0}
            />
          </mesh>
        ))}
      </group>

      {/* ========================================================= */}
      {/* 04. TRAVELING SILVER SIGNAL PARTICLES                     */}
      {/* ========================================================= */}
      <points ref={signalParticlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.14}
          color="#FFFFFF"
          transparent
          opacity={0.85}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Runway Cool Silver Illumination */}
      <pointLight position={[0, 2, 4]} color="#FFFFFF" intensity={15} distance={14} />
      <pointLight position={[0, 2, -6]} color="#AEB4BC" intensity={15} distance={14} />
      <pointLight position={[0, 2, -14]} color="#E1E4E8" intensity={15} distance={14} />
    </group>
  );
}
