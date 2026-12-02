"use client";

import React, { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface NeuralNodeNetworkProps {
  nodeCount?: number;
}

export function NeuralNodeNetwork({ nodeCount = 65 }: NeuralNodeNetworkProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);

  // Synapse pulse state
  const pulseIntensity = useRef(0.2);
  const mousePos = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  // Generate randomized 3D neural node positions
  const { positions, velocities, connections } = useMemo(() => {
    const pos = new Float32Array(nodeCount * 3);
    const vel = new Float32Array(nodeCount * 3);

    for (let i = 0; i < nodeCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8;

      vel[i * 3] = (Math.random() - 0.5) * 0.005;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.005;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.003;
    }

    // Allocate line pairs for connections within threshold
    const maxConnections = nodeCount * 4;
    const connPos = new Float32Array(maxConnections * 6);
    const connColors = new Float32Array(maxConnections * 6);

    return { positions: pos, velocities: vel, connections: { pos: connPos, colors: connColors } };
  }, [nodeCount]);

  // Listen to mouse, scroll, and custom "neural-fire" events
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current.targetX = (e.clientX / window.innerWidth - 0.5) * 1.5;
      mousePos.current.targetY = -(e.clientY / window.innerHeight - 0.5) * 1.5;
    };

    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const delta = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;
      pulseIntensity.current = Math.min(pulseIntensity.current + delta * 0.003, 1.2);
    };

    const handleFire = () => {
      pulseIntensity.current = 1.5;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("neural-fire", handleFire);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("neural-fire", handleFire);
    };
  }, []);

  // Frame animation loop
  useFrame((state, delta) => {
    // Smooth lerp mouse
    mousePos.current.x += (mousePos.current.targetX - mousePos.current.x) * 0.05;
    mousePos.current.y += (mousePos.current.targetY - mousePos.current.y) * 0.05;

    // Decay pulse intensity back to base level
    pulseIntensity.current = THREE.MathUtils.lerp(pulseIntensity.current, 0.25, 0.04);

    if (!pointsRef.current || !linesRef.current) return;

    const positionsAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const linePosAttr = linesRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const lineColAttr = linesRef.current.geometry.attributes.color as THREE.BufferAttribute;

    const posArray = positionsAttr.array as Float32Array;
    const linePosArray = linePosAttr.array as Float32Array;
    const lineColArray = lineColAttr.array as Float32Array;

    // 1. Move nodes slightly
    for (let i = 0; i < nodeCount; i++) {
      posArray[i * 3] += velocities[i * 3];
      posArray[i * 3 + 1] += velocities[i * 3 + 1];
      posArray[i * 3 + 2] += velocities[i * 3 + 2];

      // Boundary bounce
      if (Math.abs(posArray[i * 3]) > 9) velocities[i * 3] *= -1;
      if (Math.abs(posArray[i * 3 + 1]) > 7) velocities[i * 3 + 1] *= -1;
      if (Math.abs(posArray[i * 3 + 2]) > 5) velocities[i * 3 + 2] *= -1;
    }
    positionsAttr.needsUpdate = true;

    // 2. Connect nearest neighbors
    let lineIdx = 0;
    const connectionDistThreshold = 3.6;

    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dx = posArray[i * 3] - posArray[j * 3];
        const dy = posArray[i * 3 + 1] - posArray[j * 3 + 1];
        const dz = posArray[i * 3 + 2] - posArray[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < connectionDistThreshold && lineIdx < connections.pos.length - 6) {
          // Point A
          linePosArray[lineIdx] = posArray[i * 3];
          linePosArray[lineIdx + 1] = posArray[i * 3 + 1];
          linePosArray[lineIdx + 2] = posArray[i * 3 + 2];

          // Point B
          linePosArray[lineIdx + 3] = posArray[j * 3];
          linePosArray[lineIdx + 4] = posArray[j * 3 + 1];
          linePosArray[lineIdx + 5] = posArray[j * 3 + 2];

          const alpha = (1 - dist / connectionDistThreshold) * pulseIntensity.current;

          // Electric blue to violet gradient pulse
          lineColArray[lineIdx] = 0.22 * alpha; // R
          lineColArray[lineIdx + 1] = 0.74 * alpha; // G
          lineColArray[lineIdx + 2] = 0.98 * alpha; // B

          lineColArray[lineIdx + 3] = 0.65 * alpha; // R
          lineColArray[lineIdx + 4] = 0.33 * alpha; // G
          lineColArray[lineIdx + 5] = 0.98 * alpha; // B

          lineIdx += 6;
        }
      }
    }

    // Zero out unused connections
    for (let k = lineIdx; k < linePosArray.length; k++) {
      linePosArray[k] = 0;
      lineColArray[k] = 0;
    }

    linePosAttr.needsUpdate = true;
    lineColAttr.needsUpdate = true;

    // Parallax scene rotation
    pointsRef.current.rotation.y = mousePos.current.x * 0.2 + state.clock.elapsedTime * 0.03;
    pointsRef.current.rotation.x = mousePos.current.y * 0.15;
    linesRef.current.rotation.y = pointsRef.current.rotation.y;
    linesRef.current.rotation.x = pointsRef.current.rotation.x;
  });

  return (
    <group>
      {/* Neural Synapse Nodes */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={nodeCount}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.16}
          color="#38bdf8"
          transparent
          opacity={0.85}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Synapse Connection Lines */}
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={connections.pos.length / 3}
            array={connections.pos}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={connections.colors.length / 3}
            array={connections.colors}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
          linewidth={1}
        />
      </lineSegments>
    </group>
  );
}
