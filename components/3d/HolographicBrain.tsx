"use client";

import React, { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function BrainMesh({ mousePos }: { mousePos: { x: number; y: number } }) {
  const brainGroup = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Group>(null);
  const coreLightRef = useRef<THREE.PointLight>(null);

  // Generate procedural dual-hemisphere brain point cloud & connecting synapses
  const { nodePositions, nodeColors, lineSegments } = useMemo(() => {
    const count = 380;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const nodes: THREE.Vector3[] = [];

    const cBlue = new THREE.Color("#287BFF");
    const cIce = new THREE.Color("#70DFFF");
    const cWhite = new THREE.Color("#FFFFFF");

    for (let i = 0; i < count; i++) {
      // Create two distinct hemispheres (left & right)
      const isLeft = i % 2 === 0;
      const hemisphereSign = isLeft ? -1 : 1;

      // Brain parametric profile (ovoid with temporal and frontal lobes)
      const u = Math.random() * Math.PI * 2;
      const v = (Math.random() - 0.5) * Math.PI;

      const rX = 1.35 * Math.cos(v) * Math.cos(u) * 0.75 + hemisphereSign * 0.45;
      const rY = 1.1 * Math.sin(v) + Math.cos(u * 2) * 0.15;
      const rZ = 1.55 * Math.cos(v) * Math.sin(u) * 0.85;

      const vec = new THREE.Vector3(rX, rY, rZ);
      nodes.push(vec);

      positions[i * 3] = rX;
      positions[i * 3 + 1] = rY;
      positions[i * 3 + 2] = rZ;

      const mix = Math.random();
      const col = mix < 0.5 ? cBlue : mix < 0.85 ? cIce : cWhite;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    // Connect close nodes to form synaptic fiber lattice
    const lineIndices: number[] = [];
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dist = nodes[i].distanceTo(nodes[j]);
        if (dist < 0.45 && lineIndices.length < 900) {
          lineIndices.push(nodes[i].x, nodes[i].y, nodes[i].z);
          lineIndices.push(nodes[j].x, nodes[j].y, nodes[j].z);
        }
      }
    }

    return {
      nodePositions: positions,
      nodeColors: colors,
      lineSegments: new Float32Array(lineIndices),
    };
  }, []);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    if (brainGroup.current) {
      // Gentle floating and mouse rotation
      brainGroup.current.rotation.y = THREE.MathUtils.lerp(
        brainGroup.current.rotation.y,
        mousePos.x * 0.5 + time * 0.12,
        0.04
      );
      brainGroup.current.rotation.x = THREE.MathUtils.lerp(
        brainGroup.current.rotation.x,
        -mousePos.y * 0.35 + Math.sin(time * 0.8) * 0.05,
        0.04
      );
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.25;
      ringRef.current.rotation.x = Math.PI * 0.45 + Math.sin(time * 0.5) * 0.08;
    }

    if (coreLightRef.current) {
      coreLightRef.current.intensity = 14 + Math.sin(time * 3.5) * 5;
    }
  });

  return (
    <group position={[0, 0.2, 0]}>
      {/* 01. HOLOGRAPHIC DUAL-HEMISPHERE BRAIN GROUP */}
      <group ref={brainGroup}>
        {/* Synaptic Lattice Lines */}
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[lineSegments, 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color="#287BFF"
            transparent
            opacity={0.35}
            blending={THREE.AdditiveBlending}
          />
        </lineSegments>

        {/* Neural Nodes (Point Cloud) */}
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[nodePositions, 3]}
            />
            <bufferAttribute
              attach="attributes-color"
              args={[nodeColors, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.065}
            vertexColors
            transparent
            opacity={0.9}
            blending={THREE.AdditiveBlending}
          />
        </points>

        {/* Central Core Illumination */}
        <pointLight
          ref={coreLightRef}
          position={[0, 0, 0]}
          color="#287BFF"
          distance={8}
          intensity={16}
        />
        <pointLight position={[0, 0.4, 0.5]} color="#70DFFF" distance={6} intensity={10} />
      </group>

      {/* 02. HOLOGRAPHIC ORBITAL RING */}
      <group ref={ringRef} position={[0, -0.1, 0]}>
        <mesh>
          <torusGeometry args={[2.2, 0.02, 16, 64]} />
          <meshBasicMaterial color="#70DFFF" />
        </mesh>
      </group>

      {/* 03. ILLUMINATED CYLINDRICAL PEDESTAL BASE */}
      <group position={[0, -1.8, 0]}>
        {/* Base Cylinder */}
        <mesh>
          <cylinderGeometry args={[2.1, 2.3, 0.35, 48]} />
          <meshStandardMaterial
            color="#0A0D12"
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
        {/* Glowing Rim */}
        <mesh position={[0, 0.18, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.9, 2.05, 48]} />
          <meshBasicMaterial color="#287BFF" side={THREE.DoubleSide} />
        </mesh>
        {/* Upward Spotlight from Pedestal */}
        <spotLight
          position={[0, 0.2, 0]}
          target-position={[0, 1.5, 0]}
          color="#287BFF"
          intensity={15}
          angle={0.7}
          penumbra={0.6}
          distance={6}
        />
      </group>
    </group>
  );
}

export function HolographicBrain() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-56 h-56 rounded-full bg-blue-600/15 blur-3xl animate-pulse" />
      </div>
    );
  }

  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [0, 0, 6.2], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={Math.min(typeof window !== "undefined" ? window.devicePixelRatio : 1, 2)}
        className="w-full h-full"
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[4, 5, 4]} color="#70DFFF" intensity={12} distance={14} />
        <pointLight position={[-4, -3, 3]} color="#287BFF" intensity={10} distance={14} />

        <BrainMesh mousePos={mousePos} />
      </Canvas>

      {/* Cinematic Depth Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, transparent 35%, #050608 90%)",
        }}
      />
    </div>
  );
}
