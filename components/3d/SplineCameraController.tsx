"use client";

import React, { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export interface ChamberWaypoint {
  id: number;
  name: string;
  shortName: string;
  zPos: number;
  cameraPos: [number, number, number];
  lookAt: [number, number, number];
  description: string;
}

export const CHAMBER_WAYPOINTS: ChamberWaypoint[] = [
  {
    id: 1,
    name: "01 // ENTER THE MACHINE",
    shortName: "ENTRY",
    zPos: 16,
    cameraPos: [0, 0, 16],
    lookAt: [0, 0, 8],
    description: "Concentric octagonal bulkheads, floor runway lights, and mechanical iris.",
  },
  {
    id: 2,
    name: "02 // IDENTITY CORE",
    shortName: "IDENTITY",
    zPos: -8,
    cameraPos: [0.3, -0.2, -8],
    lookAt: [0, 0.4, -18],
    description: "Cathedral fluted columns, multi-axis chrome gyro-core, and identity reveal.",
  },
  {
    id: 3,
    name: "03 // PROJECT VAULT",
    shortName: "PROJECTS",
    zPos: -43,
    cameraPos: [0, 0.9, -40],
    lookAt: [0, -0.3, -48],
    description: "4 distinct 3D project pedestals: Zomato, NASA, Harmonix, and Wellora.",
  },
  {
    id: 4,
    name: "04 // INTELLIGENCE CORE",
    shortName: "AI/ML",
    zPos: -74,
    cameraPos: [0, 0, -71],
    lookAt: [0, 0, -80],
    description: "16-node active neural network with traveling synaptic pulses.",
  },
  {
    id: 5,
    name: "05 // ENGINEERING ENGINE",
    shortName: "SYSTEMS",
    zPos: -106,
    cameraPos: [2.4, 1.4, -103],
    lookAt: [0, 0, -107],
    description: "5-tier exploded server chassis with moving hydraulic piston arms.",
  },
  {
    id: 6,
    name: "06 // ABOUT VISTA",
    shortName: "ABOUT",
    zPos: -138,
    cameraPos: [-0.6, -0.1, -134],
    lookAt: [1.6, 0.5, -144],
    description: "Monumental portal ring, floating megaliths, and lone engineer silhouette.",
  },
  {
    id: 7,
    name: "07 // EXIT APERTURE",
    shortName: "TRANSMISSION",
    zPos: -170,
    cameraPos: [0, 0, -166],
    lookAt: [0, 0, -176],
    description: "Final illuminated exit portal, mission completion, and contact console.",
  },
];

interface SplineCameraControllerProps {
  progress: number; // 0 to 1 along the continuous journey
  selectedProjectPod: "zomato" | "nasa" | "harmonix" | "wellora" | null;
  mousePos: { x: number; y: number };
  onUpdateZ: (z: number) => void;
  onUpdateActiveChamber: (chamberId: number) => void;
}

export function SplineCameraController({
  progress,
  selectedProjectPod,
  mousePos,
  onUpdateZ,
  onUpdateActiveChamber,
}: SplineCameraControllerProps) {
  const { camera } = useThree();
  const currentPos = useRef(new THREE.Vector3(0, 0, 16));
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 8));

  // Dynamic 3D Spline Curve with distinct heights, banking angles, and passage curves
  const cameraSplinePath = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 16), // Chamber 1: Entry Tunnel Eye-Level
      new THREE.Vector3(0.2, -0.05, 9), // Passing through first iris door
      new THREE.Vector3(0.3, -0.2, -8), // Chamber 2: Identity Core (sweeping up at gyro)
      new THREE.Vector3(-0.4, 0.2, -25), // Banking into vault corridor
      new THREE.Vector3(0, 0.9, -40), // Chamber 3: High panoramic vantage of Project Vault
      new THREE.Vector3(0.3, 0.1, -58), // Passing into intelligence conduit
      new THREE.Vector3(0, 0, -71), // Chamber 4: Gliding into center of Neural Core
      new THREE.Vector3(-0.3, 0.3, -92), // Approaching heavy engineering vault
      new THREE.Vector3(2.4, 1.4, -103), // Chamber 5: Isometric 3/4 elevated view of chassis
      new THREE.Vector3(0.6, 0.1, -123), // Gliding past industrial bulkhead
      new THREE.Vector3(-0.6, -0.1, -134), // Chamber 6: Low human eye-level by observation balcony
      new THREE.Vector3(-0.2, 0.05, -154), // Final transit archway
      new THREE.Vector3(0, 0, -166), // Chamber 7: Facing illuminated exit portal
    ]);
  }, []);

  // Focused 3D camera orbits for each individual project pedestal in Chamber 3
  const projectPodAngles: Record<
    "zomato" | "nasa" | "harmonix" | "wellora",
    { pos: [number, number, number]; lookAt: [number, number, number] }
  > = {
    zomato: {
      pos: [-4.5, 0.35, -40.5],
      lookAt: [-4.5, -0.2, -43],
    },
    nasa: {
      pos: [-1.5, 0.45, -40.5],
      lookAt: [-1.5, -0.1, -43],
    },
    harmonix: {
      pos: [1.5, 0.4, -40.5],
      lookAt: [1.5, -0.1, -43],
    },
    wellora: {
      pos: [4.5, 0.45, -40.5],
      lookAt: [4.5, -0.1, -43],
    },
  };

  // Doorway Z coordinates where subtle mechanical traversal rumble occurs
  const doorwayZCoordinates = [10, -22, -54, -88, -122, -156];

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    let targetPos = new THREE.Vector3();
    let targetLook = new THREE.Vector3();

    if (selectedProjectPod && projectPodAngles[selectedProjectPod]) {
      // Focused on a project pedestal in Chamber 3
      const podConfig = projectPodAngles[selectedProjectPod];
      targetPos.set(...podConfig.pos);
      targetLook.set(...podConfig.lookAt);

      // Subtle orbital sway around the pedestal
      targetPos.x += Math.sin(time * 0.5) * 0.15;
      targetPos.y += Math.cos(time * 0.4) * 0.08;
    } else {
      // Continuous Spline Traversal based on progress (0 to 1)
      const clampedProgress = THREE.MathUtils.clamp(progress, 0, 1);
      targetPos = cameraSplinePath.getPointAt(clampedProgress);

      // Tangent vector points forward along the curved passage
      const tangent = cameraSplinePath.getTangentAt(clampedProgress).normalize();
      targetLook = new THREE.Vector3().copy(targetPos).add(tangent.multiplyScalar(7));

      // Damped pointer parallax
      targetPos.x += mousePos.x * 0.4;
      targetPos.y += -mousePos.y * 0.25;

      // Controlled subtle mechanical rumble when crossing through doorways
      const currentZPos = targetPos.z;
      doorwayZCoordinates.forEach((doorZ) => {
        const dist = Math.abs(currentZPos - doorZ);
        if (dist < 1.8) {
          const shakeFactor = (1.8 - dist) * 0.012;
          targetPos.x += (Math.random() - 0.5) * shakeFactor;
          targetPos.y += (Math.random() - 0.5) * shakeFactor;
        }
      });
    }

    // Heavy mechanical inertia damping (0.05 lerp rate gives tangible weight)
    currentPos.current.lerp(targetPos, 0.055);
    currentLookAt.current.lerp(targetLook, 0.055);

    camera.position.copy(currentPos.current);
    camera.lookAt(currentLookAt.current);

    // Notify parent component of current Z
    const z = currentPos.current.z;
    onUpdateZ(z);

    // Determine nearest active chamber
    let closestChamberId = 1;
    let minDistance = Infinity;
    CHAMBER_WAYPOINTS.forEach((wp) => {
      const d = Math.abs(z - wp.zPos);
      if (d < minDistance) {
        minDistance = d;
        closestChamberId = wp.id;
      }
    });
    onUpdateActiveChamber(closestChamberId);
  });

  return null;
}
