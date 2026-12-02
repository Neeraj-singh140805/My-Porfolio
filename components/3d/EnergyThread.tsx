"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface EnergyThreadProps {
  currentZ: number;
}

export function EnergyThread({ currentZ }: EnergyThreadProps) {
  const particlesRef = useRef<THREE.Points>(null);
  const convergenceRaysRef = useRef<THREE.Group>(null);

  // Main Energy Spline Backbone traveling from Level 00 (+24) to Level 06 (-180)
  const backbonePoints = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 22), // Level 00 Entrance Beam
      new THREE.Vector3(0.4, 0.2, 10), // Through Iris Aperture
      new THREE.Vector3(0, 0, -8), // Level 01 Identity Core Ring
      new THREE.Vector3(-0.5, -0.3, -25), // Vault Conduit
      new THREE.Vector3(0, 0.4, -43), // Level 02 Project Core Split
      new THREE.Vector3(0.5, 0.2, -58), // Neural Bridge
      new THREE.Vector3(0, 0, -74), // Level 03 Intelligence Lattice
      new THREE.Vector3(-0.4, -0.2, -92), // Systems Bus Inflow
      new THREE.Vector3(0, 0.5, -106), // Level 04 Engineering Bus
      new THREE.Vector3(0.6, 0.2, -122), // Vista Conduit
      new THREE.Vector3(1.2, 0.4, -138), // Level 05 Monumental Ring
      new THREE.Vector3(0.2, 0.1, -156), // Climax Inflow
      new THREE.Vector3(0, 0, -174), // Level 06 Secret Core Convergence
    ]);
    return curve.getPoints(180);
  }, []);

  // 120 Energy Pulse Particles traveling along the backbone
  const [particlePositions, particleProgress] = useMemo(() => {
    const count = 120;
    const pos = new Float32Array(count * 3);
    const prog = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      prog[i] = i / count;
    }
    return [pos, prog];
  }, []);

  // Level 06 Converging Energy Rays (12 beams focusing on the secret core)
  const convergenceBeams = useMemo(() => {
    const beams: Array<{ start: [number, number, number]; end: [number, number, number] }> = [];
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const radius = 3.6;
      beams.push({
        start: [Math.cos(angle) * radius, Math.sin(angle) * radius, -170],
        end: [0, 0, -174],
      });
    }
    return beams;
  }, []);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    // Move energy pulse particles continuously forward along the backbone toward the Secret Core
    if (particlesRef.current) {
      const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
      const count = positions.length / 3;

      for (let i = 0; i < count; i++) {
        // Accelerate particles
        particleProgress[i] += delta * 0.35;
        if (particleProgress[i] > 1.0) {
          particleProgress[i] = 0.0;
        }

        const pointIndex = Math.floor(particleProgress[i] * (backbonePoints.length - 1));
        const pt = backbonePoints[pointIndex];
        const nextPt = backbonePoints[Math.min(backbonePoints.length - 1, pointIndex + 1)];
        const subProgress = (particleProgress[i] * (backbonePoints.length - 1)) % 1;

        if (pt && nextPt) {
          // Slight spiral jitter around the energy core
          const spiralAngle = time * 4.0 + i;
          const spiralRadius = 0.08 + Math.sin(time * 2.0 + i) * 0.04;

          positions[i * 3] =
            THREE.MathUtils.lerp(pt.x, nextPt.x, subProgress) + Math.cos(spiralAngle) * spiralRadius;
          positions[i * 3 + 1] =
            THREE.MathUtils.lerp(pt.y, nextPt.y, subProgress) + Math.sin(spiralAngle) * spiralRadius;
          positions[i * 3 + 2] = THREE.MathUtils.lerp(pt.z, nextPt.z, subProgress);
        }
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }

    // Pulse convergence rays in Level 06
    if (convergenceRaysRef.current) {
      const scale = 1.0 + Math.sin(time * 4.0) * 0.08;
      convergenceRaysRef.current.scale.set(scale, scale, 1.0);
    }
  });

  return (
    <group>
      {/* 01. LUMINOUS ELECTRIC-BLUE BACKBONE LINE */}
      <line>
        <bufferGeometry attach="geometry" {...new THREE.BufferGeometry().setFromPoints(backbonePoints)} />
        <lineBasicMaterial
          color="#70DFFF"
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
        />
      </line>

      {/* 02. TRAVELING ELECTRIC ENERGY PARTICLES */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.09}
          color="#70DFFF"
          transparent
          opacity={0.95}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* 03. LEVEL 06 CONVERGENCE BEAMS (CONVERGING INTO THE SECRET CORE) */}
      <group ref={convergenceRaysRef}>
        {convergenceBeams.map((beam, idx) => (
          <line key={idx}>
            <bufferGeometry
              attach="geometry"
              {...new THREE.BufferGeometry().setFromPoints([
                new THREE.Vector3(...beam.start),
                new THREE.Vector3(...beam.end),
              ])}
            />
            <lineBasicMaterial
              color="#287BFF"
              transparent
              opacity={0.65}
              blending={THREE.AdditiveBlending}
            />
          </line>
        ))}
      </group>
    </group>
  );
}
