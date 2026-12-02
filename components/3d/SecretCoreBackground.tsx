"use client";

import React, { useRef, useMemo, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * THE SECRET CORE — Sophisticated Continuously Animated Mechanical Energy Core Background
 * - Central mysterious mechanical structure with faceted armor plates and pulsing crystalline heart
 * - Multiple independently rotating mirror-chrome and titanium gimbal rings
 * - Segmented mechanical brackets, iris blades, and hydraulic rods
 * - Subtle electric-blue energy stream circulating through orbital conduits
 * - Coordinated mechanical satellites revolving in calibrated orbits
 * - Responsive to mouse parallax and vertical page scroll
 * - Realistic metallic materials, physical reflections, and deep black atmospheric environment
 */

export function SecretCoreBackground() {
  const coreGroupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Group>(null);
  const ring2Ref = useRef<THREE.Group>(null);
  const ring3Ref = useRef<THREE.Group>(null);
  const ring4Ref = useRef<THREE.Group>(null);
  const crystalCoreRef = useRef<THREE.Group>(null);
  const coreLightRef = useRef<THREE.PointLight>(null);
  const irisBladesRef = useRef<THREE.Group>(null);
  const energyPointsRef = useRef<THREE.Points>(null);
  const satellitesGroupRef = useRef<THREE.Group>(null);

  const { camera } = useThree();

  // Mouse parallax tracking
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  // Scroll depth tracking
  const scrollRatio = useRef(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.targetY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollRatio.current = Math.min(Math.max(scrollY / maxScroll, 0), 1);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // 1. Closed 3D Orbital Spline Conduits for the Electric-Blue Energy Stream
  const { energySplines, particleData } = useMemo(() => {
    // 3 interlocking orbital pathways
    const spline1 = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(0, 2.8, 0),
        new THREE.Vector3(2.5, 1.6, 1.4),
        new THREE.Vector3(3.4, 0, 0),
        new THREE.Vector3(2.2, -1.8, -1.5),
        new THREE.Vector3(0, -2.8, 0),
        new THREE.Vector3(-2.2, -1.8, 1.5),
        new THREE.Vector3(-3.4, 0, 0),
        new THREE.Vector3(-2.5, 1.6, -1.4),
      ],
      true
    );

    const spline2 = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(0, 0, 3.8),
        new THREE.Vector3(2.2, 2.0, 1.6),
        new THREE.Vector3(3.8, 0, 0),
        new THREE.Vector3(1.8, -2.2, -1.8),
        new THREE.Vector3(0, 0, -3.8),
        new THREE.Vector3(-2.2, -2.0, -1.6),
        new THREE.Vector3(-3.8, 0, 0),
        new THREE.Vector3(-1.8, 2.2, 1.8),
      ],
      true
    );

    const spline3 = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(4.8, 0, 0),
        new THREE.Vector3(3.0, 2.6, -1.2),
        new THREE.Vector3(0, 4.4, 0),
        new THREE.Vector3(-3.0, 2.6, 1.2),
        new THREE.Vector3(-4.8, 0, 0),
        new THREE.Vector3(-3.0, -2.6, -1.2),
        new THREE.Vector3(0, -4.4, 0),
        new THREE.Vector3(3.0, -2.6, 1.2),
      ],
      true
    );

    const splines = [spline1, spline2, spline3];
    const count = 78;
    const positions = new Float32Array(count * 3);
    const meta: Array<{ splineIdx: number; t: number; speed: number; seed: number }> = [];

    for (let i = 0; i < count; i++) {
      const sIdx = i % 3;
      const t = Math.random();
      const speed = 0.045 + (i % 5) * 0.012;
      const seed = Math.random() * Math.PI * 2;
      meta.push({ splineIdx: sIdx, t, speed, seed });
    }

    return { energySplines: splines, particleData: { positions, meta, count } };
  }, []);

  // 2. Coordinated Mechanical Satellites (Calibrated Orbital Components)
  const satellites = useMemo(() => {
    return [
      { radius: 3.2, speed: 0.38, tilt: [0.3, 0.2, 0.4] as [number, number, number], size: [0.18, 0.12, 0.28] as [number, number, number] },
      { radius: 4.2, speed: -0.28, tilt: [-0.4, 0.5, 0.2] as [number, number, number], size: [0.22, 0.14, 0.22] as [number, number, number] },
      { radius: 5.1, speed: 0.22, tilt: [0.6, -0.3, 0.5] as [number, number, number], size: [0.16, 0.18, 0.24] as [number, number, number] },
      { radius: 6.0, speed: -0.16, tilt: [0.1, 0.7, -0.3] as [number, number, number], size: [0.24, 0.15, 0.32] as [number, number, number] },
    ];
  }, []);

  // 3. Ring Perimeter Mechanical Brackets
  const ring1Brackets = useMemo(() => {
    return Array.from({ length: 8 }).map((_, i) => (i / 8) * Math.PI * 2);
  }, []);

  const ring2Brackets = useMemo(() => {
    return Array.from({ length: 12 }).map((_, i) => (i / 12) * Math.PI * 2);
  }, []);

  const ring3Brackets = useMemo(() => {
    return Array.from({ length: 16 }).map((_, i) => (i / 16) * Math.PI * 2);
  }, []);

  // Coordinated Continuous Mechanical Motion Loop
  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();

    // Smooth mouse lerping
    mouse.current.x = THREE.MathUtils.lerp(mouse.current.x, mouse.current.targetX, 0.05);
    mouse.current.y = THREE.MathUtils.lerp(mouse.current.y, mouse.current.targetY, 0.05);

    // Dynamic Camera Tracking with Vertical Scroll and Mouse Parallax
    // The core quietly operates behind the portfolio sections
    const targetCamY = 1.2 - scrollRatio.current * 4.5;
    const targetCamZ = 13.5 + scrollRatio.current * 4.0;
    const targetCamRotX = -0.06 + scrollRatio.current * 0.18;

    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.045);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.045);
    camera.rotation.x = THREE.MathUtils.lerp(camera.rotation.x, targetCamRotX, 0.045);

    // Parallax on the entire core group
    if (coreGroupRef.current) {
      coreGroupRef.current.rotation.y = mouse.current.x * 0.15 + Math.sin(time * 0.08) * 0.04;
      coreGroupRef.current.rotation.x = -mouse.current.y * 0.12 + Math.cos(time * 0.07) * 0.03;
      coreGroupRef.current.position.y = Math.sin(time * 0.4) * 0.12;
    }

    // 01. Ring 1 Rotation (Inner Mirror-Chrome Gimbal)
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = time * 0.32;
      ring1Ref.current.rotation.y = Math.sin(time * 0.15) * 0.12;
    }

    // 02. Ring 2 Rotation (Mid Polished Steel Gyro)
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -time * 0.25;
      ring2Ref.current.rotation.x = -0.4 + Math.cos(time * 0.18) * 0.1;
    }

    // 03. Ring 3 Rotation (Outer Caliper Ring)
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = time * 0.18;
      ring3Ref.current.rotation.z = 0.35 + Math.sin(time * 0.12) * 0.08;
    }

    // 04. Ring 4 Rotation (Equatorial Horizon Ring)
    if (ring4Ref.current) {
      ring4Ref.current.rotation.z = -time * 0.11;
    }

    // 05. Central Crystalline Singularity Heart Breathing Pulse
    if (crystalCoreRef.current) {
      const pulse = 1.0 + Math.sin(time * 2.2) * 0.055;
      crystalCoreRef.current.scale.set(pulse, pulse, pulse);
      crystalCoreRef.current.rotation.y = time * 0.4;
      crystalCoreRef.current.rotation.x = time * 0.25;
    }

    // 06. Central Core Light Pulse
    if (coreLightRef.current) {
      coreLightRef.current.intensity = 18 + Math.sin(time * 2.2) * 8;
    }

    // 07. Iris Blades Coordinated Mechanical Motion
    if (irisBladesRef.current) {
      const aperture = Math.sin(time * 0.9) * 0.12;
      irisBladesRef.current.children.forEach((child, idx) => {
        child.rotation.z = idx * (Math.PI / 4) + aperture;
      });
    }

    // 08. Circulating Electric-Blue Energy Stream Particles
    if (energyPointsRef.current) {
      const posArray = energyPointsRef.current.geometry.attributes.position.array as Float32Array;
      const { meta } = particleData;

      for (let i = 0; i < particleData.count; i++) {
        const item = meta[i];
        item.t = (item.t + item.speed * 0.008) % 1.0;
        const curve = energySplines[item.splineIdx];
        const pt = curve.getPointAt(item.t);

        // Subtle spiral jitter around the spline backbone
        const spiralX = Math.sin(time * 3.5 + item.seed) * 0.06;
        const spiralY = Math.cos(time * 3.5 + item.seed) * 0.06;

        posArray[i * 3] = pt.x + spiralX;
        posArray[i * 3 + 1] = pt.y + spiralY;
        posArray[i * 3 + 2] = pt.z;
      }

      energyPointsRef.current.geometry.attributes.position.needsUpdate = true;
    }

    // 09. Coordinated Orbital Satellites
    if (satellitesGroupRef.current) {
      satellitesGroupRef.current.children.forEach((child, i) => {
        const sat = satellites[i];
        const angle = time * sat.speed;
        child.position.x = Math.cos(angle) * sat.radius;
        child.position.z = Math.sin(angle) * sat.radius;
        child.position.y = Math.sin(angle * 2) * (sat.radius * 0.15);
        child.rotation.y = angle + Math.PI / 2;
      });
    }
  });

  return (
    <>
      {/* Cinematic Illumination Architecture */}
      <ambientLight intensity={0.42} color="#0D1527" />

      {/* Controlled Key Rim Light (Electric Ice Blue) */}
      <directionalLight position={[10, 14, 8]} intensity={2.4} color="#70DFFF" />

      {/* Controlled Fill Rim Light (Deep Sapphire Blue) */}
      <directionalLight position={[-12, -10, -6]} intensity={1.8} color="#287BFF" />

      {/* Top Metallic Specular Highlight */}
      <directionalLight position={[0, 16, 4]} intensity={1.1} color="#F1F5F9" />

      {/* Central Core Radiant Singularity Point Light */}
      <pointLight
        ref={coreLightRef}
        position={[0, 0, 0]}
        color="#70DFFF"
        intensity={20}
        distance={18}
      />
      <pointLight position={[0, 0, 1.5]} color="#287BFF" intensity={15} distance={12} />

      {/* Main Core Centerpiece Group */}
      <group ref={coreGroupRef} position={[0, 0, 0]}>
        {/* ========================================================= */}
        {/* 01. THE CENTRAL MYSTERIOUS MECHANICAL STRUCTURE           */}
        {/* ========================================================= */}
        <group>
          {/* Outer Segmented Titanium Armor Housing */}
          <mesh>
            <dodecahedronGeometry args={[1.45, 0]} />
            <meshStandardMaterial
              color="#0B111E"
              metalness={0.94}
              roughness={0.22}
              wireframe={false}
            />
          </mesh>

          {/* Armor Shell Beveled Slits / Ventilation Fin Layer */}
          <mesh scale={1.04}>
            <icosahedronGeometry args={[1.42, 0]} />
            <meshStandardMaterial
              color="#1E293B"
              metalness={0.96}
              roughness={0.15}
              wireframe={true}
            />
          </mesh>

          {/* 4 Radial Mechanical Piston Struts Bridging Housing to Gimbal */}
          {Array.from({ length: 4 }).map((_, i) => {
            const rotZ = (i * Math.PI) / 2;
            return (
              <group key={i} rotation={[0, 0, rotZ]}>
                {/* Cylinder Casing */}
                <mesh position={[0, 1.8, 0]}>
                  <cylinderGeometry args={[0.07, 0.07, 0.9, 16]} />
                  <meshStandardMaterial color="#1E293B" metalness={0.9} roughness={0.2} />
                </mesh>
                {/* Internal Chrome Shaft */}
                <mesh position={[0, 2.2, 0]}>
                  <cylinderGeometry args={[0.04, 0.04, 0.7, 16]} />
                  <meshPhysicalMaterial
                    color="#F1F5F9"
                    metalness={0.98}
                    roughness={0.05}
                    clearcoat={1.0}
                  />
                </mesh>
              </group>
            );
          })}

          {/* Mechanical Iris Blades (Radial Segmented Fins) */}
          <group ref={irisBladesRef}>
            {Array.from({ length: 8 }).map((_, i) => (
              <group key={i} rotation={[0, 0, (i / 8) * Math.PI * 2]}>
                <mesh position={[0, 1.35, 0]} rotation={[0, 0, 0.3]}>
                  <boxGeometry args={[0.12, 0.55, 0.04]} />
                  <meshPhysicalMaterial
                    color="#CBD5E1"
                    metalness={0.98}
                    roughness={0.08}
                    clearcoat={1.0}
                  />
                </mesh>
              </group>
            ))}
          </group>

          {/* THE SECRET CORE HEART: Pulsing Crystalline Hypercube Singularity */}
          <group ref={crystalCoreRef}>
            {/* Outer Translucent Faceted Octahedron */}
            <mesh>
              <octahedronGeometry args={[1.05, 0]} />
              <meshPhysicalMaterial
                color="#E0F2FE"
                metalness={0.92}
                roughness={0.06}
                transmission={0.55}
                thickness={0.9}
                clearcoat={1.0}
                reflectivity={1.0}
              />
            </mesh>

            {/* Glowing Laser Wireframe Inset */}
            <mesh scale={1.06}>
              <octahedronGeometry args={[1.05, 0]} />
              <meshBasicMaterial color="#70DFFF" wireframe />
            </mesh>

            {/* Inner Singularity Heart */}
            <mesh scale={0.62}>
              <boxGeometry args={[0.9, 0.9, 0.9]} />
              <meshStandardMaterial
                color="#0A1628"
                emissive="#287BFF"
                emissiveIntensity={3.8}
                metalness={0.9}
                roughness={0.1}
              />
            </mesh>
          </group>
        </group>

        {/* ========================================================= */}
        {/* 02. MULTIPLE INDEPENDENTLY ROTATING CHROME RINGS         */}
        {/* ========================================================= */}

        {/* RING 01: Inner Heavy Mirror-Chrome Gimbal Ring (Radius: 2.6) */}
        <group ref={ring1Ref} rotation={[Math.PI / 4, 0, 0]}>
          <mesh>
            <torusGeometry args={[2.6, 0.085, 32, 100]} />
            <meshPhysicalMaterial
              color="#F8FAFC"
              metalness={0.99}
              roughness={0.03}
              clearcoat={1.0}
              clearcoatRoughness={0.02}
            />
          </mesh>
          {/* Ring 1 Mechanical Clamps / Brackets */}
          {ring1Brackets.map((angle, i) => (
            <mesh
              key={i}
              position={[Math.cos(angle) * 2.6, Math.sin(angle) * 2.6, 0]}
              rotation={[0, 0, angle + Math.PI / 2]}
            >
              <boxGeometry args={[0.14, 0.22, 0.18]} />
              <meshStandardMaterial color="#1E293B" metalness={0.92} roughness={0.18} />
            </mesh>
          ))}
        </group>

        {/* RING 02: Mid Polished Steel Gyro Ring (Radius: 3.8) */}
        <group ref={ring2Ref} rotation={[-0.5, 0.7, 0]}>
          <mesh>
            <torusGeometry args={[3.8, 0.075, 32, 100]} />
            <meshPhysicalMaterial
              color="#CBD5E1"
              metalness={0.96}
              roughness={0.06}
              clearcoat={1.0}
            />
          </mesh>
          {/* Segmented Teeth & Notches */}
          {ring2Brackets.map((angle, i) => (
            <mesh
              key={i}
              position={[Math.cos(angle) * 3.8, Math.sin(angle) * 3.8, 0]}
              rotation={[0, 0, angle + Math.PI / 2]}
            >
              <boxGeometry args={[0.11, 0.18, 0.14]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? "#70DFFF" : "#334155"}
                emissive={i % 2 === 0 ? "#287BFF" : "#000000"}
                emissiveIntensity={i % 2 === 0 ? 0.9 : 0}
                metalness={0.92}
                roughness={0.12}
              />
            </mesh>
          ))}
        </group>

        {/* RING 03: Outer Segmented Caliper Ring (Radius: 5.1) */}
        <group ref={ring3Ref} rotation={[1.1, -0.4, 0.2]}>
          <mesh>
            <torusGeometry args={[5.1, 0.065, 32, 120]} />
            <meshPhysicalMaterial
              color="#94A3B8"
              metalness={0.93}
              roughness={0.1}
              clearcoat={0.8}
            />
          </mesh>
          {/* Radial Sensor Calipers */}
          {ring3Brackets.map((angle, i) => (
            <mesh
              key={i}
              position={[Math.cos(angle) * 5.1, Math.sin(angle) * 5.1, 0]}
              rotation={[0, 0, angle + Math.PI / 2]}
            >
              <boxGeometry args={[0.08, 0.25, 0.12]} />
              <meshStandardMaterial color="#0F172A" metalness={0.95} roughness={0.15} />
            </mesh>
          ))}
        </group>

        {/* RING 04: Equatorial Horizon Guide Ring (Radius: 6.5) */}
        <group ref={ring4Ref} rotation={[0, 0, 0]}>
          <mesh>
            <torusGeometry args={[6.5, 0.045, 24, 120]} />
            <meshStandardMaterial
              color="#1E293B"
              metalness={0.9}
              roughness={0.25}
              wireframe={false}
            />
          </mesh>
          {/* Blue Micro Indicator Lugs */}
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i / 8) * Math.PI * 2;
            return (
              <mesh
                key={i}
                position={[Math.cos(angle) * 6.5, Math.sin(angle) * 6.5, 0]}
                rotation={[0, 0, angle]}
              >
                <sphereGeometry args={[0.06, 12, 12]} />
                <meshStandardMaterial
                  color="#70DFFF"
                  emissive="#287BFF"
                  emissiveIntensity={2.5}
                />
              </mesh>
            );
          })}
        </group>

        {/* ========================================================= */}
        {/* 03. ELECTRIC-BLUE ENERGY STREAM CONDUITS                 */}
        {/* ========================================================= */}
        {/* Traveling Energy Pulse Particles */}
        <points ref={energyPointsRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[particleData.positions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.11}
            color="#70DFFF"
            transparent
            opacity={0.95}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </points>

        {/* ========================================================= */}
        {/* 04. COORDINATED MECHANICAL SATELLITES                     */}
        {/* ========================================================= */}
        <group ref={satellitesGroupRef}>
          {satellites.map((sat, i) => (
            <group key={i}>
              {/* Satellite Mechanical Chassis */}
              <mesh>
                <boxGeometry args={sat.size} />
                <meshPhysicalMaterial
                  color="#CBD5E1"
                  metalness={0.98}
                  roughness={0.06}
                  clearcoat={1.0}
                />
              </mesh>
              {/* Glowing Telemetry Sensor Eye */}
              <mesh position={[0, 0, sat.size[2] / 2 + 0.02]}>
                <sphereGeometry args={[0.04, 12, 12]} />
                <meshStandardMaterial
                  color="#70DFFF"
                  emissive="#70DFFF"
                  emissiveIntensity={3.0}
                />
              </mesh>
            </group>
          ))}
        </group>
      </group>
    </>
  );
}
