"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useJourney } from "../JourneyContext";

export function Scene06Engineering() {
  const { chassisExploded } = useJourney();

  const chassisGroupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Group>(null);
  const ring2Ref = useRef<THREE.Group>(null);
  const pistonsRef = useRef<THREE.Group>(null);
  const dataBusParticlesRef = useRef<THREE.Points>(null);

  // Current interpolated tier positions
  const currentTierY = useRef([-2.2, -1.1, 0, 1.1, 2.2]);

  // 5 Engineering Tiers Configuration (Chrome -> Gunmetal Industrial Hierarchy)
  const tiers = useMemo(() => {
    return [
      { baseExplodedY: 2.2, baseAssembledY: 0.6, label: "Application Layer", color: "#FFFFFF", size: [3.4, 0.22, 3.4] },
      { baseExplodedY: 1.1, baseAssembledY: 0.3, label: "API Gateway", color: "#E1E4E8", size: [3.8, 0.22, 3.8] },
      { baseExplodedY: 0.0, baseAssembledY: 0.0, label: "Database Engine", color: "#AEB4BC", size: [4.2, 0.25, 4.2] },
      { baseExplodedY: -1.1, baseAssembledY: -0.3, label: "Analytics Pipeline", color: "#AEB4BC", size: [3.8, 0.22, 3.8] },
      { baseExplodedY: -2.2, baseAssembledY: -0.6, label: "Infrastructure Core", color: "#454A50", size: [3.4, 0.22, 3.4] },
    ];
  }, []);

  // Vertical Data Bus Conduits
  const { particlePositions, particleMeta, count } = useMemo(() => {
    const pCount = 48;
    const pos = new Float32Array(pCount * 3);
    const meta: Array<{ x: number; z: number; y: number; speed: number }> = [];

    for (let i = 0; i < pCount; i++) {
      const angle = (i / pCount) * Math.PI * 2;
      const r = 2.0;
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;
      const y = -2.4 + Math.random() * 4.8;
      const speed = 0.05 + Math.random() * 0.04;

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      meta.push({ x, z, y, speed });
    }

    return { particlePositions: pos, particleMeta: meta, count: pCount };
  }, []);

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();

    // Smoothly animate tier separation based on chassisExploded state
    if (chassisGroupRef.current) {
      chassisGroupRef.current.rotation.y = time * 0.12;

      tiers.forEach((tier, i) => {
        const targetY = chassisExploded ? tier.baseExplodedY : tier.baseAssembledY;
        currentTierY.current[i] = THREE.MathUtils.lerp(currentTierY.current[i], targetY, 0.08);

        const child = chassisGroupRef.current?.children[i];
        if (child) {
          child.position.y = currentTierY.current[i];
        }
      });
    }

    // Moving hydraulic pistons
    if (pistonsRef.current) {
      const pistonExtension = chassisExploded ? 0.8 : 0.25;
      const pistonP = Math.sin(time * 2.0) * (chassisExploded ? 0.15 : 0.05);

      pistonsRef.current.children.forEach((piston, idx) => {
        piston.position.y = (idx % 2 === 0 ? 1 : -1) * (pistonExtension + pistonP);
      });
    }

    // Multi-axis chrome rings
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = time * 0.3;
      ring1Ref.current.rotation.x = Math.PI / 4 + Math.sin(time * 0.2) * 0.1;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -time * 0.24;
      ring2Ref.current.rotation.z = -Math.PI / 3 + Math.cos(time * 0.15) * 0.08;
    }

    // Vertical data streaming particles
    if (dataBusParticlesRef.current) {
      const positions = dataBusParticlesRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < count; i++) {
        const item = particleMeta[i];
        item.y += item.speed;
        if (item.y > 2.4) item.y = -2.4;
        positions[i * 3 + 1] = item.y;
      }
      dataBusParticlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group position={[0, 0.2, -155]}>
      {/* ========================================================= */}
      {/* 01. 5 EXPLODED SERVER CHASSIS TIERS                       */}
      {/* ========================================================= */}
      <group ref={chassisGroupRef}>
        {tiers.map((tier, idx) => (
          <group key={idx} position={[0, tier.baseExplodedY, 0]}>
            {/* Main Metal Tier Plate */}
            <mesh>
              <boxGeometry args={tier.size as [number, number, number]} />
              <meshStandardMaterial
                color="#17191D"
                metalness={0.94}
                roughness={0.18}
              />
            </mesh>

            {/* Chrome Edge Trim Accent */}
            <mesh position={[0, 0, 0]} scale={1.01}>
              <boxGeometry args={[tier.size[0], 0.06, tier.size[2]]} />
              <meshStandardMaterial
                color={tier.color}
                emissive={tier.color}
                emissiveIntensity={0.85}
                metalness={0.96}
                roughness={0.08}
              />
            </mesh>
          </group>
        ))}

        {/* ========================================================= */}
        {/* 02. MOVING HYDRAULIC PISTONS                              */}
        {/* ========================================================= */}
        <group ref={pistonsRef}>
          {[-1.6, 1.6].map((x, xIdx) =>
            [-1.6, 1.6].map((z, zIdx) => (
              <group key={`${xIdx}-${zIdx}`} position={[x, 0, z]}>
                {/* Cylinder Outer Body */}
                <mesh>
                  <cylinderGeometry args={[0.09, 0.09, 1.8, 16]} />
                  <meshStandardMaterial color="#454A50" metalness={0.92} roughness={0.2} />
                </mesh>
                {/* Internal Chrome Shaft */}
                <mesh position={[0, 0.5, 0]}>
                  <cylinderGeometry args={[0.05, 0.05, 1.4, 16]} />
                  <meshPhysicalMaterial
                    color="#FFFFFF"
                    metalness={0.99}
                    roughness={0.03}
                    clearcoat={1.0}
                  />
                </mesh>
              </group>
            ))
          )}
        </group>
      </group>

      {/* ========================================================= */}
      {/* 03. MULTI-AXIS ROTATING CHROME GIMBAL RINGS               */}
      {/* ========================================================= */}
      <group ref={ring1Ref}>
        <mesh>
          <torusGeometry args={[4.4, 0.09, 24, 72]} />
          <meshPhysicalMaterial color="#FFFFFF" metalness={0.99} roughness={0.03} clearcoat={1.0} />
        </mesh>
      </group>

      <group ref={ring2Ref}>
        <mesh>
          <torusGeometry args={[5.4, 0.08, 24, 80]} />
          <meshPhysicalMaterial color="#AEB4BC" metalness={0.96} roughness={0.07} clearcoat={1.0} />
        </mesh>
      </group>

      {/* ========================================================= */}
      {/* 04. VERTICAL DATA STREAM CONDUIT PARTICLES                */}
      {/* ========================================================= */}
      <points ref={dataBusParticlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.11}
          color="#E1E4E8"
          transparent
          opacity={0.85}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Engineering Engine Lights */}
      <pointLight position={[0, 0, 0]} color="#FFFFFF" intensity={24} distance={18} />
      <pointLight position={[3, 2, 2]} color="#AEB4BC" intensity={18} distance={14} />
    </group>
  );
}
