"use client";

import React, { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

function OrbitalRingsMesh({ mousePos }: { mousePos: { x: number; y: number } }) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Group>(null);
  const ring2Ref = useRef<THREE.Group>(null);
  const ring3Ref = useRef<THREE.Group>(null);

  // Floating space fragments / dark rock geometry
  const rockFragments = useMemo(() => {
    const items: Array<{
      pos: [number, number, number];
      rot: [number, number, number];
      scale: number;
    }> = [];
    const count = 18;
    for (let i = 0; i < count; i++) {
      const radius = 3.2 + Math.random() * 2.8;
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4;
      const y = (Math.random() - 0.5) * 3.5;
      items.push({
        pos: [Math.cos(angle) * radius, y, Math.sin(angle) * radius],
        rot: [Math.random() * Math.PI, Math.random() * Math.PI, 0],
        scale: 0.15 + Math.random() * 0.35,
      });
    }
    return items;
  }, []);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    if (groupRef.current) {
      // Damped pointer parallax
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mousePos.x * 0.4 + time * 0.05,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -mousePos.y * 0.3,
        0.04
      );
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.22;
      ring1Ref.current.rotation.y = Math.sin(time * 0.4) * 0.1;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.18;
      ring2Ref.current.rotation.x = Math.cos(time * 0.5) * 0.15;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.y += delta * 0.14;
    }
  });

  return (
    <group ref={groupRef} position={[0.5, 0, 0]}>
      {/* RING 01: Large Tilted Outer Chrome Ring with Intense Electric Blue Glow */}
      <group ref={ring1Ref} rotation={[Math.PI * 0.28, Math.PI * 0.15, 0]}>
        {/* Main Polished Chrome Body */}
        <mesh>
          <torusGeometry args={[2.5, 0.14, 24, 80]} />
          <meshPhysicalMaterial
            color="#D8E2EC"
            metalness={0.98}
            roughness={0.1}
            clearcoat={1.0}
            clearcoatRoughness={0.08}
            reflectivity={1.0}
          />
        </mesh>
        {/* Glowing Electric Blue Inner Emissive Band */}
        <mesh position={[0, 0, 0.02]}>
          <torusGeometry args={[2.5, 0.035, 12, 80]} />
          <meshBasicMaterial color="#287BFF" />
        </mesh>
        {/* Ice Blue Laser Edge Highlight */}
        <mesh position={[0, 0, -0.02]}>
          <torusGeometry args={[2.62, 0.012, 8, 80]} />
          <meshBasicMaterial color="#70DFFF" />
        </mesh>
      </group>

      {/* RING 02: Interlocking Mid-Size Ring with Counter-Angle */}
      <group ref={ring2Ref} rotation={[-Math.PI * 0.32, -Math.PI * 0.2, 0]}>
        <mesh>
          <torusGeometry args={[2.05, 0.12, 20, 64]} />
          <meshPhysicalMaterial
            color="#C7D0DA"
            metalness={0.95}
            roughness={0.12}
            clearcoat={1.0}
            reflectivity={0.95}
          />
        </mesh>
        <mesh position={[0, 0, 0.015]}>
          <torusGeometry args={[2.05, 0.03, 10, 64]} />
          <meshBasicMaterial color="#287BFF" />
        </mesh>
      </group>

      {/* RING 03: Vertical Core Stabilizer Ring */}
      <group ref={ring3Ref} rotation={[0, Math.PI * 0.45, Math.PI * 0.1]}>
        <mesh>
          <torusGeometry args={[1.5, 0.09, 16, 48]} />
          <meshStandardMaterial
            color="#111720"
            metalness={0.9}
            roughness={0.25}
          />
        </mesh>
        <mesh>
          <torusGeometry args={[1.5, 0.02, 8, 48]} />
          <meshBasicMaterial color="#70DFFF" />
        </mesh>
      </group>

      {/* Central Blue Volumetric Energy Singularity Light */}
      <pointLight position={[0, 0, 0]} color="#287BFF" intensity={18} distance={8} />
      <pointLight position={[0, 0, 1]} color="#70DFFF" intensity={10} distance={5} />

      {/* Floating Dark Asteroid & Rock Fragments */}
      {rockFragments.map((frag, idx) => (
        <mesh key={idx} position={frag.pos} rotation={frag.rot} scale={frag.scale}>
          <dodecahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#0A0D12"
            roughness={0.85}
            metalness={0.2}
          />
        </mesh>
      ))}

      {/* Ambient Blue Particle Sparkles */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[
              new Float32Array(
                Array.from({ length: 90 * 3 }, () => (Math.random() - 0.5) * 8)
              ),
              3,
            ]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.04}
          color="#70DFFF"
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

export function HeroOrbitalRings() {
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
      <div className="absolute inset-0 bg-[#050608] flex items-center justify-center">
        <div className="w-64 h-64 rounded-full bg-blue-600/15 blur-3xl animate-pulse" />
      </div>
    );
  }

  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [0, 0, 7.5], fov: 46 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={Math.min(typeof window !== "undefined" ? window.devicePixelRatio : 1, 2)}
        className="w-full h-full"
      >
        <ambientLight intensity={0.5} />
        {/* Main Blue Rim Spotlight */}
        <spotLight
          position={[5, 6, 7]}
          angle={0.6}
          penumbra={0.7}
          intensity={20}
          color="#287BFF"
          distance={18}
        />
        {/* Ice Blue Backlight Glint */}
        <pointLight position={[-6, -4, 3]} intensity={12} color="#70DFFF" distance={16} />
        {/* Deep Specular White Highlight */}
        <directionalLight position={[0, 5, 4]} intensity={2.2} color="#F4F7FB" />

        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
          <OrbitalRingsMesh mousePos={mousePos} />
        </Float>
      </Canvas>

      {/* Cinematic Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 65% 50%, transparent 25%, #050608 85%)",
        }}
      />
    </div>
  );
}
