"use client";

import React, { useRef, useMemo, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useChapter } from "@/lib/chapterContext";

interface NodeData {
  basePos: THREE.Vector3;
  currentPos: THREE.Vector3;
  velocity: THREE.Vector3;
  layer: number; // 1 to 5
}

export function CinematicNeuralWorld() {
  const { scrollProgress, activeStage, prefersReducedMotion } = useChapter();
  const { camera } = useThree();

  const coreNeuronRef = useRef<THREE.Mesh>(null);
  const coreGlowRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);

  // Mouse tracking
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const pulseIntensity = useRef(0.2);

  // Synapse nodes count
  const nodeCount = 75;

  // Initialize node structures
  const { nodeData, positions, velocities, colors, connectionPositions, connectionColors } = useMemo(() => {
    const nodes: NodeData[] = [];
    const pos = new Float32Array(nodeCount * 3);
    const vels = new Float32Array(nodeCount * 3);
    const cols = new Float32Array(nodeCount * 3);

    for (let i = 0; i < nodeCount; i++) {
      // Spherical distribution around center
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = 2 * Math.PI * Math.random();
      const radius = 2.5 + Math.random() * 8.0;

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = (radius * Math.sin(phi) * Math.sin(theta)) * 0.75;
      const z = radius * Math.cos(phi) * 0.6;

      const base = new THREE.Vector3(x, y, z);
      const cur = new THREE.Vector3(0, 0, 0); // start collapsed for Stage 1

      const vel = new THREE.Vector3(
        (Math.random() - 0.5) * 0.003,
        (Math.random() - 0.5) * 0.003,
        (Math.random() - 0.5) * 0.002
      );

      nodes.push({
        basePos: base,
        currentPos: cur,
        velocity: vel,
        layer: Math.floor(Math.random() * 4) + 1,
      });

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      vels[i * 3] = vel.x;
      vels[i * 3 + 1] = vel.y;
      vels[i * 3 + 2] = vel.z;

      // Cyan to violet initial colors
      cols[i * 3] = 0.22;
      cols[i * 3 + 1] = 0.74;
      cols[i * 3 + 2] = 0.98;
    }

    const maxLines = nodeCount * 5;
    const connPos = new Float32Array(maxLines * 6);
    const connCols = new Float32Array(maxLines * 6);

    return {
      nodeData: nodes,
      positions: pos,
      velocities: vels,
      colors: cols,
      connectionPositions: connPos,
      connectionColors: connCols,
    };
  }, []);

  // Listen to mouse and custom "neural-fire" events
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.targetX = (e.clientX / window.innerWidth - 0.5) * 1.8;
      mouse.current.targetY = -(e.clientY / window.innerHeight - 0.5) * 1.8;
    };

    const handleFire = () => {
      pulseIntensity.current = 1.6;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("neural-fire", handleFire);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("neural-fire", handleFire);
    };
  }, []);

  // Per-frame cinematic animation
  useFrame((state, delta) => {
    if (prefersReducedMotion) return;
    if (typeof document !== "undefined" && document.hidden) return;

    // Smooth mouse lerp
    mouse.current.x += (mouse.current.targetX - mouse.current.x) * 0.04;
    mouse.current.y += (mouse.current.targetY - mouse.current.y) * 0.04;

    // Decay pulse intensity
    pulseIntensity.current = THREE.MathUtils.lerp(pulseIntensity.current, 0.2, 0.04);

    const time = state.clock.elapsedTime;
    const p = scrollProgress; // 0.0 to 1.0

    // ==========================================
    // 1. CAMERA CHOREOGRAPHY ACROSS STAGES
    // ==========================================
    // Stage 1 (p < 0.08): [0, 0, 7.5]
    // Stage 2 (p ~ 0.15): [1.4, 0.3, 10.5]
    // Stage 3 (p ~ 0.30): [-1.8, -0.6, 9.0]
    // Stage 4 (p ~ 0.50): [0.2, 1.0, 11.0]
    // Stage 5 (p ~ 0.75): [1.2, -0.8, 9.8]
    // Stage 6 (p ~ 1.0):  [0.0, 0.0, 6.2]
    let targetCamX = 0;
    let targetCamY = 0;
    let targetCamZ = 7.5;
    let lookTargetX = 0;
    let lookTargetY = 0;

    if (p < 0.1) {
      // Stage 1: Single neuron focus
      targetCamX = 0;
      targetCamY = 0;
      targetCamZ = 7.5;
    } else if (p < 0.25) {
      // Stage 2: Hero reveal
      const t = (p - 0.1) / 0.15;
      targetCamX = THREE.MathUtils.lerp(0, 1.4, t);
      targetCamY = THREE.MathUtils.lerp(0, 0.3, t);
      targetCamZ = THREE.MathUtils.lerp(7.5, 10.5, t);
      lookTargetX = THREE.MathUtils.lerp(0, 0.4, t);
    } else if (p < 0.45) {
      // Stage 3: The Spark (About)
      const t = (p - 0.25) / 0.2;
      targetCamX = THREE.MathUtils.lerp(1.4, -1.6, t);
      targetCamY = THREE.MathUtils.lerp(0.3, -0.6, t);
      targetCamZ = THREE.MathUtils.lerp(10.5, 9.0, t);
      lookTargetX = THREE.MathUtils.lerp(0.4, -0.5, t);
    } else if (p < 0.7) {
      // Stage 4: Skills & Projects
      const t = (p - 0.45) / 0.25;
      targetCamX = THREE.MathUtils.lerp(-1.6, 0.2, t);
      targetCamY = THREE.MathUtils.lerp(-0.6, 1.0, t);
      targetCamZ = THREE.MathUtils.lerp(9.0, 11.2, t);
      lookTargetX = THREE.MathUtils.lerp(-0.5, 0.1, t);
    } else if (p < 0.88) {
      // Stage 5: AI Lab & Journey
      const t = (p - 0.7) / 0.18;
      targetCamX = THREE.MathUtils.lerp(0.2, 1.2, t);
      targetCamY = THREE.MathUtils.lerp(1.0, -0.8, t);
      targetCamZ = THREE.MathUtils.lerp(11.2, 9.8, t);
      lookTargetX = THREE.MathUtils.lerp(0.1, 0.3, t);
    } else {
      // Stage 6: Contact convergence
      const t = (p - 0.88) / 0.12;
      targetCamX = THREE.MathUtils.lerp(1.2, 0.0, t);
      targetCamY = THREE.MathUtils.lerp(-0.8, 0.0, t);
      targetCamZ = THREE.MathUtils.lerp(9.8, 6.2, t);
      lookTargetX = THREE.MathUtils.lerp(0.3, 0.0, t);
    }

    // Add subtle mouse parallax to camera target
    targetCamX += mouse.current.x * 0.4;
    targetCamY += mouse.current.y * 0.3;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.05);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.05);
    camera.lookAt(lookTargetX, lookTargetY, 0);

    // ==========================================
    // 2. CENTRAL CORE NEURON (STAGE 1 & 6)
    // ==========================================
    if (coreNeuronRef.current && coreGlowRef.current) {
      let coreScale = 1.0;
      let coreOpacity = 0.9;
      let glowScale = 1.0;

      // Stage 1 (p < 0.1): Core neuron pulses like a beating heart
      if (p < 0.1) {
        const pulse = 1.0 + Math.sin(time * 3.5) * 0.22;
        coreScale = 1.4 * pulse;
        glowScale = 2.4 * pulse;
        coreOpacity = 0.95;
      } else if (p > 0.85) {
        // Stage 6 (p > 0.85): Convergence finale - core glows intensely with warm gold
        const conv = (p - 0.85) / 0.15;
        const pulse = 1.0 + Math.sin(time * 5.0) * 0.3;
        coreScale = THREE.MathUtils.lerp(0.8, 2.2, conv) * pulse;
        glowScale = THREE.MathUtils.lerp(1.2, 3.8, conv) * pulse;
        coreOpacity = 1.0;
      } else {
        // Intermediary stages: core remains an active central hub
        coreScale = 0.75 + Math.sin(time * 2.0) * 0.1;
        glowScale = 1.6;
        coreOpacity = 0.6;
      }

      coreNeuronRef.current.scale.setScalar(coreScale);
      coreGlowRef.current.scale.setScalar(glowScale);

      // Color transition: Cyan/Violet to Warm Gold in Stage 6
      const mat = coreNeuronRef.current.material as THREE.MeshBasicMaterial;
      const glowMat = coreGlowRef.current.material as THREE.MeshBasicMaterial;

      if (p > 0.82) {
        const goldT = (p - 0.82) / 0.18;
        mat.color.lerp(new THREE.Color("#fbbf24"), goldT);
        glowMat.color.lerp(new THREE.Color("#f59e0b"), goldT);
      } else {
        mat.color.lerp(new THREE.Color("#38bdf8"), 0.05);
        glowMat.color.lerp(new THREE.Color("#818cf8"), 0.05);
      }
    }

    // ==========================================
    // 3. SYNAPSE NODES EVOLUTION
    // ==========================================
    if (!pointsRef.current || !linesRef.current) return;

    const pointsGeom = pointsRef.current.geometry;
    const posAttr = pointsGeom.attributes.position as THREE.BufferAttribute;
    const colAttr = pointsGeom.attributes.color as THREE.BufferAttribute;
    const pArr = posAttr.array as Float32Array;
    const cArr = colAttr.array as Float32Array;

    const linesGeom = linesRef.current.geometry;
    const linePosAttr = linesGeom.attributes.position as THREE.BufferAttribute;
    const lineColAttr = linesGeom.attributes.color as THREE.BufferAttribute;
    const lpArr = linePosAttr.array as Float32Array;
    const lcArr = lineColAttr.array as Float32Array;

    // Expansion factor:
    // Stage 1 (p < 0.08): 0.0 (all nodes collapsed at center)
    // Stage 2 (p 0.08 - 0.25): 0.1 to 0.7
    // Stage 3-5 (p 0.25 - 0.85): 0.7 to 1.15
    // Stage 6 (p > 0.85): contracts back towards center (1.15 -> 0.05)
    let expansion = 0.0;
    if (p < 0.08) {
      expansion = 0.02;
    } else if (p < 0.25) {
      expansion = THREE.MathUtils.lerp(0.02, 0.7, (p - 0.08) / 0.17);
    } else if (p < 0.85) {
      expansion = THREE.MathUtils.lerp(0.7, 1.15, (p - 0.25) / 0.6);
    } else {
      // Stage 6 convergence!
      expansion = THREE.MathUtils.lerp(1.15, 0.05, (p - 0.85) / 0.15);
    }

    // Color theme interpolation
    const isGoldEra = p > 0.82;
    const goldFactor = isGoldEra ? (p - 0.82) / 0.18 : 0;

    for (let i = 0; i < nodeCount; i++) {
      const node = nodeData[i];

      // Subtle orbital motion
      const angle = time * 0.08 * (node.layer % 2 === 0 ? 1 : -1) + i;
      const ox = Math.cos(angle) * 0.25;
      const oy = Math.sin(angle) * 0.25;

      const tx = (node.basePos.x + ox) * expansion;
      const ty = (node.basePos.y + oy) * expansion;
      const tz = node.basePos.z * expansion;

      node.currentPos.x = THREE.MathUtils.lerp(node.currentPos.x, tx, 0.08);
      node.currentPos.y = THREE.MathUtils.lerp(node.currentPos.y, ty, 0.08);
      node.currentPos.z = THREE.MathUtils.lerp(node.currentPos.z, tz, 0.08);

      pArr[i * 3] = node.currentPos.x;
      pArr[i * 3 + 1] = node.currentPos.y;
      pArr[i * 3 + 2] = node.currentPos.z;

      // Node colors
      if (isGoldEra) {
        cArr[i * 3] = THREE.MathUtils.lerp(0.22, 0.98, goldFactor);
        cArr[i * 3 + 1] = THREE.MathUtils.lerp(0.74, 0.75, goldFactor);
        cArr[i * 3 + 2] = THREE.MathUtils.lerp(0.98, 0.14, goldFactor);
      } else {
        const pulseWave = Math.sin(time * 2.0 + i) * 0.2;
        cArr[i * 3] = 0.22 + pulseWave;
        cArr[i * 3 + 1] = 0.74;
        cArr[i * 3 + 2] = 0.98;
      }
    }
    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;

    // ==========================================
    // 4. CONNECTIONS & SYNAPSE FIRING
    // ==========================================
    let lineIdx = 0;
    // Connection threshold adjusts with expansion
    const distThreshold = 3.4 * (expansion > 0.3 ? 1.0 : expansion * 2.5);

    if (expansion > 0.05) {
      for (let i = 0; i < nodeCount; i++) {
        for (let j = i + 1; j < nodeCount; j++) {
          const dx = pArr[i * 3] - pArr[j * 3];
          const dy = pArr[i * 3 + 1] - pArr[j * 3 + 1];
          const dz = pArr[i * 3 + 2] - pArr[j * 3 + 2];
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist < distThreshold && lineIdx < lpArr.length - 6) {
            lpArr[lineIdx] = pArr[i * 3];
            lpArr[lineIdx + 1] = pArr[i * 3 + 1];
            lpArr[lineIdx + 2] = pArr[i * 3 + 2];

            lpArr[lineIdx + 3] = pArr[j * 3];
            lpArr[lineIdx + 4] = pArr[j * 3 + 1];
            lpArr[lineIdx + 5] = pArr[j * 3 + 2];

            const alpha = Math.max(0, (1 - dist / distThreshold) * pulseIntensity.current * (expansion > 0.2 ? 1 : expansion));

            if (isGoldEra) {
              lcArr[lineIdx] = 0.98 * alpha;
              lcArr[lineIdx + 1] = 0.75 * alpha;
              lcArr[lineIdx + 2] = 0.15 * alpha;
              lcArr[lineIdx + 3] = 0.95 * alpha;
              lcArr[lineIdx + 4] = 0.65 * alpha;
              lcArr[lineIdx + 5] = 0.1 * alpha;
            } else {
              lcArr[lineIdx] = 0.15 * alpha;
              lcArr[lineIdx + 1] = 0.75 * alpha;
              lcArr[lineIdx + 2] = 0.95 * alpha;
              lcArr[lineIdx + 3] = 0.65 * alpha;
              lcArr[lineIdx + 4] = 0.35 * alpha;
              lcArr[lineIdx + 5] = 0.98 * alpha;
            }

            lineIdx += 6;
          }
        }
      }
    }

    // Zero out remaining inactive connection vertices
    for (let k = lineIdx; k < lpArr.length; k++) {
      lpArr[k] = 0;
      lcArr[k] = 0;
    }

    linePosAttr.needsUpdate = true;
    lineColAttr.needsUpdate = true;
  });

  return (
    <group>
      {/* 1. Core Primary Neuron (Beats in Stage 1 & Converges in Stage 6) */}
      <mesh ref={coreNeuronRef} position={[0, 0, 0]}>
        <sphereGeometry args={[0.22, 24, 24]} />
        <meshBasicMaterial color="#38bdf8" />
      </mesh>

      {/* Core Halo Glow */}
      <mesh ref={coreGlowRef} position={[0, 0, 0]}>
        <sphereGeometry args={[0.45, 16, 16]} />
        <meshBasicMaterial
          color="#818cf8"
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* 2. Synaptic Nodes Point Cloud */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={nodeCount}
            array={positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={nodeCount}
            array={colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.15}
          vertexColors
          transparent
          opacity={0.9}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* 3. Dynamic Synapse Connections */}
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={connectionPositions.length / 3}
            array={connectionPositions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={connectionColors.length / 3}
            array={connectionColors}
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
