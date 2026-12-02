"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useJourney } from "../JourneyContext";
import { buildProjectReadingPayload } from "../types";
import { PROJECTS_DATA } from "@/data/portfolioData";

export function Scene04Creations() {
  const { openReadingMode, playAudioClick } = useJourney();

  const openProjectById = (id: string) => {
    const project = PROJECTS_DATA.find((p) => p.id === id);
    if (project) {
      openReadingMode(buildProjectReadingPayload(project));
    }
  };

  const zomatoGroupRef = useRef<THREE.Group>(null);
  const nasaOrreryRef = useRef<THREE.Group>(null);
  const harmonixTowersRef = useRef<THREE.Group>(null);
  const welloraStackRef = useRef<THREE.Group>(null);
  const rotundaRingRef = useRef<THREE.Group>(null);

  // 1. Zomato Delivery Arcs (City Grid Delivery Vectors)
  const zomatoArcs = useMemo(() => {
    const list: THREE.Vector3[][] = [];
    const hub = new THREE.Vector3(0, 0.4, 0);
    const dropLocations = [
      new THREE.Vector3(-1.0, 0.1, 0.8),
      new THREE.Vector3(0.9, 0.1, 0.7),
      new THREE.Vector3(-0.8, 0.1, -0.9),
      new THREE.Vector3(1.1, 0.1, -0.8),
    ];
    dropLocations.forEach((dest) => {
      const mid = new THREE.Vector3().addVectors(hub, dest).multiplyScalar(0.5);
      mid.y += 0.65;
      const curve = new THREE.QuadraticBezierCurve3(hub, mid, dest);
      list.push(curve.getPoints(20));
    });
    return list;
  }, []);

  // 2. NASA Exoplanet Kepler Orbit Rings
  const orreryPlanets = useMemo(() => {
    return [
      { r: 0.9, speed: 0.9, size: 0.12, color: "#FFFFFF" },
      { r: 1.4, speed: 0.55, size: 0.16, color: "#E1E4E8" },
      { r: 1.9, speed: 0.35, size: 0.14, color: "#AEB4BC" },
    ];
  }, []);

  // 3. Harmonix 16 Audio Equalizer Towers
  const harmonixTowerHeights = useMemo(() => {
    return [0.6, 1.2, 0.9, 1.6, 1.4, 0.8, 1.7, 1.3, 1.0, 1.5, 0.7, 1.4, 1.8, 1.1, 0.8, 1.2];
  }, []);

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();

    // Rotunda upper ring rotation
    if (rotundaRingRef.current) {
      rotundaRingRef.current.rotation.z = time * 0.08;
    }

    // Zomato Delivery Pulse
    if (zomatoGroupRef.current) {
      zomatoGroupRef.current.rotation.y = time * 0.15;
    }

    // NASA Kepler Orbital Planets
    if (nasaOrreryRef.current) {
      nasaOrreryRef.current.children.forEach((child, i) => {
        if (i < orreryPlanets.length) {
          const p = orreryPlanets[i];
          const angle = time * p.speed;
          child.position.x = Math.cos(angle) * p.r;
          child.position.z = Math.sin(angle) * p.r;
        }
      });
    }

    // Harmonix Audio Equalizer Tower Dancing
    if (harmonixTowersRef.current) {
      harmonixTowersRef.current.children.forEach((child, i) => {
        const baseH = harmonixTowerHeights[i];
        const dynamicH = baseH * (0.6 + Math.sin(time * 3.5 + i * 0.4) * 0.4);
        child.scale.y = dynamicH;
        child.position.y = dynamicH / 2;
      });
    }

    // Wellora Server Stack breathing
    if (welloraStackRef.current) {
      welloraStackRef.current.rotation.y = -time * 0.12;
    }
  });

  return (
    <group position={[0, 0, -76]}>
      {/* ========================================================= */}
      {/* 01. ROTUNDA ARCHITECTURAL ARENA                           */}
      {/* ========================================================= */}
      {/* Circular Graphite Floor */}
      <mesh position={[0, -0.6, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[9.5, 64]} />
        <meshStandardMaterial
          color="#050505"
          metalness={0.94}
          roughness={0.12}
        />
      </mesh>

      {/* Outer Illuminated Silver Ring Inset */}
      <mesh position={[0, -0.58, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[7.8, 8.0, 64]} />
        <meshBasicMaterial color="#AEB4BC" transparent opacity={0.5} />
      </mesh>

      {/* Upper Floating Glass & Chrome Rotunda Ring */}
      <group ref={rotundaRingRef} position={[0, 4.8, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh>
          <torusGeometry args={[8.4, 0.1, 16, 64]} />
          <meshPhysicalMaterial color="#E1E4E8" metalness={0.98} roughness={0.05} clearcoat={1.0} />
        </mesh>
      </group>

      {/* ========================================================= */}
      {/* 02. PROJECT A: ZOMATO DELIVERY ANALYTICS (DATA CITY)      */}
      {/* ========================================================= */}
      <group
        position={[-5.2, 0.4, 0]}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
        onClick={(e) => {
          e.stopPropagation();
          playAudioClick();
          openProjectById("zomato-analytics");
        }}
      >
        {/* Pedestal Base */}
        <mesh position={[0, -0.5, 0]}>
          <cylinderGeometry args={[1.6, 1.8, 0.8, 32]} />
          <meshStandardMaterial color="#17191D" metalness={0.92} roughness={0.18} />
        </mesh>

        {/* 3D Miniature Data City Grid */}
        <group ref={zomatoGroupRef} position={[0, 0.2, 0]}>
          {/* City Buildings Blocks */}
          {[
            { x: -0.6, z: -0.6, h: 0.8 },
            { x: 0.6, z: -0.6, h: 1.2 },
            { x: -0.6, z: 0.6, h: 0.9 },
            { x: 0.6, z: 0.6, h: 0.7 },
            { x: 0, z: 0, h: 1.4 },
          ].map((b, i) => (
            <mesh key={i} position={[b.x, b.h / 2, b.z]}>
              <boxGeometry args={[0.42, b.h, 0.42]} />
              <meshStandardMaterial color="#454A50" metalness={0.9} roughness={0.2} />
            </mesh>
          ))}

          {/* Delivery Arcs */}
          {zomatoArcs.map((pts, i) => (
            <line key={i}>
              <bufferGeometry attach="geometry" {...new THREE.BufferGeometry().setFromPoints(pts)} />
              <lineBasicMaterial color="#E1E4E8" transparent opacity={0.85} />
            </line>
          ))}
        </group>

        {/* Project Hologram Header Label */}
        <mesh position={[0, 1.8, 0]}>
          <planeGeometry args={[1.6, 0.4]} />
          <meshBasicMaterial color="#AEB4BC" transparent opacity={0.28} />
        </mesh>
        <pointLight position={[0, 1.5, 0]} color="#FFFFFF" intensity={9} distance={6} />
      </group>

      {/* ========================================================= */}
      {/* 03. PROJECT B: NASA EXOPLANETS (THE EXPLORATION FIELD)   */}
      {/* ========================================================= */}
      <group
        position={[-1.8, 0.4, 3.8]}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
        onClick={(e) => {
          e.stopPropagation();
          playAudioClick();
          openProjectById("exoplanet-discovery");
        }}
      >
        <mesh position={[0, -0.5, 0]}>
          <cylinderGeometry args={[1.6, 1.8, 0.8, 32]} />
          <meshStandardMaterial color="#17191D" metalness={0.92} roughness={0.18} />
        </mesh>

        {/* Central Host Star */}
        <mesh position={[0, 0.5, 0]}>
          <sphereGeometry args={[0.35, 24, 24]} />
          <meshStandardMaterial
            color="#FFFFFF"
            emissive="#E1E4E8"
            emissiveIntensity={2.0}
          />
        </mesh>

        {/* Orbiting Planets & Ellipses */}
        <group ref={nasaOrreryRef} position={[0, 0.5, 0]}>
          {orreryPlanets.map((p, i) => (
            <mesh key={i} position={[p.r, 0, 0]}>
              <sphereGeometry args={[p.size, 16, 16]} />
              <meshStandardMaterial color={p.color} metalness={0.92} roughness={0.14} />
            </mesh>
          ))}
        </group>

        {/* Kepler Orbital Rings */}
        {orreryPlanets.map((p, i) => (
          <mesh key={i} position={[0, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[p.r - 0.015, p.r + 0.015, 48]} />
            <meshBasicMaterial color="#AEB4BC" transparent opacity={0.45} />
          </mesh>
        ))}

        <pointLight position={[0, 1.5, 0]} color="#E1E4E8" intensity={9} distance={6} />
      </group>

      {/* ========================================================= */}
      {/* 04. PROJECT C: HARMONIX (THE SOUND ARCHITECTURE)          */}
      {/* ========================================================= */}
      <group
        position={[1.8, 0.4, 3.8]}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
        onClick={(e) => {
          e.stopPropagation();
          playAudioClick();
          openProjectById("harmonix-music");
        }}
      >
        <mesh position={[0, -0.5, 0]}>
          <cylinderGeometry args={[1.6, 1.8, 0.8, 32]} />
          <meshStandardMaterial color="#17191D" metalness={0.92} roughness={0.18} />
        </mesh>

        {/* 16 Audio Equalizer Towers */}
        <group ref={harmonixTowersRef} position={[0, 0.1, 0]}>
          {harmonixTowerHeights.map((_, i) => {
            const angle = (i / 16) * Math.PI * 2;
            const r = 0.9;
            return (
              <mesh key={i} position={[Math.cos(angle) * r, 0.4, Math.sin(angle) * r]}>
                <boxGeometry args={[0.15, 0.8, 0.15]} />
                <meshPhysicalMaterial
                  color="#E1E4E8"
                  emissive="#AEB4BC"
                  emissiveIntensity={i % 2 === 0 ? 0.9 : 0.45}
                  metalness={0.96}
                  roughness={0.08}
                  clearcoat={1.0}
                />
              </mesh>
            );
          })}
        </group>

        <pointLight position={[0, 1.5, 0]} color="#FFFFFF" intensity={9} distance={6} />
      </group>

      {/* ========================================================= */}
      {/* 05. PROJECT D: WELLORA (THE LIVING SYSTEM)                */}
      {/* ========================================================= */}
      <group
        position={[5.2, 0.4, 0]}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
        onClick={(e) => {
          e.stopPropagation();
          playAudioClick();
          openProjectById("wellora-fitness");
        }}
      >
        <mesh position={[0, -0.5, 0]}>
          <cylinderGeometry args={[1.6, 1.8, 0.8, 32]} />
          <meshStandardMaterial color="#17191D" metalness={0.92} roughness={0.18} />
        </mesh>

        {/* 4-Tier Layered Server Cabinet */}
        <group ref={welloraStackRef} position={[0, 0.2, 0]}>
          {[0, 0.35, 0.7, 1.05].map((y, i) => (
            <mesh key={i} position={[0, y, 0]}>
              <boxGeometry args={[1.2, 0.18, 1.2]} />
              <meshStandardMaterial
                color={i === 3 ? "#E1E4E8" : "#454A50"}
                emissive={i === 3 ? "#AEB4BC" : "#000000"}
                emissiveIntensity={i === 3 ? 0.95 : 0}
                metalness={0.95}
                roughness={0.12}
              />
            </mesh>
          ))}
        </group>

        <pointLight position={[0, 1.5, 0]} color="#E1E4E8" intensity={9} distance={6} />
      </group>
    </group>
  );
}
