"use client";

import React, { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

function RibbonMesh({ mousePos }: { mousePos: { x: number; y: number } }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshPhysicalMaterial>(null);

  // Generate a smooth Mobius / TorusKnot parametric curve geometry
  const geometry = useMemo(() => {
    return new THREE.TorusKnotGeometry(2.2, 0.55, 180, 32, 2, 3);
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // Smooth inertia target rotation based on normalized mouse coords
    const targetX = mousePos.y * 0.45;
    const targetY = mousePos.x * 0.65;

    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      targetX + state.clock.getElapsedTime() * 0.12,
      0.04
    );
    meshRef.current.rotation.y = THREE.MathUtils.lerp(
      meshRef.current.rotation.y,
      targetY + state.clock.getElapsedTime() * 0.18,
      0.04
    );

    // Subtle breathing pulse
    const scale = 1 + Math.sin(state.clock.getElapsedTime() * 0.8) * 0.03;
    meshRef.current.scale.set(scale, scale, scale);
  });

  return (
    <mesh ref={meshRef} geometry={geometry} position={[0, 0, 0]}>
      <meshPhysicalMaterial
        ref={materialRef}
        color="#0a192f"
        emissive="#0d3b66"
        emissiveIntensity={0.35}
        roughness={0.15}
        metalness={0.92}
        clearcoat={1.0}
        clearcoatRoughness={0.1}
        reflectivity={0.9}
        wireframe={false}
      />
    </mesh>
  );
}

function FloatingCoreNodes() {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const count = 120;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const c1 = new THREE.Color("#287BFF");
    const c2 = new THREE.Color("#70E7FF");

    for (let i = 0; i < count; i++) {
      const radius = 2.8 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);

      const mixed = Math.random() > 0.5 ? c1 : c2;
      col[i * 3] = mixed.r;
      col[i * 3 + 1] = mixed.g;
      col[i * 3 + 2] = mixed.b;
    }

    return [pos, col];
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        vertexColors
        transparent
        opacity={0.65}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export function KineticRibbon() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse between -1 and 1
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  if (!mounted) {
    return (
      <div className="absolute inset-0 bg-[#05070B] flex items-center justify-center">
        <div className="w-64 h-64 rounded-full bg-gradient-to-tr from-blue-900/20 to-cyan-500/10 blur-3xl" />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        className="w-full h-full"
      >
        <ambientLight intensity={0.6} />
        {/* Key electric blue light */}
        <pointLight position={[6, 5, 5]} intensity={14} color="#48B4FF" distance={18} />
        {/* Soft cyan rim light */}
        <pointLight position={[-6, -4, -4]} intensity={10} color="#70E7FF" distance={18} />
        {/* Deep ambient fill */}
        <directionalLight position={[0, -5, 2]} intensity={1.5} color="#05070B" />

        <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.4}>
          <RibbonMesh mousePos={mousePos} />
          <FloatingCoreNodes />
        </Float>
      </Canvas>

      {/* Vignette & cinematic depth gradient overlay */}
      <div className="absolute inset-0 bg-radial-gradient pointer-events-none" 
        style={{
          background: "radial-gradient(circle at center, transparent 35%, #05070B 90%)"
        }}
      />
    </div>
  );
}
