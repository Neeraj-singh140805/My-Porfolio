"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Scene05Intelligence() {
  const brainLatticeRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Group>(null);
  const ring2Ref = useRef<THREE.Group>(null);
  const synapticPointsRef = useRef<THREE.Points>(null);
  const coreLightRef = useRef<THREE.PointLight>(null);

  // 16 Neural Node Positions in 4 Architectural Tiers
  const neuralNodes = useMemo(() => {
    const nodes: Array<{ pos: [number, number, number]; color: string; tier: string }> = [];
    const tiers = [
      { x: -2.8, color: "#AEB4BC", tier: "Input" },
      { x: -0.9, color: "#FFFFFF", tier: "Attention" },
      { x: 0.9, color: "#E1E4E8", tier: "MLP" },
      { x: 2.8, color: "#AEB4BC", tier: "Output" },
    ];

    tiers.forEach((t) => {
      [-1.2, -0.4, 0.4, 1.2].forEach((y) => {
        nodes.push({
          pos: [t.x, y, (Math.random() - 0.5) * 1.2],
          color: t.color,
          tier: t.tier,
        });
      });
    });

    return nodes;
  }, []);

  // Synaptic Pulse Particle Conduits
  const { particlePositions, particleMeta, count } = useMemo(() => {
    const pCount = 54;
    const pos = new Float32Array(pCount * 3);
    const meta: Array<{ x: number; speed: number; y: number; z: number }> = [];

    for (let i = 0; i < pCount; i++) {
      const x = -3.2 + (i / pCount) * 6.4;
      const y = (Math.random() - 0.5) * 2.2;
      const z = (Math.random() - 0.5) * 1.5;
      const speed = 0.04 + Math.random() * 0.04;

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      meta.push({ x, speed, y, z });
    }

    return { particlePositions: pos, particleMeta: meta, count: pCount };
  }, []);

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();

    // Pulse core breathing light
    if (coreLightRef.current) {
      coreLightRef.current.intensity = 26 + Math.sin(time * 2.5) * 8;
    }

    // Gentle brain lattice rotation & undulating breath
    if (brainLatticeRef.current) {
      brainLatticeRef.current.rotation.y = time * 0.18;
      const s = 1.0 + Math.sin(time * 1.8) * 0.04;
      brainLatticeRef.current.scale.set(s, s, s);
    }

    // Independent chrome gimbal rings
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = time * 0.25;
      ring1Ref.current.rotation.x = Math.sin(time * 0.15) * 0.12;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -time * 0.22;
      ring2Ref.current.rotation.z = 0.4 + Math.cos(time * 0.1) * 0.08;
    }

    // Synaptic pulses traveling left-to-right through network tiers
    if (synapticPointsRef.current) {
      const positions = synapticPointsRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < count; i++) {
        const item = particleMeta[i];
        item.x += item.speed;
        if (item.x > 3.2) item.x = -3.2;

        positions[i * 3] = item.x;
        positions[i * 3 + 1] = item.y + Math.sin(time * 3 + item.x) * 0.15;
        positions[i * 3 + 2] = item.z;
      }
      synapticPointsRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group position={[0, 0.8, -116]}>
      {/* ========================================================= */}
      {/* 01. HOLOGRAPHIC NEURAL BRAIN CORE                         */}
      {/* ========================================================= */}
      <group ref={brainLatticeRef}>
        {/* Outer Translucent Faceted Brain Shell */}
        <mesh>
          <icosahedronGeometry args={[2.5, 2]} />
          <meshPhysicalMaterial
            color="#E1E4E8"
            metalness={0.95}
            roughness={0.07}
            transmission={0.62}
            thickness={1.1}
            clearcoat={1.0}
          />
        </mesh>

        {/* Silver Wireframe Inset */}
        <mesh scale={1.04}>
          <icosahedronGeometry args={[2.5, 2]} />
          <meshBasicMaterial color="#AEB4BC" wireframe />
        </mesh>

        {/* 16 Neural Node Spheres */}
        {neuralNodes.map((node, i) => (
          <mesh key={i} position={node.pos}>
            <sphereGeometry args={[0.16, 16, 16]} />
            <meshStandardMaterial
              color={node.color}
              emissive={node.color}
              emissiveIntensity={1.6}
              metalness={0.9}
              roughness={0.15}
            />
          </mesh>
        ))}
      </group>

      {/* ========================================================= */}
      {/* 02. ORBITING CHROME GIMBAL CALIPER RINGS                  */}
      {/* ========================================================= */}
      <group ref={ring1Ref} rotation={[0.7, 0.3, 0]}>
        <mesh>
          <torusGeometry args={[4.2, 0.085, 24, 72]} />
          <meshPhysicalMaterial color="#FFFFFF" metalness={0.99} roughness={0.03} clearcoat={1.0} />
        </mesh>
      </group>

      <group ref={ring2Ref} rotation={[-0.5, 0.6, 0]}>
        <mesh>
          <torusGeometry args={[5.2, 0.075, 24, 80]} />
          <meshPhysicalMaterial color="#AEB4BC" metalness={0.96} roughness={0.08} clearcoat={1.0} />
        </mesh>
      </group>

      {/* ========================================================= */}
      {/* 03. TRAVELING SYNAPTIC PULSE PARTICLES                    */}
      {/* ========================================================= */}
      <points ref={synapticPointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.13}
          color="#FFFFFF"
          transparent
          opacity={0.85}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Neural Core Point Light */}
      <pointLight
        ref={coreLightRef}
        position={[0, 0, 0]}
        color="#FFFFFF"
        intensity={24}
        distance={22}
      />
      <pointLight position={[0, 0, 2]} color="#AEB4BC" intensity={16} distance={15} />
    </group>
  );
}
