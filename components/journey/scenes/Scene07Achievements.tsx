"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useJourney } from "../JourneyContext";
import { CERTIFICATES_DATA, PERSONAL_INFO } from "@/data/portfolioData";

export function Scene07Achievements() {
  const { openReadingMode, playAudioClick } = useJourney();

  const rotundaRingRef = useRef<THREE.Group>(null);
  const trophyVajraRef = useRef<THREE.Mesh>(null);
  const trophyCognizanceRef = useRef<THREE.Mesh>(null);
  const trophyNstRef = useRef<THREE.Mesh>(null);
  const certFramesGroupRef = useRef<THREE.Group>(null);
  const milestoneTerminalRef = useRef<THREE.Group>(null);
  const centralLightRef = useRef<THREE.PointLight>(null);

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();

    // Floating rotunda halo ring rotation
    if (rotundaRingRef.current) {
      rotundaRingRef.current.rotation.z = time * 0.06;
    }

    // Award Plinth 1 (Hacktoberfest 3rd - VAJRA) breathing & rotation
    if (trophyVajraRef.current) {
      trophyVajraRef.current.rotation.y = time * 0.45;
      trophyVajraRef.current.rotation.x = Math.sin(time * 0.8) * 0.15;
      const vajraFloat = 1.6 + Math.sin(time * 1.8) * 0.1;
      trophyVajraRef.current.position.y = vajraFloat;
    }

    // Award Plinth 2 (Cognizance IIT Roorkee) crystal spin
    if (trophyCognizanceRef.current) {
      trophyCognizanceRef.current.rotation.y = -time * 0.35;
      trophyCognizanceRef.current.position.y = 1.4 + Math.sin(time * 1.5 + 1) * 0.08;
    }

    // Award Plinth 3 (NST AI Hackathon) token spin
    if (trophyNstRef.current) {
      trophyNstRef.current.rotation.y = time * 0.5;
      trophyNstRef.current.rotation.z = Math.sin(time * 1.2) * 0.2;
      trophyNstRef.current.position.y = 1.4 + Math.sin(time * 1.5 + 2) * 0.08;
    }

    // Central gallery ambient light pulse
    if (centralLightRef.current) {
      centralLightRef.current.intensity = 26 + Math.sin(time * 2.2) * 6;
    }

    // Floating certificate frames subtle hover oscillation
    if (certFramesGroupRef.current) {
      certFramesGroupRef.current.children.forEach((frame, idx) => {
        frame.position.y = 1.3 + Math.sin(time * 1.2 + idx * 0.7) * 0.05;
      });
    }

    // Milestone terminals subtle pulse
    if (milestoneTerminalRef.current) {
      milestoneTerminalRef.current.children.forEach((term, idx) => {
        term.position.y = 1.2 + Math.sin(time * 1.4 + idx * 0.9) * 0.04;
      });
    }
  });

  // Certificate Open Reading Handler
  const handleCertClick = (certId: string) => {
    playAudioClick();
    const cert = CERTIFICATES_DATA.find((c) => c.id === certId) || CERTIFICATES_DATA[0];

    const metrics = [
      { label: "Issuing Organization", value: cert.issuer },
      { label: "Date / Span", value: cert.date },
      ...(cert.achievementRank
        ? [{ label: "Achievement", value: cert.achievementRank }]
        : []),
      ...(cert.teamName ? [{ label: "Team", value: cert.teamName }] : []),
      ...(cert.prizeLabel
        ? [{ label: "Prize Recognition", value: cert.prizeLabel }]
        : []),
    ];

    openReadingMode({
      eyebrow: "ACHIEVEMENTS / PROOF OF WORK",
      title: cert.title,
      subtitle: `${cert.issuer} • ${cert.date}`,
      category: `Exhibition Archive // ${cert.category.toUpperCase()}`,
      sections: [
        {
          heading: "Exhibit Overview",
          body: cert.projectName
            ? `Project: ${cert.projectName}\n\n${cert.description || cert.highlight || ""}`
            : cert.description || cert.highlight || "",
          metrics,
        },
        {
          heading: "Core Focus & Verification",
          body: cert.credentialNote
            ? `${cert.credentialNote}`
            : "Verified exhibition archive entry.",
          tags: cert.skills,
        },
      ],
      links: [
        ...(cert.verificationUrl
          ? [{ label: "VERIFY CREDENTIAL", url: cert.verificationUrl, isExternal: true }]
          : []),
        {
          label: "EXPLORE SOURCE CODE",
          url: PERSONAL_INFO.socials.github,
          isExternal: true,
          kind: "github",
        },
      ],
    });
  };

  return (
    <group position={[0, 0, -192]}>
      {/* ========================================================= */}
      {/* 01. GRAND MONUMENTAL EXHIBITION ARENA FLOOR               */}
      {/* ========================================================= */}
      {/* Polished Obsidian Floor */}
      <mesh position={[0, -0.6, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[11.5, 64]} />
        <meshStandardMaterial
          color="#050505"
          metalness={0.96}
          roughness={0.08}
        />
      </mesh>

      {/* Outer Illuminated Silver Ring Inset */}
      <mesh position={[0, -0.58, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[10.2, 10.4, 64]} />
        <meshBasicMaterial color="#AEB4BC" transparent opacity={0.55} />
      </mesh>

      {/* Floating Upper Rotunda Arch Halo */}
      <group ref={rotundaRingRef} position={[0, 6.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh>
          <torusGeometry args={[9.8, 0.08, 16, 64]} />
          <meshPhysicalMaterial color="#E1E4E8" metalness={0.98} roughness={0.04} clearcoat={1.0} />
        </mesh>
        <mesh scale={0.88}>
          <torusGeometry args={[9.8, 0.04, 16, 64]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.35} />
        </mesh>
      </group>

      {/* Monumental Entrance Pylons */}
      {[-6.5, 6.5].map((xPos, idx) => (
        <group key={idx} position={[xPos, 2.5, 5]}>
          <mesh>
            <boxGeometry args={[0.6, 6.8, 0.6]} />
            <meshStandardMaterial color="#17191D" metalness={0.92} roughness={0.16} />
          </mesh>
          <mesh position={[idx === 0 ? 0.32 : -0.32, 0, 0]}>
            <boxGeometry args={[0.04, 6.4, 0.4]} />
            <meshBasicMaterial color="#E1E4E8" />
          </mesh>
        </group>
      ))}

      {/* Central Ambient Gallery Lighting */}
      <pointLight
        ref={centralLightRef}
        position={[0, 4.5, 0]}
        color="#FFFFFF"
        intensity={24}
        distance={28}
      />
      <pointLight position={[0, 1.2, 0]} color="#AEB4BC" intensity={16} distance={15} />

      {/* ========================================================= */}
      {/* 02. ZONE 1: CERTIFICATIONS WING (LEFT WING, X: -5.6)       */}
      {/* ========================================================= */}
      <group position={[-5.6, 0, 0]}>
        {/* Wing Podium Base */}
        <mesh position={[0, -0.45, 0]}>
          <boxGeometry args={[4.2, 0.3, 8.4]} />
          <meshStandardMaterial color="#17191D" metalness={0.92} roughness={0.18} />
        </mesh>

        {/* Illuminated Edge Trim */}
        <mesh position={[-2.1, -0.3, 0]}>
          <boxGeometry args={[0.05, 0.05, 8.4]} />
          <meshBasicMaterial color="#E1E4E8" />
        </mesh>

        {/* 4 Floating Illuminated Certificate Frames */}
        <group ref={certFramesGroupRef}>
          {[
            {
              id: "google-data-analytics",
              z: -2.8,
              title: "Google Data Analytics",
              issuer: "Coursera",
              color: "#FFFFFF",
            },
            {
              id: "deloitte-data-simulation",
              z: -0.9,
              title: "Deloitte Australia",
              issuer: "Forage",
              color: "#E1E4E8",
            },
            {
              id: "internshala-web-dev",
              z: 1.0,
              title: "Web Development",
              issuer: "Internshala",
              color: "#AEB4BC",
            },
            {
              id: "internshala-python",
              z: 2.9,
              title: "Python Programming",
              issuer: "Internshala",
              color: "#AEB4BC",
            },
          ].map((item) => (
            <group
              key={item.id}
              position={[0, 1.3, item.z]}
              onPointerOver={() => {
                document.body.style.cursor = "pointer";
              }}
              onPointerOut={() => {
                document.body.style.cursor = "auto";
              }}
              onClick={(e) => {
                e.stopPropagation();
                handleCertClick(item.id);
              }}
            >
              {/* Brushed Metal Plinth Stand */}
              <mesh position={[0, -1.0, 0]}>
                <cylinderGeometry args={[0.12, 0.16, 1.4, 16]} />
                <meshStandardMaterial color="#454A50" metalness={0.94} roughness={0.14} />
              </mesh>

              {/* Certificate Glass Frame */}
              <mesh rotation={[0, Math.PI / 4, 0]}>
                <boxGeometry args={[1.5, 1.1, 0.06]} />
                <meshPhysicalMaterial
                  color="#E1E4E8"
                  metalness={0.25}
                  roughness={0.05}
                  transmission={0.82}
                  thickness={0.8}
                  clearcoat={1.0}
                />
              </mesh>

              {/* Silver Wireframe Border */}
              <mesh rotation={[0, Math.PI / 4, 0]}>
                <boxGeometry args={[1.56, 1.16, 0.04]} />
                <meshBasicMaterial color={item.color} wireframe />
              </mesh>

              {/* Certificate Insignia Plate */}
              <mesh position={[0, 0, 0.04]} rotation={[0, Math.PI / 4, 0]}>
                <planeGeometry args={[1.3, 0.9]} />
                <meshStandardMaterial
                  color="#050505"
                  emissive={item.color}
                  emissiveIntensity={0.18}
                  metalness={0.85}
                  roughness={0.2}
                />
              </mesh>

              {/* Floating Holographic Issuer Label */}
              <mesh position={[0, 0.8, 0]}>
                <planeGeometry args={[1.2, 0.22]} />
                <meshBasicMaterial color={item.color} transparent opacity={0.5} />
              </mesh>
            </group>
          ))}
        </group>
      </group>

      {/* ========================================================= */}
      {/* 03. ZONE 2: HACKATHONS & AWARDS ROTUNDA (CENTER DAIS)      */}
      {/* ========================================================= */}
      <group position={[0, 0, -1.5]}>
        {/* Elevated Circular Chrome Dais */}
        <mesh position={[0, -0.3, 0]}>
          <cylinderGeometry args={[3.2, 3.5, 0.6, 48]} />
          <meshStandardMaterial color="#17191D" metalness={0.94} roughness={0.12} />
        </mesh>
        <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.8, 2.95, 48]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.65} />
        </mesh>

        {/* --- TROPHY 1: HACKTOBERFEST 2026 - 3RD POSITION (VAJRA) --- */}
        <group
          position={[0, 0, -0.6]}
          onPointerOver={() => {
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            document.body.style.cursor = "auto";
          }}
          onClick={(e) => {
            e.stopPropagation();
            handleCertClick("hacktoberfest-2026-vajra");
          }}
        >
          {/* Chrome & Gunmetal Plinth */}
          <mesh position={[0, 0.5, 0]}>
            <cylinderGeometry args={[0.55, 0.65, 1.0, 32]} />
            <meshStandardMaterial color="#454A50" metalness={0.95} roughness={0.08} />
          </mesh>
          <mesh position={[0, 1.02, 0]}>
            <cylinderGeometry args={[0.58, 0.58, 0.08, 32]} />
            <meshPhysicalMaterial
              color="#FFFFFF"
              emissive="#E1E4E8"
              emissiveIntensity={0.85}
              metalness={0.98}
              roughness={0.04}
              clearcoat={1.0}
            />
          </mesh>

          {/* Floating Rotating Faceted Mirror-Chrome Polyhedron Trophy */}
          <mesh ref={trophyVajraRef} position={[0, 1.6, 0]}>
            <dodecahedronGeometry args={[0.42, 0]} />
            <meshPhysicalMaterial
              color="#FFFFFF"
              emissive="#AEB4BC"
              emissiveIntensity={0.65}
              metalness={0.99}
              roughness={0.02}
              clearcoat={1.0}
            />
          </mesh>

          {/* Award Spotlight */}
          <pointLight position={[0, 2.2, 0]} color="#FFFFFF" intensity={14} distance={8} />

          {/* Holographic Header Tag */}
          <mesh position={[0, 2.3, 0]}>
            <planeGeometry args={[1.8, 0.32]} />
            <meshBasicMaterial color="#E1E4E8" transparent opacity={0.65} />
          </mesh>
        </group>

        {/* --- TROPHY 2: IIT ROORKEE APPNOVA / COGNIZANCE 2026 --- */}
        <group
          position={[-1.7, 0, 0.8]}
          onPointerOver={() => {
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            document.body.style.cursor = "auto";
          }}
          onClick={(e) => {
            e.stopPropagation();
            handleCertClick("appnova-cognizance-2026");
          }}
        >
          <mesh position={[0, 0.4, 0]}>
            <cylinderGeometry args={[0.42, 0.5, 0.8, 24]} />
            <meshStandardMaterial color="#454A50" metalness={0.92} roughness={0.15} />
          </mesh>
          <mesh ref={trophyCognizanceRef} position={[0, 1.35, 0]}>
            <octahedronGeometry args={[0.34, 0]} />
            <meshPhysicalMaterial
              color="#E1E4E8"
              emissive="#AEB4BC"
              emissiveIntensity={0.9}
              metalness={0.98}
              roughness={0.04}
              clearcoat={1.0}
            />
          </mesh>
          <pointLight position={[0, 1.8, 0]} color="#E1E4E8" intensity={9} distance={6} />
        </group>

        {/* --- TROPHY 3: NEWTON SCHOOL AI HACKATHON --- */}
        <group
          position={[1.7, 0, 0.8]}
          onPointerOver={() => {
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            document.body.style.cursor = "auto";
          }}
          onClick={(e) => {
            e.stopPropagation();
            handleCertClick("ai-hackathon-nst");
          }}
        >
          <mesh position={[0, 0.4, 0]}>
            <cylinderGeometry args={[0.42, 0.5, 0.8, 24]} />
            <meshStandardMaterial color="#454A50" metalness={0.92} roughness={0.15} />
          </mesh>
          <mesh ref={trophyNstRef} position={[0, 1.35, 0]}>
            <torusGeometry args={[0.26, 0.08, 16, 32]} />
            <meshPhysicalMaterial
              color="#AEB4BC"
              emissive="#E1E4E8"
              emissiveIntensity={0.8}
              metalness={0.96}
              roughness={0.06}
              clearcoat={1.0}
            />
          </mesh>
          <pointLight position={[0, 1.8, 0]} color="#AEB4BC" intensity={9} distance={6} />
        </group>
      </group>

      {/* ========================================================= */}
      {/* 04. ZONE 3: TECHNICAL & CODING MILESTONES (RIGHT WING)    */}
      {/* ========================================================= */}
      <group position={[5.6, 0, 0]}>
        {/* Wing Podium Base */}
        <mesh position={[0, -0.45, 0]}>
          <boxGeometry args={[4.2, 0.3, 8.4]} />
          <meshStandardMaterial color="#17191D" metalness={0.92} roughness={0.18} />
        </mesh>

        {/* Illuminated Edge Trim */}
        <mesh position={[2.1, -0.3, 0]}>
          <boxGeometry args={[0.05, 0.05, 8.4]} />
          <meshBasicMaterial color="#E1E4E8" />
        </mesh>

        {/* 3 Interactive Technical Displays */}
        <group ref={milestoneTerminalRef}>
          {[
            {
              id: "leetcode-159-dsa",
              z: -2.2,
              title: "159+ LeetCode DSA",
              stat: "159+ Solved",
              color: "#FFFFFF",
            },
            {
              id: "engineering-hours-483",
              z: 0.2,
              title: "483+ Coding Hours",
              stat: "483+ Verified",
              color: "#E1E4E8",
            },
            {
              id: "open-source-projects",
              z: 2.6,
              title: "17+ Projects Shipped",
              stat: "17+ Repos",
              color: "#AEB4BC",
            },
          ].map((item) => (
            <group
              key={item.id}
              position={[0, 1.2, item.z]}
              onPointerOver={() => {
                document.body.style.cursor = "pointer";
              }}
              onPointerOut={() => {
                document.body.style.cursor = "auto";
              }}
              onClick={(e) => {
                e.stopPropagation();
                if (item.id === "open-source-projects") {
                  handleCertClick("engineering-hours-483");
                } else {
                  handleCertClick(item.id);
                }
              }}
            >
              {/* Monolith Console Stand */}
              <mesh position={[0, -0.9, 0]}>
                <boxGeometry args={[0.8, 1.4, 0.6]} />
                <meshStandardMaterial color="#454A50" metalness={0.92} roughness={0.18} />
              </mesh>

              {/* Glowing Holographic Terminal Screen */}
              <mesh rotation={[0, -Math.PI / 4, 0]}>
                <boxGeometry args={[1.4, 0.9, 0.08]} />
                <meshStandardMaterial
                  color="#050505"
                  emissive={item.color}
                  emissiveIntensity={0.22}
                  metalness={0.88}
                  roughness={0.14}
                />
              </mesh>

              {/* Silver Wireframe Halo */}
              <mesh rotation={[0, -Math.PI / 4, 0]}>
                <boxGeometry args={[1.45, 0.95, 0.05]} />
                <meshBasicMaterial color={item.color} wireframe />
              </mesh>

              {/* Stat Indicator Beacon */}
              <mesh position={[0, 0.7, 0]}>
                <planeGeometry args={[1.3, 0.22]} />
                <meshBasicMaterial color={item.color} transparent opacity={0.55} />
              </mesh>
            </group>
          ))}
        </group>
      </group>
    </group>
  );
}
