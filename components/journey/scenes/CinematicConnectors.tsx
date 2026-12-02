"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useJourney } from "../JourneyContext";

/**
 * CINEMATIC CONNECTORS & ENVIRONMENTAL TRANSITIONS
 * Physically bridges the 9 environments with continuous morphing geometry,
 * converging energy streams, and narrative visual handoffs.
 */
export function CinematicConnectors() {
  const { progress } = useJourney();

  const originToCreationsRef = useRef<THREE.Group>(null);
  const creationsToIntelligenceRef = useRef<THREE.Points>(null);
  const intelligenceToEngineeringRef = useRef<THREE.Group>(null);
  const convergenceBeamsRef = useRef<THREE.Group>(null);

  // 1. Origin to Creations Bridge (Z = -45 to -65):
  const uncoilingPaths = useMemo(() => {
    const list: THREE.Vector3[][] = [];
    const targets = [
      new THREE.Vector3(-5.2, 0.4, -76), // Leading into Zomato Data City
      new THREE.Vector3(-1.8, 0.4, -72.2), // Leading into NASA Orrery
      new THREE.Vector3(1.8, 0.4, -72.2), // Leading into Harmonix Audio
      new THREE.Vector3(5.2, 0.4, -76), // Leading into Wellora Platform
    ];

    targets.forEach((tgt, i) => {
      const angle = (i / 4) * Math.PI * 2;
      const start = new THREE.Vector3(
        Math.cos(angle) * 2.8,
        0.5,
        -42
      );
      const mid = new THREE.Vector3(
        (start.x + tgt.x) * 0.5 + Math.sin(i) * 1.5,
        (start.y + tgt.y) * 0.5 + 0.8,
        -56
      );
      const curve = new THREE.QuadraticBezierCurve3(start, mid, tgt);
      list.push(curve.getPoints(24));
    });

    return list;
  }, []);

  // 2. Creations to Intelligence Convergence (Z = -82 to -108):
  const { convergencePositions, convergenceMeta, count: convCount } = useMemo(() => {
    const pCount = 48;
    const pos = new Float32Array(pCount * 3);
    const meta: Array<{ originIdx: number; t: number; speed: number; seed: number }> = [];

    const origins = [
      new THREE.Vector3(-5.2, 1.2, -76),
      new THREE.Vector3(-1.8, 1.2, -72.2),
      new THREE.Vector3(1.8, 1.2, -72.2),
      new THREE.Vector3(5.2, 1.2, -76),
    ];
    const destination = new THREE.Vector3(0, 0.8, -116);

    for (let i = 0; i < pCount; i++) {
      const originIdx = i % 4;
      const t = Math.random();
      const speed = 0.008 + (i % 4) * 0.003;
      const seed = Math.random() * Math.PI * 2;

      const pStart = origins[originIdx];
      const pt = new THREE.Vector3().lerpVectors(pStart, destination, t);
      pt.y += Math.sin(t * Math.PI) * 2.5; // arc upward

      pos[i * 3] = pt.x;
      pos[i * 3 + 1] = pt.y;
      pos[i * 3 + 2] = pt.z;

      meta.push({ originIdx, t, speed, seed });
    }

    return { convergencePositions: pos, convergenceMeta: meta, count: pCount };
  }, []);

  // 3. Achievements Gallery to Secret Core Conflux (Z = -204 to -230):
  const confluxRays = useMemo(() => {
    const list: THREE.Vector3[][] = [];
    const coreTarget = new THREE.Vector3(0, 0.5, -230);

    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const r = 8.5;
      const start = new THREE.Vector3(
        Math.cos(angle) * r,
        Math.sin(angle) * r + 1.2,
        -204
      );
      list.push([start, coreTarget]);
    }

    return list;
  }, []);

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();

    // Animate Creations to Intelligence rising pulses
    if (creationsToIntelligenceRef.current) {
      const positions = creationsToIntelligenceRef.current.geometry.attributes.position.array as Float32Array;
      const origins = [
        new THREE.Vector3(-5.2, 1.2, -76),
        new THREE.Vector3(-1.8, 1.2, -72.2),
        new THREE.Vector3(1.8, 1.2, -72.2),
        new THREE.Vector3(5.2, 1.2, -76),
      ];
      const destination = new THREE.Vector3(0, 0.8, -116);

      for (let i = 0; i < convCount; i++) {
        const item = convergenceMeta[i];
        item.t = (item.t + item.speed) % 1.0;

        const pStart = origins[item.originIdx];
        const pt = new THREE.Vector3().lerpVectors(pStart, destination, item.t);
        pt.y += Math.sin(item.t * Math.PI) * 2.5; // arc upward
        pt.x += Math.sin(time * 3 + item.seed) * 0.12;

        positions[i * 3] = pt.x;
        positions[i * 3 + 1] = pt.y;
        positions[i * 3 + 2] = pt.z;
      }

      creationsToIntelligenceRef.current.geometry.attributes.position.needsUpdate = true;
    }

    // Pulse Secret Core Conflux Rays
    if (convergenceBeamsRef.current) {
      const pulse = 1.0 + Math.sin(time * 3.5) * 0.12;
      convergenceBeamsRef.current.scale.set(pulse, pulse, 1.0);
    }
  });

  return (
    <group>
      {/* ========================================================= */}
      {/* 01. ORIGIN TO CREATIONS BRIDGE (Z = -45 to -65)           */}
      {/* ========================================================= */}
      <group ref={originToCreationsRef}>
        {uncoilingPaths.map((pts, idx) => (
          <line key={idx}>
            <bufferGeometry attach="geometry" {...new THREE.BufferGeometry().setFromPoints(pts)} />
            <lineBasicMaterial
              color="#E1E4E8"
              transparent
              opacity={0.42}
              blending={THREE.AdditiveBlending}
            />
          </line>
        ))}
      </group>

      {/* ========================================================= */}
      {/* 02. CREATIONS TO INTELLIGENCE CONVERGENCE (Z = -82 to -108)*/}
      {/* ========================================================= */}
      <points ref={creationsToIntelligenceRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[convergencePositions, 3]}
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

      {/* ========================================================= */}
      {/* 03. INTELLIGENCE TO ENGINEERING CONDUITS (Z = -125 to -142)*/}
      {/* ========================================================= */}
      <group ref={intelligenceToEngineeringRef} position={[0, 0.4, -134]}>
        {[-1.5, 0, 1.5].map((xOffset, i) => (
          <mesh key={i} position={[xOffset, 0, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 18, 12]} />
            <meshStandardMaterial
              color="#AEB4BC"
              emissive="#E1E4E8"
              emissiveIntensity={0.9}
              metalness={0.95}
              roughness={0.15}
            />
          </mesh>
        ))}
      </group>

      {/* ========================================================= */}
      {/* 04. ACHIEVEMENTS TO SECRET CORE CONFLUX (Z = -204 to -230) */}
      {/* ========================================================= */}
      <group ref={convergenceBeamsRef}>
        {confluxRays.map((pts, idx) => (
          <line key={idx}>
            <bufferGeometry attach="geometry" {...new THREE.BufferGeometry().setFromPoints(pts)} />
            <lineBasicMaterial
              color="#AEB4BC"
              transparent
              opacity={0.35}
              blending={THREE.AdditiveBlending}
            />
          </line>
        ))}
      </group>
    </group>
  );
}
