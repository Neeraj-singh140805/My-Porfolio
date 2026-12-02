"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface MechanicalPortalProps {
  introProgress?: number; // 0 to 1
  mousePos: { x: number; y: number };
  simplified?: boolean;
}

export function MechanicalPortal({
  introProgress = 1,
  mousePos,
  simplified = false,
}: MechanicalPortalProps) {
  const outerRingRef = useRef<THREE.Group>(null);
  const innerRingRef = useRef<THREE.Group>(null);
  const armatureRef = useRef<THREE.Group>(null);
  const apertureRef = useRef<THREE.Mesh>(null);
  const coreEnergyRef = useRef<THREE.PointLight>(null);
  const energyRingRef = useRef<THREE.Mesh>(null);

  // 1. Outer Chrome Segment Brackets
  const outerBrackets = useMemo(() => {
    const items: Array<{ angle: number; scale: [number, number, number] }> = [];
    const count = simplified ? 8 : 16;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      items.push({
        angle,
        scale: [0.15, 0.4, 0.25],
      });
    }
    return items;
  }, [simplified]);

  // 2. Inner Mechanical Teeth Brackets
  const innerTeeth = useMemo(() => {
    const items: Array<{ angle: number; length: number }> = [];
    const count = simplified ? 12 : 24;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      items.push({
        angle,
        length: i % 2 === 0 ? 0.35 : 0.22,
      });
    }
    return items;
  }, [simplified]);

  // 3. Environmental Suspended Floating Particles
  const [particlePositions, particleColors] = useMemo(() => {
    const count = simplified ? 50 : 140;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const cBlue = new THREE.Color("#287BFF");
    const cIce = new THREE.Color("#70DFFF");
    const cChrome = new THREE.Color("#C7D0DA");

    for (let i = 0; i < count; i++) {
      const rad = 2.5 + Math.random() * 5.5;
      const angle = Math.random() * Math.PI * 2;
      const zDepth = (Math.random() - 0.5) * 12;

      pos[i * 3] = Math.cos(angle) * rad;
      pos[i * 3 + 1] = Math.sin(angle) * rad;
      pos[i * 3 + 2] = zDepth;

      const pick = Math.random();
      const chosen = pick < 0.4 ? cBlue : pick < 0.75 ? cIce : cChrome;
      col[i * 3] = chosen.r;
      col[i * 3 + 1] = chosen.g;
      col[i * 3 + 2] = chosen.b;
    }

    return [pos, col];
  }, [simplified]);

  // Animation Frame Loop
  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    // Independent rotations
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.16;
      outerRingRef.current.rotation.x = Math.sin(time * 0.4) * 0.04;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= delta * 0.38;
      innerRingRef.current.rotation.y = Math.cos(time * 0.5) * 0.05;
    }
    if (armatureRef.current) {
      armatureRef.current.rotation.z += delta * 0.08;
    }

    // Energy Ring pulse
    if (energyRingRef.current) {
      const scale = 1 + Math.sin(time * 3.5) * 0.035;
      energyRingRef.current.scale.set(scale, scale, 1);
    }

    // Core aperture breathing light
    if (coreEnergyRef.current) {
      const intensity = 8 + Math.sin(time * 4) * 3 + introProgress * 6;
      coreEnergyRef.current.intensity = intensity;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* 01. CENTRAL APERTURE & SINGULARITY */}
      <group position={[0, 0, -0.2]}>
        {/* Deep Black Inner Aperture Disc */}
        <mesh ref={apertureRef} position={[0, 0, -0.05]}>
          <circleGeometry args={[1.65, 48]} />
          <meshBasicMaterial color="#050608" />
        </mesh>

        {/* Central Intense Electric Point Light */}
        <pointLight
          ref={coreEnergyRef}
          position={[0, 0, 0.4]}
          color="#287BFF"
          distance={10}
          intensity={12}
        />
        <pointLight position={[0, 0, -0.5]} color="#70DFFF" distance={6} intensity={8} />

        {/* Core Emissive Pulse Ring */}
        <mesh ref={energyRingRef} position={[0, 0, 0.02]}>
          <ringGeometry args={[1.58, 1.66, 64]} />
          <meshBasicMaterial
            color="#70DFFF"
            side={THREE.DoubleSide}
            transparent
            opacity={0.85}
          />
        </mesh>
      </group>

      {/* 02. INNER MECHANICAL TOOTHED RING */}
      <group ref={innerRingRef} position={[0, 0, 0]}>
        {/* Main Inner Titanium Ring */}
        <mesh>
          <torusGeometry args={[1.85, 0.12, 16, 64]} />
          <meshStandardMaterial
            color="#0A0D12"
            metalness={0.92}
            roughness={0.22}
          />
        </mesh>

        {/* Laser Electric Blue Tracer Ring */}
        <mesh position={[0, 0, 0.05]}>
          <torusGeometry args={[1.94, 0.018, 8, 64]} />
          <meshBasicMaterial color="#287BFF" />
        </mesh>

        {/* Radially Mounted Mechanical Teeth */}
        {innerTeeth.map((tooth, idx) => (
          <mesh
            key={idx}
            position={[
              Math.cos(tooth.angle) * 1.85,
              Math.sin(tooth.angle) * 1.85,
              0,
            ]}
            rotation={[0, 0, tooth.angle + Math.PI / 2]}
          >
            <boxGeometry args={[0.07, tooth.length, 0.18]} />
            <meshStandardMaterial
              color="#C7D0DA"
              metalness={0.95}
              roughness={0.15}
            />
          </mesh>
        ))}
      </group>

      {/* 03. INTERMEDIATE HYDRAULIC ARMATURE */}
      <group ref={armatureRef} position={[0, 0, 0.15]}>
        {/* Structural Mid-Ring */}
        <mesh>
          <ringGeometry args={[2.35, 2.65, 48]} />
          <meshStandardMaterial
            color="#111720"
            metalness={0.88}
            roughness={0.35}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* 8 Radial Hydraulic Cylinders */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const a = (i / 8) * Math.PI * 2;
          return (
            <group key={i} rotation={[0, 0, a]}>
              <mesh position={[2.5, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.06, 0.06, 0.45, 12]} />
                <meshStandardMaterial
                  color="#C7D0DA"
                  metalness={0.95}
                  roughness={0.1}
                />
              </mesh>
              {/* Electric indicator node */}
              <mesh position={[2.7, 0, 0.06]}>
                <sphereGeometry args={[0.035, 8, 8]} />
                <meshBasicMaterial color="#70DFFF" />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* 04. MASSIVE OUTER CHROME RING & BRACKETS */}
      <group ref={outerRingRef} position={[0, 0, -0.1]}>
        {/* Main Heavy Chrome Bevelled Torus */}
        <mesh>
          <torusGeometry args={[3.1, 0.22, 24, 72]} />
          <meshPhysicalMaterial
            color="#C7D0DA"
            emissive="#0A0D12"
            emissiveIntensity={0.2}
            metalness={0.96}
            roughness={0.12}
            clearcoat={1.0}
            clearcoatRoughness={0.1}
            reflectivity={0.95}
          />
        </mesh>

        {/* Outer Electric Glowing Rim */}
        <mesh position={[0, 0, 0.08]}>
          <torusGeometry args={[3.25, 0.025, 12, 72]} />
          <meshBasicMaterial color="#287BFF" />
        </mesh>

        {/* Segmented Architectural Brackets */}
        {outerBrackets.map((bracket, idx) => (
          <mesh
            key={idx}
            position={[
              Math.cos(bracket.angle) * 3.1,
              Math.sin(bracket.angle) * 3.1,
              0.05,
            ]}
            rotation={[0, 0, bracket.angle]}
            scale={bracket.scale}
          >
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial
              color="#111720"
              metalness={0.9}
              roughness={0.25}
            />
          </mesh>
        ))}
      </group>

      {/* 05. SUSPENDED AMBIENT METALLIC DUST & PARTICLES */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[particleColors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.05}
          vertexColors
          transparent
          opacity={0.75}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
