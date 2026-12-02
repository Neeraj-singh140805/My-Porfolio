"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * AMBIENT SPACE DUST & FLOATING MICRO-DEBRIS
 * Creates floating cosmic dust motes and micro-sparks throughout the continuous 3D world (Z = +30 to -230).
 * Catches volumetric light beams and provides crucial motion parallax cues as the camera travels.
 */
export function AmbientSpaceDust() {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, meta, count } = useMemo(() => {
    const pCount = 360;
    const pos = new Float32Array(pCount * 3);
    const m: Array<{
      baseX: number;
      baseY: number;
      baseZ: number;
      speedX: number;
      speedY: number;
      phase: number;
    }> = [];

    for (let i = 0; i < pCount; i++) {
      const x = (Math.random() - 0.5) * 26;
      const y = (Math.random() - 0.5) * 14 + 1.5;
      const z = 28 - Math.random() * 260; // Spans Z = +28 to -232

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      m.push({
        baseX: x,
        baseY: y,
        baseZ: z,
        speedX: 0.05 + Math.random() * 0.1,
        speedY: 0.04 + Math.random() * 0.08,
        phase: Math.random() * Math.PI * 2,
      });
    }

    return { positions: pos, meta: m, count: pCount };
  }, []);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    const time = clock.getElapsedTime();
    const posAttr = pointsRef.current.geometry.attributes.position.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const item = meta[i];
      // Gentle organic Brownian drift
      posAttr[i * 3] = item.baseX + Math.sin(time * item.speedX + item.phase) * 0.35;
      posAttr[i * 3 + 1] = item.baseY + Math.cos(time * item.speedY + item.phase) * 0.3;
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.11}
        color="#AEB4BC"
        transparent
        opacity={0.55}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
