"use client";

import React, { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export interface SecretCoreWaypoint {
  id: number; // 0 to 6 (Levels 00 to 06)
  levelTag: string;
  name: string;
  shortName: string;
  zPos: number;
  cameraPos: [number, number, number];
  lookAt: [number, number, number];
  description: string;
}

export const SECRET_CORE_WAYPOINTS: SecretCoreWaypoint[] = [
  {
    id: 0,
    levelTag: "LEVEL 00",
    name: "LEVEL 00 // THE UNKNOWN",
    shortName: "00 UNKNOWN",
    zPos: 16,
    cameraPos: [0, 0, 16],
    lookAt: [0, 0, 8],
    description: "Dark opening, distant electric-blue signal, concentric chrome rings, and mechanical iris.",
  },
  {
    id: 1,
    levelTag: "LEVEL 01",
    name: "LEVEL 01 // IDENTITY CHAMBER",
    shortName: "01 IDENTITY",
    zPos: -8,
    cameraPos: [0.3, -0.2, -8],
    lookAt: [0, 0.4, -18],
    description: "Cathedral fluted columns, rotating gyro core, and identity reveal of Neeraj Singh.",
  },
  {
    id: 2,
    levelTag: "LEVEL 02",
    name: "LEVEL 02 // THE PROJECT VAULT",
    shortName: "02 VAULT",
    zPos: -43,
    cameraPos: [0, 0.9, -40],
    lookAt: [0, -0.3, -48],
    description: "4 physical 3D pedestals: Zomato (city grid), NASA (planetary orrery), Harmonix (audio towers), and Wellora (medical stack).",
  },
  {
    id: 3,
    levelTag: "LEVEL 03",
    name: "LEVEL 03 // INTELLIGENCE CORE",
    shortName: "03 INTELLIGENCE",
    zPos: -74,
    cameraPos: [0, 0, -71],
    lookAt: [0, 0, -80],
    description: "Hexagonal neural supercomputer with 16 active nodes and traveling synaptic pulse conduits.",
  },
  {
    id: 4,
    levelTag: "LEVEL 04",
    name: "LEVEL 04 // ENGINEERING ENGINE",
    shortName: "04 SYSTEMS",
    zPos: -106,
    cameraPos: [2.4, 1.4, -103],
    lookAt: [0, 0, -107],
    description: "5-tier exploded server mainframe chassis with moving hydraulic piston arms and bus conduits.",
  },
  {
    id: 5,
    levelTag: "LEVEL 05",
    name: "LEVEL 05 // THE HUMAN",
    shortName: "05 THE HUMAN",
    zPos: -138,
    cameraPos: [-0.6, -0.1, -134],
    lookAt: [1.6, 0.5, -144],
    description: "Quiet observatory hall, monumental portal ring (R=3.8m), floating megaliths, and lone engineer silhouette.",
  },
  {
    id: 6,
    levelTag: "LEVEL 06",
    name: "LEVEL 06 // THE SECRET CORE",
    shortName: "06 SECRET CORE",
    zPos: -174,
    cameraPos: [0, 0.2, -169],
    lookAt: [0, 0.4, -175],
    description: "The Climax: 8 dilating chrome containment petals, radiant crystalline hypercube, and core revelation.",
  },
];

interface SecretCoreCameraControllerProps {
  progress: number; // 0.0 to 1.0 along the continuous journey
  selectedProjectPod: "zomato" | "nasa" | "harmonix" | "wellora" | null;
  mousePos: { x: number; y: number };
  onUpdateZ: (z: number) => void;
  onUpdateActiveChamber: (chamberId: number) => void; // 0 to 6
}

export function SecretCoreCameraController({
  progress,
  selectedProjectPod,
  mousePos,
  onUpdateZ,
  onUpdateActiveChamber,
}: SecretCoreCameraControllerProps) {
  const { camera } = useThree();
  const currentPos = useRef(new THREE.Vector3(0, 0, 16));
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 8));

  // Dynamic 3D Catmull-Rom Spline Curve covering Level 00 (+16) through Level 06 (-174)
  const cameraSplinePath = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 16), // Level 00: The Unknown (Portal eye-level)
      new THREE.Vector3(0.18, -0.05, 9), // Passing through mechanical iris
      new THREE.Vector3(0.3, -0.2, -8), // Level 01: Identity Chamber
      new THREE.Vector3(-0.35, 0.25, -25), // Banking into Project Vault corridor
      new THREE.Vector3(0, 0.9, -40), // Level 02: High panoramic vantage of Project Vault
      new THREE.Vector3(0.25, 0.1, -58), // Passing into intelligence conduit
      new THREE.Vector3(0, 0, -71), // Level 03: Gliding through center of Neural Core
      new THREE.Vector3(-0.3, 0.35, -92), // Approaching heavy engineering mainframe
      new THREE.Vector3(2.4, 1.4, -103), // Level 04: Elevated isometric view of server chassis
      new THREE.Vector3(0.5, 0.1, -122), // Gliding past industrial bulkhead
      new THREE.Vector3(-0.6, -0.1, -134), // Level 05: Observatory balcony by lone engineer
      new THREE.Vector3(-0.15, 0.05, -156), // Passing through final containment airlock
      new THREE.Vector3(0, 0.2, -169), // Level 06: Secret Core approach & crystalline hypercube
    ]);
  }, []);

  // Focused 3D camera orbits for each individual project pedestal in Level 02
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

  // Doorway airlock Z coordinates where subtle mechanical traversal rumble occurs
  const doorwayZCoordinates = [10, -22, -54, -88, -122, -156];

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    let targetPos = new THREE.Vector3();
    let targetLook = new THREE.Vector3();

    if (selectedProjectPod && projectPodAngles[selectedProjectPod]) {
      // Focused on an individual project pedestal in Level 02
      const podConfig = projectPodAngles[selectedProjectPod];
      targetPos.set(...podConfig.pos);
      targetLook.set(...podConfig.lookAt);

      // Subtle orbital float around the pedestal
      targetPos.x += Math.sin(time * 0.5) * 0.12;
      targetPos.y += Math.cos(time * 0.4) * 0.06;
    } else {
      // Continuous Spline Traversal based on progress (0.0 to 1.0)
      const clampedProgress = THREE.MathUtils.clamp(progress, 0, 1);
      targetPos = cameraSplinePath.getPointAt(clampedProgress);

      // Tangent vector points forward along the curved passage
      const tangent = cameraSplinePath.getTangentAt(clampedProgress).normalize();
      targetLook = new THREE.Vector3().copy(targetPos).add(tangent.multiplyScalar(7));

      // Damped mouse parallax
      targetPos.x += mousePos.x * 0.35;
      targetPos.y += -mousePos.y * 0.22;

      // Controlled subtle mechanical rumble when crossing through heavy bulkheads
      const currentZPos = targetPos.z;
      doorwayZCoordinates.forEach((doorZ) => {
        const dist = Math.abs(currentZPos - doorZ);
        if (dist < 1.8) {
          const shakeFactor = (1.8 - dist) * 0.01;
          targetPos.x += (Math.random() - 0.5) * shakeFactor;
          targetPos.y += (Math.random() - 0.5) * shakeFactor;
        }
      });
    }

    // Heavy mechanical inertia damping (0.055 lerp rate gives tangible weight)
    currentPos.current.lerp(targetPos, 0.055);
    currentLookAt.current.lerp(targetLook, 0.055);

    camera.position.copy(currentPos.current);
    camera.lookAt(currentLookAt.current);

    // Notify parent component of current Z
    const z = currentPos.current.z;
    onUpdateZ(z);

    // Determine nearest active chamber (0 to 6)
    let closestChamberId = 0;
    let minDistance = Infinity;
    SECRET_CORE_WAYPOINTS.forEach((wp) => {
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
