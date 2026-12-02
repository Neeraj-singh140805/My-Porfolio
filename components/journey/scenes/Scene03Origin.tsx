"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useJourney } from "../JourneyContext";
import { ACADEMIC_EDUCATION_STAGES } from "../types";
import { PERSONAL_INFO } from "@/data/portfolioData";

export function Scene03Origin() {
  const { openReadingMode, playAudioClick } = useJourney();

  const helicalRibbonRef = useRef<THREE.LineSegments>(null);
  const spireLightRef = useRef<THREE.PointLight>(null);
  const towerRingsRef = useRef<THREE.Group>(null);

  // Helical spiral curve ascending around the central learning spire
  const { helicalPoints, stepsData } = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const steps: Array<{ pos: [number, number, number]; angle: number; isMilestone: boolean; label: string }> = [];

    const totalSteps = 32;
    for (let i = 0; i < totalSteps; i++) {
      const angle = (i / totalSteps) * Math.PI * 4; // 2 complete revolutions
      const y = i * 0.32 - 1.2;
      const r = 3.2 - (i / totalSteps) * 0.8;

      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;

      points.push(new THREE.Vector3(x, y, z));

      const isMilestone = i === 6 || i === 14 || i === 22 || i === 30;
      let label = "";
      if (i === 6) label = "Curiosity & First Code";
      if (i === 14) label = "Newton School of Technology (2024–2028)";
      if (i === 22) label = "159+ LeetCode DSA Benchmark";
      if (i === 30) label = "Machine Learning & Distributed Systems";

      steps.push({ pos: [x, y, z], angle, isMilestone, label });
    }

    return { helicalPoints: points, stepsData: steps };
  }, []);

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();

    // Pulse central light spire
    if (spireLightRef.current) {
      spireLightRef.current.intensity = 25 + Math.sin(time * 2.8) * 8;
    }

    // Rotate overhead halo rings
    if (towerRingsRef.current) {
      towerRingsRef.current.children.forEach((child, i) => {
        child.rotation.z = time * (i % 2 === 0 ? 0.22 : -0.18);
      });
    }
  });

  const handleMilestoneClick = (label: string) => {
    playAudioClick();
    openReadingMode({
      title: "My Journey // Academic Foundations & Milestones",
      subtitle: label || "Class 10 -> Class 12 -> B.Tech Computer Science & AI (2024–2028)",
      category: "Education & Verified Milestones",
      educationStages: ACADEMIC_EDUCATION_STAGES,
      sections: [
        {
          heading: "Undergraduate Specialization & Verified Rigor",
          body: "Focused undergraduate engineering track in Machine Learning pipelines, distributed database systems, discrete algorithms, and full-stack AI architecture alongside hands-on project building.",
          metrics: [
            { label: "Degree", value: "B.Tech CS & AI" },
            { label: "Institution", value: "Newton School of Tech" },
            { label: "Academic Span", value: "2024 – 2028" },
            { label: "Programming Hours", value: "483+ Verified" },
          ],
        },
        {
          heading: "Algorithmic Problem-Solving Rigor (DSA)",
          body: "Over 159+ problems solved across Data Structures & Algorithms with verified problem intuition in Dynamic Programming, Graph Traversals (Dijkstra, BFS/DFS), Binary Search Trees, and System Design principles.",
          metrics: [
            { label: "LeetCode Benchmark", value: "159+ Solved" },
            { label: "Core Competencies", value: "Graphs, DP, Trees" },
          ],
        },
        {
          heading: "Hackathons & Competitive Engineering",
          body: "• Hacktoberfest 2026 — 3rd Position: Engineering contributions to the high-performance VAJRA project.\n• Appnova — Cognizance 2026 (IIT Roorkee): Awarded innovation certification at India's premier technical festival.\n• NST AI Hackathon (Newton School): Prototyped and shipped an AI-driven solution under intense competition constraints.",
        },
        {
          heading: "Certifications & Professional Simulations",
          body: "• Google Data Analytics Professional Certificate (Coursera): Data analytics, SQL, Tableau, and R pipelines.\n• Deloitte Australia Data Analytics Simulation (Forage): Forensic client auditing and executive BI reporting.\n• Programming with Python (Internshala Trainings): Algorithmic OOP principles, numerical processing, and data structures.\n• Web Development Training (Internshala Trainings): Responsive full-stack frontend architecture and modern web standards.",
        },
      ],
      links: [
        { label: "LeetCode Profile (159+)", url: PERSONAL_INFO.socials.leetcode, isExternal: true },
        { label: "IIT Roorkee Cognizance Credential", url: "https://ibb.co/DgS2j1gN", isExternal: true },
        { label: "NST AI Hackathon Credential", url: "https://ibb.co/DH9VXbmy", isExternal: true },
        { label: "Deloitte Australia Credential", url: "https://ibb.co/KpHnYKVK", isExternal: true },
        { label: "GitHub Repositories", url: PERSONAL_INFO.socials.github, isExternal: true },
      ],
    });
  };

  return (
    <group position={[0, 0, -36]}>
      {/* ========================================================= */}
      {/* 01. CENTRAL VERTICAL CELESTIAL PILLAR OF LIGHT            */}
      {/* ========================================================= */}
      <mesh position={[0, 5, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 18, 16]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={0.68} />
      </mesh>
      <mesh position={[0, 5, 0]} scale={1.8}>
        <cylinderGeometry args={[0.2, 0.2, 18, 16]} />
        <meshBasicMaterial color="#AEB4BC" transparent opacity={0.22} />
      </mesh>

      <pointLight
        ref={spireLightRef}
        position={[0, 6, 0]}
        color="#FFFFFF"
        intensity={26}
        distance={24}
      />

      {/* ========================================================= */}
      {/* 02. ASCENDING HELICAL SPIRAL STAIRCASE STEPS              */}
      {/* ========================================================= */}
      <group>
        {stepsData.map((step, idx) => (
          <group
            key={idx}
            position={step.pos}
            rotation={[0, -step.angle, 0]}
            onPointerOver={() => {
              if (step.isMilestone) document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              if (step.isMilestone) document.body.style.cursor = "auto";
            }}
            onClick={(e) => {
              if (step.isMilestone) {
                e.stopPropagation();
                handleMilestoneClick(step.label);
              }
            }}
          >
            {/* Step Platform */}
            <mesh>
              <boxGeometry
                args={[step.isMilestone ? 1.6 : 0.9, 0.14, step.isMilestone ? 1.8 : 1.3]}
              />
              <meshStandardMaterial
                color={step.isMilestone ? "#454A50" : "#17191D"}
                emissive={step.isMilestone ? "#AEB4BC" : "#000000"}
                emissiveIntensity={step.isMilestone ? 0.55 : 0}
                metalness={0.94}
                roughness={0.14}
              />
            </mesh>

            {/* Glowing Milestone Marker Beacon */}
            {step.isMilestone && (
              <mesh position={[0, 0.35, 0]}>
                <octahedronGeometry args={[0.2, 0]} />
                <meshPhysicalMaterial
                  color="#FFFFFF"
                  emissive="#E1E4E8"
                  emissiveIntensity={1.6}
                  metalness={0.98}
                  roughness={0.04}
                  clearcoat={1.0}
                />
              </mesh>
            )}
          </group>
        ))}
      </group>

      {/* ========================================================= */}
      {/* 03. OVERHEAD CELESTIAL HALO RINGS                         */}
      {/* ========================================================= */}
      <group ref={towerRingsRef} position={[0, 9.5, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[3.2, 0.08, 16, 64]} />
          <meshPhysicalMaterial color="#FFFFFF" metalness={0.98} roughness={0.04} clearcoat={1.0} />
        </mesh>
        <mesh position={[0, 1.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.2, 0.06, 16, 64]} />
          <meshPhysicalMaterial color="#AEB4BC" metalness={0.95} roughness={0.08} clearcoat={1.0} />
        </mesh>
      </group>

      {/* ========================================================= */}
      {/* 04. BACKGROUND MONUMENTAL CITY SPIRES & MEGALITHS         */}
      {/* ========================================================= */}
      <group position={[0, -1, 0]}>
        {[
          { pos: [-6, 3, -4], size: [1.8, 10, 1.8] },
          { pos: [6, 4, -3], size: [2.0, 12, 2.0] },
          { pos: [-5, 2, 6], size: [1.6, 8, 1.6] },
          { pos: [5.5, 3.5, 5], size: [1.9, 11, 1.9] },
        ].map((tower, i) => (
          <mesh key={i} position={tower.pos as [number, number, number]}>
            <boxGeometry args={tower.size as [number, number, number]} />
            <meshStandardMaterial
              color="#0D0E11"
              metalness={0.88}
              roughness={0.28}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
