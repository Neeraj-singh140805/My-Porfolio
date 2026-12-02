"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useJourney } from "../JourneyContext";
import { PERSONAL_INFO } from "@/data/portfolioData";

export function Scene09SecretCore() {
  const { openReadingMode, playAudioClick } = useJourney();

  const petalsRef = useRef<THREE.Group>(null);
  const crystalCoreRef = useRef<THREE.Group>(null);
  const innerCubeRef = useRef<THREE.Mesh>(null);
  const coreLightRef = useRef<THREE.PointLight>(null);
  const diamondGimbalRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();

    // 8 Petals dilating outward with breathing motion
    if (petalsRef.current) {
      const dilation = 3.6 + Math.sin(time * 1.6) * 0.25;
      petalsRef.current.children.forEach((petal, i) => {
        const angle = (i / 8) * Math.PI * 2;
        petal.position.x = Math.cos(angle) * dilation;
        petal.position.y = Math.sin(angle) * dilation;
      });
    }

    // Outer crystalline hypercube rotation & breathing
    if (crystalCoreRef.current) {
      crystalCoreRef.current.rotation.y = time * 0.35;
      crystalCoreRef.current.rotation.x = time * 0.22;
      const pulse = 1.0 + Math.sin(time * 2.4) * 0.05;
      crystalCoreRef.current.scale.set(pulse, pulse, pulse);
    }

    // Counter-rotating inner singularity cube
    if (innerCubeRef.current) {
      innerCubeRef.current.rotation.y = -time * 0.6;
      innerCubeRef.current.rotation.z = time * 0.4;
    }

    // Rotating diamond gimbals
    if (diamondGimbalRef.current) {
      diamondGimbalRef.current.rotation.z = time * 0.18;
    }

    // Singularity radiant core light pulse
    if (coreLightRef.current) {
      coreLightRef.current.intensity = 38 + Math.sin(time * 2.4) * 12;
    }
  });

  const handleCoreClick = (e: any) => {
    e.stopPropagation();
    playAudioClick();
    openReadingMode({
      title: "Contact Console // The Secret Core",
      subtitle: "The machine was never the secret. The engineer was.",
      category: "Direct Transmission Console",
      isContactForm: true,
      sections: [
        {
          heading: "Neeraj Singh — Software Developer & AI Engineer",
          body: "Every conduit, algorithm, and mechanical layer in this digital universe was architected and built to solve real problems. Actively seeking Software Development Engineer (SDE) and AI/ML Engineering internship roles.",
          metrics: [
            { label: "Direct Email", value: PERSONAL_INFO.email },
            { label: "Response Window", value: "< 24 Hours" },
            { label: "Location", value: "Delhi NCR, India" },
            { label: "Availability", value: "Immediate" },
          ],
        },
      ],
      links: [
        { label: "Email Directly", url: PERSONAL_INFO.socials.email, isExternal: true },
        { label: "Download Resume PDF", url: "/resume.pdf", isExternal: true },
        { label: "LinkedIn Profile", url: PERSONAL_INFO.socials.linkedin, isExternal: true },
        { label: "GitHub Repositories", url: PERSONAL_INFO.socials.github, isExternal: true },
        { label: "LeetCode Profile", url: PERSONAL_INFO.socials.leetcode, isExternal: true },
      ],
    });
  };

  return (
    <group position={[0, 0.5, -230]}>
      {/* ========================================================= */}
      {/* 01. 8 CHROME CONTAINMENT PETALS                           */}
      {/* ========================================================= */}
      <group ref={petalsRef}>
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i / 8) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 3.6, Math.sin(angle) * 3.6, 0]}
              rotation={[0, 0, angle + Math.PI / 2]}
            >
              <boxGeometry args={[0.38, 2.2, 0.32]} />
              <meshPhysicalMaterial
                color="#FFFFFF"
                metalness={0.99}
                roughness={0.02}
                clearcoat={1.0}
              />
            </mesh>
          );
        })}
      </group>

      {/* ========================================================= */}
      {/* 02. ROTATING DIAMOND GIMBAL FRAMES                        */}
      {/* ========================================================= */}
      <group ref={diamondGimbalRef}>
        {[5.4, 6.8].map((size, idx) => (
          <mesh key={idx} rotation={[0, 0, Math.PI / 4 + idx * (Math.PI / 8)]}>
            <ringGeometry args={[size - 0.1, size + 0.1, 4]} />
            <meshPhysicalMaterial
              color="#E1E4E8"
              metalness={0.96}
              roughness={0.06}
              clearcoat={1.0}
              side={THREE.DoubleSide}
            />
          </mesh>
        ))}
      </group>

      {/* ========================================================= */}
      {/* 03. RADIANT CRYSTALLINE HYPERCUBE SINGULARITY             */}
      {/* ========================================================= */}
      <group
        ref={crystalCoreRef}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
        onClick={handleCoreClick}
      >
        {/* Outer Translucent Diamond Polyhedron */}
        <mesh>
          <octahedronGeometry args={[2.0, 0]} />
          <meshPhysicalMaterial
            color="#E1E4E8"
            metalness={0.96}
            roughness={0.03}
            transmission={0.65}
            thickness={1.5}
            clearcoat={1.0}
            reflectivity={1.0}
          />
        </mesh>

        {/* Chrome Silver Laser Wireframe Inset */}
        <mesh scale={1.06}>
          <octahedronGeometry args={[2.0, 0]} />
          <meshBasicMaterial color="#FFFFFF" wireframe />
        </mesh>

        {/* Inner Dense Emissive Singularity Cube */}
        <mesh ref={innerCubeRef} scale={0.65}>
          <boxGeometry args={[1.4, 1.4, 1.4]} />
          <meshStandardMaterial
            color="#17191D"
            emissive="#E1E4E8"
            emissiveIntensity={2.2}
            metalness={0.95}
            roughness={0.08}
          />
        </mesh>
      </group>

      {/* ========================================================= */}
      {/* 04. CONVERGENT SINGULARITY CORE LIGHT BEAMS               */}
      {/* ========================================================= */}
      <pointLight
        ref={coreLightRef}
        position={[0, 0, 0]}
        color="#FFFFFF"
        intensity={36}
        distance={28}
      />
      <pointLight position={[0, 0, 3.5]} color="#AEB4BC" intensity={24} distance={20} />

      {/* Infinite Horizon Obsidian Disc */}
      <mesh position={[0, 0, -10]}>
        <circleGeometry args={[10, 48]} />
        <meshBasicMaterial color="#050505" />
      </mesh>
    </group>
  );
}

// Backward-compatible alias
export const Scene08SecretCore = Scene09SecretCore;
