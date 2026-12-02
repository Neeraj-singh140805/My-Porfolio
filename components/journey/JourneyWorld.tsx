"use client";

import React, { useRef, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { JourneyCamera } from "./JourneyCamera";
import { cameraSplinePath } from "./cameraPaths";

// Modular 8 Cinematic Scenes
import { Scene01Invitation } from "./scenes/Scene01Invitation";
import { Scene02Passage } from "./scenes/Scene02Passage";
import { Scene03Origin } from "./scenes/Scene03Origin";
import { Scene04Creations } from "./scenes/Scene04Creations";
import { Scene05Intelligence } from "./scenes/Scene05Intelligence";
import { Scene06Engineering } from "./scenes/Scene06Engineering";
import { Scene07Achievements } from "./scenes/Scene07Achievements";
import { Scene09SecretCore as Scene08SecretCore } from "./scenes/Scene09SecretCore";

// Cinematic Scene-to-Scene Connectors
import { CinematicConnectors } from "./scenes/CinematicConnectors";
import { AmbientSpaceDust } from "./scenes/AmbientSpaceDust";

function JourneyEnvironments() {
  const signalThreadRef = useRef<THREE.Points>(null);

  // Continuous silver-chrome guide thread connecting all 8 scenes
  const threadPoints = useMemo(() => {
    return cameraSplinePath.getPoints(320);
  }, []);

  const particlePositions = useMemo(() => {
    const pos = new Float32Array(threadPoints.length * 3);
    threadPoints.forEach((pt, i) => {
      pos[i * 3] = pt.x;
      pos[i * 3 + 1] = pt.y - 0.28; // positioned slightly under the camera path
      pos[i * 3 + 2] = pt.z;
    });
    return pos;
  }, [threadPoints]);

  return (
    <>
      {/* ========================================================= */}
      {/* GLOBAL CINEMATIC MONOCHROME LIGHTING & OBSIDIAN FOG       */}
      {/* ========================================================= */}
      <fog attach="fog" args={["#050505", 8, 92]} />
      <ambientLight intensity={0.46} color="#17191D" />

      {/* Soft White Studio Key Directional Light */}
      <directionalLight
        position={[14, 24, 20]}
        intensity={2.6}
        color="#FFFFFF"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0001}
      />

      {/* Cool Silver Rim Directional Light for Chrome Specular Edge Separation */}
      <directionalLight position={[-16, 6, -14]} intensity={1.9} color="#E1E4E8" />

      {/* Low Graphite Under-Bounce Light for Mechanical Undercarriage Definition */}
      <directionalLight position={[0, -14, -40]} intensity={0.85} color="#AEB4BC" />

      {/* Subtle Overhead Brushed Silver Volumetric Fill */}
      <pointLight position={[0, 18, -110]} intensity={16} color="#E1E4E8" distance={170} />

      {/* Floating Ambient Silver Dust & Micro-Debris Field */}
      <AmbientSpaceDust />

      {/* Persistent Brushed Silver Energy Guide Thread */}
      <points ref={signalThreadRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.12}
          color="#E1E4E8"
          transparent
          opacity={0.72}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* ========================================================= */}
      {/* THE 8 CINEMATIC 3D ENVIRONMENTS                           */}
      {/* ========================================================= */}
      <Scene01Invitation />
      <Scene02Passage />
      <Scene03Origin />
      <Scene04Creations />
      <Scene05Intelligence />
      <Scene06Engineering />
      <Scene07Achievements />
      <Scene08SecretCore />

      {/* ========================================================= */}
      {/* CINEMATIC CONNECTORS & TRANSITIONS                        */}
      {/* ========================================================= */}
      <CinematicConnectors />
    </>
  );
}

export function JourneyWorld() {
  return (
    <div className="fixed inset-0 w-full h-full bg-[#050505] z-0 overflow-hidden select-none">
      <Canvas
        shadows
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          alpha: false,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
        camera={{ position: [0, 0.4, 28], fov: 46 }}
        dpr={[1, 1.8]}
      >
        <color attach="background" args={["#050505"]} />
        <JourneyCamera />
        <JourneyEnvironments />
      </Canvas>
    </div>
  );
}
