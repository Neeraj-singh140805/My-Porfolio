"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { DISTRICTS, DistrictId, useCity } from "@/lib/cityContext";

export function CityEnvironment() {
  const { activeDistrict, targetDistrict, goToDistrict, setHoveredBuilding } = useCity();

  // Traffic / Data Stream Pulse
  const trafficLinesRef = useRef<THREE.LineSegments>(null);

  // Procedural Background Buildings (InstancedMesh for max 60FPS)
  const bgBuildingsCount = 110;
  const { bgTransforms } = useMemo(() => {
    const transforms: { pos: [number, number, number]; scale: [number, number, number] }[] = [];

    // Outer perimeter rings
    for (let i = 0; i < bgBuildingsCount; i++) {
      const angle = (i / bgBuildingsCount) * Math.PI * 2;
      const radius = 26 + Math.random() * 22; // Keep center open for districts
      const x = Math.cos(angle) * radius + (Math.random() - 0.5) * 5;
      const z = Math.sin(angle) * radius + (Math.random() - 0.5) * 5;

      const width = 1.6 + Math.random() * 2.2;
      const depth = 1.6 + Math.random() * 2.2;
      const height = 4.0 + Math.random() * 16.0;

      transforms.push({
        pos: [x, height / 2, z],
        scale: [width, height, depth],
      });
    }

    return { bgTransforms: transforms };
  }, []);

  const instancedMeshRef = useRef<THREE.InstancedMesh>(null);

  React.useEffect(() => {
    if (!instancedMeshRef.current) return;
    const dummy = new THREE.Object3D();

    bgTransforms.forEach((t, i) => {
      dummy.position.set(...t.pos);
      dummy.scale.set(...t.scale);
      dummy.updateMatrix();
      instancedMeshRef.current?.setMatrixAt(i, dummy.matrix);
    });

    instancedMeshRef.current.instanceMatrix.needsUpdate = true;
  }, [bgTransforms]);

  // Arterial Data Stream Highway lines
  const { linePositions, lineColors } = useMemo(() => {
    const points: number[] = [];
    const colors: number[] = [];

    // Connect District 00 (Center) to all 5 districts
    const districtKeys: DistrictId[] = ["projects", "research", "workshop", "origin", "connection"];

    districtKeys.forEach((key) => {
      const d = DISTRICTS[key];
      const start = [0, 0.05, 0];
      const end = [d.position[0], 0.05, d.position[2]];

      points.push(start[0], start[1], start[2], end[0], end[1], end[2]);

      // Cyan to district color
      const hex = d.color;
      const c = new THREE.Color(hex);
      colors.push(0.2, 0.8, 1.0, c.r, c.g, c.b);
    });

    return {
      linePositions: new Float32Array(points),
      lineColors: new Float32Array(colors),
    };
  }, []);

  // Per-frame subtle data stream pulse
  useFrame(({ clock }) => {
    if (typeof document !== "undefined" && document.hidden) return;
    if (trafficLinesRef.current) {
      const t = clock.getElapsedTime();
      const mat = trafficLinesRef.current.material as THREE.LineBasicMaterial;
      if (mat) {
        mat.opacity = 0.5 + Math.sin(t * 2.5) * 0.25;
      }
    }
  });

  return (
    <group>
      {/* City Fog & Atmosphere */}
      <fog attach="fog" args={["#03050C", 14, 60]} />

      {/* Atmospheric Lighting */}
      <ambientLight intensity={0.4} color="#1e1b4b" />
      <directionalLight position={[15, 30, 20]} intensity={1.2} color="#a5f3fc" />
      <directionalLight position={[-15, 20, -20]} intensity={0.6} color="#c084fc" />

      {/* Reflective Ground Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial
          color="#04060E"
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* Grid Lines Overlay */}
      <gridHelper
        args={[100, 50, "#083344", "#0f172a"]}
        position={[0, 0.01, 0]}
      />

      {/* Background City Buildings (Instanced) */}
      <instancedMesh
        ref={instancedMeshRef}
        args={[undefined, undefined, bgBuildingsCount]}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color="#080c16"
          roughness={0.3}
          metalness={0.7}
          emissive="#030814"
          emissiveIntensity={0.2}
        />
      </instancedMesh>

      {/* Arterial Data Highways */}
      <lineSegments ref={trafficLinesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[lineColors, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.7}
          linewidth={2}
        />
      </lineSegments>

      {/* District Holographic Landing Pads */}
      {(["projects", "research", "workshop", "origin", "connection"] as DistrictId[]).map((id) => {
        const d = DISTRICTS[id];
        const isSelected = targetDistrict === id || activeDistrict === id;

        return (
          <group key={id} position={d.position}>
            {/* Glowing Ground Ring */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
              <ringGeometry args={[2.2, 2.5, 32]} />
              <meshBasicMaterial
                color={d.color}
                transparent
                opacity={isSelected ? 0.9 : 0.4}
              />
            </mesh>

            {/* Inner Subtle Glow Disc */}
            <mesh
              rotation={[-Math.PI / 2, 0, 0]}
              position={[0, 0.02, 0]}
              onClick={() => goToDistrict(id)}
              onPointerOver={() => {
                if (typeof document !== "undefined") document.body.style.cursor = "pointer";
                setHoveredBuilding(d.name);
              }}
              onPointerOut={() => {
                if (typeof document !== "undefined") document.body.style.cursor = "default";
                setHoveredBuilding(null);
              }}
            >
              <circleGeometry args={[2.2, 32]} />
              <meshBasicMaterial
                color={d.color}
                transparent
                opacity={isSelected ? 0.18 : 0.05}
              />
            </mesh>

            {/* Ground Light Beacon */}
            <pointLight
              color={d.color}
              intensity={isSelected ? 3.5 : 1.2}
              distance={8}
              position={[0, 1.2, 0]}
            />
          </group>
        );
      })}
    </group>
  );
}
