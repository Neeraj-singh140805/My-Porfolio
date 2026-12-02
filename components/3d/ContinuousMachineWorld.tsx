"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Custom Energy Pulse Shader for traveling electric conduits
const EnergyConduitShader = {
  uniforms: {
    uTime: { value: 0 },
    uColor: { value: new THREE.Color("#287BFF") },
    uSecondary: { value: new THREE.Color("#70DFFF") },
  },
  vertexShader: `
    varying vec2 vUv;
    varying vec3 vNormal;
    void main() {
      vUv = uv;
      vNormal = normalize(normalMatrix * normal);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform vec3 uColor;
    uniform vec3 uSecondary;
    varying vec2 vUv;
    varying vec3 vNormal;

    void main() {
      float pulse = sin(vUv.x * 24.0 - uTime * 5.0);
      float pulse2 = cos(vUv.x * 16.0 + uTime * 3.0);
      float energy = pow(max(0.0, pulse * 0.7 + pulse2 * 0.3), 3.0) * 2.2;
      float rim = 1.0 - max(0.0, dot(vNormal, vec3(0.0, 0.0, 1.0)));
      vec3 col = mix(uColor, uSecondary, sin(vUv.x * 10.0 + uTime) * 0.5 + 0.5);
      gl_FragColor = vec4(col * (1.0 + energy + pow(rim, 2.0) * 0.5), 0.9);
    }
  `,
};

interface ContinuousWorldProps {
  currentZ: number; // camera current Z position
  selectedProjectPod: "zomato" | "nasa" | "harmonix" | "wellora" | null;
  onSelectProjectPod: (pod: "zomato" | "nasa" | "harmonix" | "wellora" | null) => void;
  hoveredNeuralNode: number | null;
  onHoverNeuralNode: (id: number | null) => void;
  activeAiMode: "attention" | "loss" | "tokenizer" | "rag";
  chassisExploded: boolean;
}

export function ContinuousMachineWorld({
  currentZ,
  selectedProjectPod,
  onSelectProjectPod,
  hoveredNeuralNode,
  onHoverNeuralNode,
  activeAiMode,
  chassisExploded,
}: ContinuousWorldProps) {
  // References for continuous animation
  const conduitShaderRef = useRef<THREE.ShaderMaterial>(null);
  const entryIrisRef = useRef<THREE.Group>(null);
  const entryPistonsRef = useRef<THREE.Group>(null);
  const identityGyroRef = useRef<THREE.Group>(null);
  const identityGearsRef = useRef<THREE.Group>(null);
  const zomatoGroupRef = useRef<THREE.Group>(null);
  const nasaOrreryRef = useRef<THREE.Group>(null);
  const harmonixTowersRef = useRef<THREE.Group>(null);
  const harmonixWaveRef = useRef<THREE.Mesh>(null);
  const welloraStackRef = useRef<THREE.Group>(null);
  const neuralSignalParticlesRef = useRef<THREE.Points>(null);
  const serverPistonsRef = useRef<THREE.Group>(null);
  const serverBusRef = useRef<THREE.Points>(null);
  const aboutPortalRingRef = useRef<THREE.Group>(null);
  const exitPortalBladesRef = useRef<THREE.Group>(null);

  // 1. Heavy Octagonal Bulkhead Frames between chambers (Z: +22 to -175)
  const bulkheadDoors = useMemo(() => {
    return [
      { z: 10, label: "AIRLOCK 01 // ENTRY TO IDENTITY" },
      { z: -22, label: "AIRLOCK 02 // IDENTITY TO VAULT" },
      { z: -54, label: "AIRLOCK 03 // VAULT TO INTELLIGENCE" },
      { z: -88, label: "AIRLOCK 04 // INTELLIGENCE TO SYSTEMS" },
      { z: -122, label: "AIRLOCK 05 // SYSTEMS TO VISTA" },
      { z: -156, label: "AIRLOCK 06 // VISTA TO TRANSMISSION" },
    ];
  }, []);

  // 2. Chamber 3: Zomato Delivery Arcs & Packets (at X = -4.5, Z = -43)
  const zomatoArcs = useMemo(() => {
    const list: THREE.Vector3[][] = [];
    const hub = new THREE.Vector3(-4.5, -0.4, -43);
    const dropLocations = [
      new THREE.Vector3(-5.8, -0.6, -41.2),
      new THREE.Vector3(-3.2, -0.6, -41.5),
      new THREE.Vector3(-5.5, -0.6, -44.8),
      new THREE.Vector3(-3.4, -0.6, -44.5),
    ];
    dropLocations.forEach((dest) => {
      const mid = new THREE.Vector3().addVectors(hub, dest).multiplyScalar(0.5);
      mid.y += 0.85; // trajectory peak
      const curve = new THREE.QuadraticBezierCurve3(hub, mid, dest);
      list.push(curve.getPoints(24));
    });
    return list;
  }, []);

  // 3. Chamber 4: 16 Neural Network Nodes in 4 Architectural Tiers (Z ≈ -74)
  const neuralNetworkNodes = useMemo(() => {
    const nodes: Array<{
      id: number;
      label: string;
      tier: "input" | "attention" | "mlp" | "output";
      pos: [number, number, number];
      color: string;
    }> = [];

    const tiers = [
      { x: -3.0, tier: "input" as const, col: "#287BFF" },
      { x: -1.0, tier: "attention" as const, col: "#70DFFF" },
      { x: 1.0, tier: "mlp" as const, col: "#A855F7" },
      { x: 3.0, tier: "output" as const, col: "#38BDF8" },
    ];

    let counter = 1;
    tiers.forEach((t) => {
      [-1.3, -0.4, 0.4, 1.3].forEach((y) => {
        const zJitter = (Math.random() - 0.5) * 0.9;
        nodes.push({
          id: counter++,
          label: `Node ${counter}`,
          tier: t.tier,
          pos: [t.x, y, -74 + zJitter],
          color: t.col,
        });
      });
    });

    return nodes;
  }, []);

  // Synaptic connections between tiers
  const neuralSynapses = useMemo(() => {
    const links: Array<{ from: [number, number, number]; to: [number, number, number] }> = [];
    // Input -> Attention
    for (let i = 0; i < 4; i++) {
      for (let j = 4; j < 8; j++) {
        links.push({ from: neuralNetworkNodes[i].pos, to: neuralNetworkNodes[j].pos });
      }
    }
    // Attention -> MLP
    for (let i = 4; i < 8; i++) {
      for (let j = 8; j < 12; j++) {
        links.push({ from: neuralNetworkNodes[i].pos, to: neuralNetworkNodes[j].pos });
      }
    }
    // MLP -> Output
    for (let i = 8; i < 12; i++) {
      for (let j = 12; j < 16; j++) {
        links.push({ from: neuralNetworkNodes[i].pos, to: neuralNetworkNodes[j].pos });
      }
    }
    return links;
  }, [neuralNetworkNodes]);

  // Synaptic signal particles
  const [synapticParticlePositions, synapticParticleProgress] = useMemo(() => {
    const count = 54;
    const pos = new Float32Array(count * 3);
    const prog = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      prog[i] = Math.random();
    }
    return [pos, prog];
  }, []);

  // Server Chassis Vertical Bus Particles (Chamber 5: Z ≈ -106)
  const [serverBusPositions, serverBusDirections] = useMemo(() => {
    const count = 40;
    const pos = new Float32Array(count * 3);
    const dirs = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const corner = i % 4;
      const sx = corner === 0 || corner === 1 ? 1.3 : -1.3;
      const sz = corner === 0 || corner === 2 ? 1.3 : -1.3;
      pos[i * 3] = sx;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 3.4;
      pos[i * 3 + 2] = -106 + sz;
      dirs[i] = Math.random() > 0.5 ? 1 : -1;
    }
    return [pos, dirs];
  }, []);

  // Frame Loop for dynamic physics and animations
  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    // Update Energy Conduit Shader
    if (conduitShaderRef.current) {
      conduitShaderRef.current.uniforms.uTime.value = time;
    }

    // Chamber 1: Entry Iris Blades opening as camera approaches Z = 10
    if (entryIrisRef.current) {
      const distToDoor = Math.abs(currentZ - 10);
      const openProgress = THREE.MathUtils.clamp(1.0 - distToDoor / 6.0, 0.15, 1.0);
      entryIrisRef.current.children.forEach((child, idx) => {
        const angle = (idx / 8) * Math.PI * 2;
        child.position.x = Math.cos(angle) * (1.3 + openProgress * 1.1);
        child.position.y = Math.sin(angle) * (1.3 + openProgress * 1.1);
        child.rotation.z = angle + openProgress * 0.6;
      });
    }

    // Chamber 1: Moving hydraulic pistons
    if (entryPistonsRef.current) {
      entryPistonsRef.current.children.forEach((piston, idx) => {
        const offset = Math.sin(time * 2.5 + idx) * 0.15;
        piston.position.y = (idx % 2 === 0 ? 0.8 : -0.8) + offset;
      });
    }

    // Chamber 2: Identity Multi-axis Gyroscope & Gears
    if (identityGyroRef.current) {
      identityGyroRef.current.rotation.z += delta * 0.24;
      identityGyroRef.current.rotation.x = Math.sin(time * 0.4) * 0.12;
      identityGyroRef.current.rotation.y = Math.cos(time * 0.3) * 0.08;
    }
    if (identityGearsRef.current) {
      identityGearsRef.current.rotation.z -= delta * 0.35;
    }

    // Chamber 3: Zomato city stream
    if (zomatoGroupRef.current) {
      zomatoGroupRef.current.rotation.y = time * 0.1;
    }

    // Chamber 3: NASA Orrery
    if (nasaOrreryRef.current) {
      nasaOrreryRef.current.rotation.y += delta * 0.45;
    }

    // Chamber 3: Harmonix Spectrum Equalizer Towers bouncing
    if (harmonixTowersRef.current) {
      harmonixTowersRef.current.children.forEach((tower, idx) => {
        const bounce =
          Math.sin(time * 5.5 + idx * 0.4) * 0.45 +
          Math.cos(time * 3.2 + idx * 0.8) * 0.35 +
          0.9;
        tower.scale.y = Math.max(0.2, bounce);
      });
    }
    if (harmonixWaveRef.current) {
      harmonixWaveRef.current.rotation.z += delta * 0.2;
    }

    // Chamber 3: Wellora floating data layers
    if (welloraStackRef.current) {
      welloraStackRef.current.position.y = Math.sin(time * 1.5) * 0.08;
      welloraStackRef.current.rotation.y = Math.sin(time * 0.5) * 0.15;
    }

    // Chamber 4: Traveling Synaptic Signal Particles
    if (neuralSignalParticlesRef.current && neuralSynapses.length > 0) {
      const positions = neuralSignalParticlesRef.current.geometry.attributes.position.array as Float32Array;
      const count = positions.length / 3;

      for (let i = 0; i < count; i++) {
        synapticParticleProgress[i] += delta * 0.95;
        if (synapticParticleProgress[i] > 1.0) synapticParticleProgress[i] = 0.0;

        const syn = neuralSynapses[i % neuralSynapses.length];
        const p = synapticParticleProgress[i];

        positions[i * 3] = THREE.MathUtils.lerp(syn.from[0], syn.to[0], p);
        positions[i * 3 + 1] = THREE.MathUtils.lerp(syn.from[1], syn.to[1], p);
        positions[i * 3 + 2] = THREE.MathUtils.lerp(syn.from[2], syn.to[2], p);
      }
      neuralSignalParticlesRef.current.geometry.attributes.position.needsUpdate = true;
    }

    // Chamber 5: Exploded Chassis hydraulic pistons
    if (serverPistonsRef.current) {
      const targetExtension = chassisExploded ? 1.0 : 0.3;
      serverPistonsRef.current.children.forEach((arm) => {
        arm.scale.y = THREE.MathUtils.lerp(arm.scale.y, targetExtension, 0.08);
      });
    }

    // Chamber 5: Server bus data flow
    if (serverBusRef.current) {
      const positions = serverBusRef.current.geometry.attributes.position.array as Float32Array;
      const count = positions.length / 3;

      for (let i = 0; i < count; i++) {
        positions[i * 3 + 1] += serverBusDirections[i] * delta * 1.6;
        if (positions[i * 3 + 1] > 2.0) positions[i * 3 + 1] = -2.0;
        else if (positions[i * 3 + 1] < -2.0) positions[i * 3 + 1] = 2.0;
      }
      serverBusRef.current.geometry.attributes.position.needsUpdate = true;
    }

    // Chamber 6: About Monumental Ring
    if (aboutPortalRingRef.current) {
      aboutPortalRingRef.current.rotation.z += delta * 0.06;
    }

    // Chamber 7: Exit Aperture counter-rotation
    if (exitPortalBladesRef.current) {
      exitPortalBladesRef.current.rotation.z -= delta * 0.14;
    }
  });

  return (
    <group>
      {/* ============================================================== */}
      {/* 00. TRANSIT INFRASTRUCTURE: HEAVY BEVELED OCTAGONAL BULKHEADS  */}
      {/* ============================================================== */}
      {bulkheadDoors.map((door, idx) => (
        <group key={idx} position={[0, 0, door.z]}>
          {/* Heavy Beveled Octagonal Doorframe */}
          <mesh>
            <cylinderGeometry args={[3.2, 3.4, 0.6, 8, 1, true]} />
            <meshStandardMaterial
              color="#090E17"
              metalness={0.95}
              roughness={0.15}
              side={THREE.DoubleSide}
            />
          </mesh>

          {/* Electric Blue Luminous Edge Ring */}
          <mesh position={[0, 0, 0.32]}>
            <torusGeometry args={[3.2, 0.035, 12, 48]} />
            <meshBasicMaterial color="#70DFFF" />
          </mesh>

          {/* Lateral Hydraulic Damper Cylinders */}
          {[-1, 1].map((side) => (
            <mesh key={side} position={[side * 3.4, 0, 0]}>
              <cylinderGeometry args={[0.12, 0.12, 1.4, 12]} />
              <meshStandardMaterial color="#C7D0DA" metalness={0.96} roughness={0.1} />
            </mesh>
          ))}
        </group>
      ))}

      {/* ============================================================== */}
      {/* CHAMBER 01: THE ENTRY TUNNEL (Z ≈ +22 to +10)                  */}
      {/* ============================================================== */}
      <group position={[0, 0, 16]}>
        {/* Hexagonal Ribbed Vault Walls */}
        <mesh position={[0, 0, -2]}>
          <cylinderGeometry args={[3.8, 3.8, 12, 6, 1, true]} />
          <meshStandardMaterial
            color="#080C14"
            metalness={0.92}
            roughness={0.25}
            side={THREE.BackSide}
          />
        </mesh>

        {/* Polished Metallic Floor Plates */}
        <mesh position={[0, -2.1, -2]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[5, 12]} />
          <meshPhysicalMaterial
            color="#06090F"
            metalness={0.96}
            roughness={0.12}
            clearcoat={1.0}
            reflectivity={1.0}
          />
        </mesh>

        {/* Dual Floor Runway Lights */}
        {[-1.3, 1.3].map((x) => (
          <mesh key={x} position={[x, -2.08, -2]}>
            <boxGeometry args={[0.1, 0.02, 10]} />
            <meshBasicMaterial color="#287BFF" />
          </mesh>
        ))}

        {/* Central Floating Crystalline Hypercube in Entryway */}
        <group position={[0, 0, -1]}>
          <mesh rotation={[0.4, 0.6, 0]}>
            <octahedronGeometry args={[1.3, 0]} />
            <meshPhysicalMaterial
              color="#D8E2EC"
              metalness={0.9}
              roughness={0.06}
              transmission={0.5}
              thickness={1.0}
              reflectivity={1.0}
              clearcoat={1.0}
            />
          </mesh>
          <mesh rotation={[0.4, 0.6, 0]}>
            <octahedronGeometry args={[1.32, 0]} />
            <meshBasicMaterial color="#70DFFF" wireframe />
          </mesh>
          <pointLight position={[0, 0, 0]} color="#287BFF" intensity={22} distance={8} />
        </group>

        {/* 8 Mechanical Iris Blades at Transition Portal (Z = 10) */}
        <group ref={entryIrisRef} position={[0, 0, -6]}>
          {Array.from({ length: 8 }).map((_, i) => (
            <mesh key={i} rotation={[0, 0, (i / 8) * Math.PI * 2]}>
              <planeGeometry args={[1.4, 0.5]} />
              <meshPhysicalMaterial
                color="#0A0E16"
                metalness={0.96}
                roughness={0.15}
                clearcoat={1.0}
                side={THREE.DoubleSide}
              />
            </mesh>
          ))}
        </group>

        {/* Reciprocating Hydraulic Wall Pistons */}
        <group ref={entryPistonsRef} position={[0, 0, -3]}>
          {[-2.2, 2.2].map((x, xi) => (
            <mesh key={xi} position={[x, 0, 0]}>
              <cylinderGeometry args={[0.08, 0.08, 1.2, 12]} />
              <meshStandardMaterial color="#C7D0DA" metalness={0.96} roughness={0.08} />
            </mesh>
          ))}
        </group>

        {/* Volumetric Spot Cone Light shining down the tunnel */}
        <spotLight
          position={[0, 2.8, 3]}
          target-position={[0, 0, -6]}
          color="#70DFFF"
          intensity={16}
          angle={0.5}
          penumbra={0.7}
          distance={16}
        />
      </group>

      {/* ============================================================== */}
      {/* CHAMBER 02: THE IDENTITY CHAMBER (Z ≈ +6 to -18)               */}
      {/* ============================================================== */}
      <group position={[0, 0, -8]}>
        {/* Cathedral-Scale Architectural Columns */}
        {[-3.6, 3.6].map((x) =>
          [-3.6, 3.6].map((z) => (
            <group key={`${x}-${z}`} position={[x, 0, z]}>
              <mesh>
                <cylinderGeometry args={[0.28, 0.32, 7, 16]} />
                <meshStandardMaterial color="#0A0E16" metalness={0.95} roughness={0.15} />
              </mesh>
              {/* Vertical neon conduit strip on column */}
              <mesh position={[0, 0, 0.3]}>
                <boxGeometry args={[0.04, 6.8, 0.02]} />
                <meshBasicMaterial color="#287BFF" />
              </mesh>
            </group>
          ))
        )}

        {/* Overhead Gantry Trusses */}
        <mesh position={[0, 3.4, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.15, 0.15, 7.5, 8]} />
          <meshStandardMaterial color="#111722" metalness={0.9} roughness={0.3} />
        </mesh>

        {/* Central Multi-Tier Chrome Gyroscope Assembly */}
        <group ref={identityGyroRef}>
          {/* Heavy Outer Chrome Torus Bezel */}
          <mesh>
            <torusGeometry args={[3.2, 0.22, 24, 72]} />
            <meshPhysicalMaterial
              color="#E2E8F0"
              metalness={0.98}
              roughness={0.08}
              clearcoat={1.0}
              reflectivity={1.0}
            />
          </mesh>

          {/* Electric Blue Neon Rim Inset */}
          <mesh position={[0, 0, 0.02]}>
            <torusGeometry args={[3.35, 0.025, 12, 72]} />
            <meshBasicMaterial color="#287BFF" />
          </mesh>

          {/* 12 Outer Mechanical Tooth Brackets */}
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i / 12) * Math.PI * 2;
            return (
              <mesh
                key={i}
                position={[Math.cos(a) * 3.2, Math.sin(a) * 3.2, 0]}
                rotation={[0, 0, a]}
              >
                <boxGeometry args={[0.18, 0.45, 0.25]} />
                <meshStandardMaterial color="#0A0D12" metalness={0.92} roughness={0.2} />
              </mesh>
            );
          })}
        </group>

        {/* Middle Counter-Rotating Gear Ring */}
        <group ref={identityGearsRef}>
          <mesh>
            <torusGeometry args={[2.5, 0.14, 20, 64]} />
            <meshPhysicalMaterial color="#C7D0DA" metalness={0.96} roughness={0.12} clearcoat={0.8} />
          </mesh>
          <mesh position={[0, 0, 0.01]}>
            <torusGeometry args={[2.5, 0.03, 10, 64]} />
            <meshBasicMaterial color="#70DFFF" />
          </mesh>
        </group>

        {/* Central Volumetric Singularity Reactor Light */}
        <pointLight position={[0, 0, 0]} color="#287BFF" intensity={28} distance={14} />
        <pointLight position={[0, 0, -2]} color="#70DFFF" intensity={18} distance={10} />

        {/* Wet-Metal Reflective Dais Platform */}
        <mesh position={[0, -2.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[4.2, 48]} />
          <meshPhysicalMaterial
            color="#06090F"
            metalness={0.98}
            roughness={0.08}
            clearcoat={1.0}
            reflectivity={1.0}
          />
        </mesh>
      </group>

      {/* ============================================================== */}
      {/* CHAMBER 03: THE PROJECT VAULT (Z ≈ -32 to -54)                 */}
      {/* ============================================================== */}
      <group position={[0, 0, -43]}>
        {/* Massive Industrial Hangar Ceiling & Walls */}
        <mesh position={[0, 4.2, 0]}>
          <boxGeometry args={[14, 0.4, 20]} />
          <meshStandardMaterial color="#0A0E16" metalness={0.9} roughness={0.3} />
        </mesh>

        {/* Overhead Yellow/Blue Warning Trusses */}
        {[-6, 0, 6].map((z, zi) => (
          <group key={zi} position={[0, 3.8, z]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.12, 0.12, 13, 8]} />
              <meshStandardMaterial color="#1E293B" metalness={0.9} roughness={0.2} />
            </mesh>
            {/* Hanging Industrial Down-Lights */}
            {[-4.5, -1.5, 1.5, 4.5].map((x, xi) => (
              <spotLight
                key={xi}
                position={[x, 3.6, z]}
                target-position={[x, -1, z]}
                color={xi === 0 ? "#EF4444" : xi === 1 ? "#3B82F6" : xi === 2 ? "#A855F7" : "#06B6D4"}
                intensity={8}
                angle={0.6}
                penumbra={0.7}
                distance={8}
              />
            ))}
          </group>
        ))}

        {/* ------------------------------------------------------------ */}
        {/* 3D PROJECT PEDESTAL 1: ZOMATO (X = -4.5)                     */}
        {/* ------------------------------------------------------------ */}
        <group
          position={[-4.5, 0, 0]}
          onClick={() => onSelectProjectPod("zomato")}
          onPointerOver={(e) => {
            e.stopPropagation();
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            document.body.style.cursor = "default";
          }}
        >
          {/* Hexagonal Metal Pedestal Base */}
          <mesh position={[0, -1.2, 0]}>
            <cylinderGeometry args={[1.5, 1.7, 0.6, 6]} />
            <meshStandardMaterial color="#0F172A" metalness={0.92} roughness={0.2} />
          </mesh>
          <mesh position={[0, -0.88, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[1.3, 1.45, 6]} />
            <meshBasicMaterial color="#EF4444" side={THREE.DoubleSide} />
          </mesh>

          {/* 3D Holographic Cityscape with Skyscrapers */}
          <group ref={zomatoGroupRef} position={[0, -0.5, 0]}>
            {/* City Ground Plate */}
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[2.2, 2.2, 8, 8]} />
              <meshStandardMaterial color="#180709" wireframe transparent opacity={0.6} />
            </mesh>

            {/* Extruded Skyscrapers */}
            {[
              { pos: [-0.6, 0.4, -0.5], size: [0.25, 0.8, 0.25] },
              { pos: [0.5, 0.5, -0.4], size: [0.3, 1.0, 0.3] },
              { pos: [-0.4, 0.3, 0.6], size: [0.22, 0.6, 0.22] },
              { pos: [0.4, 0.35, 0.5], size: [0.28, 0.7, 0.28] },
            ].map((b, bi) => (
              <mesh key={bi} position={b.pos as [number, number, number]}>
                <boxGeometry args={b.size as [number, number, number]} />
                <meshStandardMaterial color="#300A0D" metalness={0.8} roughness={0.3} />
              </mesh>
            ))}

            {/* Central Dispatch Hub Node */}
            <mesh position={[0, 0.1, 0]}>
              <sphereGeometry args={[0.15, 16, 16]} />
              <meshStandardMaterial color="#EF4444" emissive="#DC2626" emissiveIntensity={2.5} />
            </mesh>

            {/* Delivery Trajectory Arcs */}
            {zomatoArcs.map((pts, idx) => (
              <line key={idx}>
                <bufferGeometry attach="geometry" {...new THREE.BufferGeometry().setFromPoints(pts)} />
                <lineBasicMaterial color="#EF4444" transparent opacity={0.75} />
              </line>
            ))}
          </group>

          <pointLight position={[0, 0.4, 0]} color="#EF4444" intensity={12} distance={6} />
        </group>

        {/* ------------------------------------------------------------ */}
        {/* 3D PROJECT PEDESTAL 2: NASA EXOPLANETS (X = -1.5)            */}
        {/* ------------------------------------------------------------ */}
        <group
          position={[-1.5, 0, 0]}
          onClick={() => onSelectProjectPod("nasa")}
          onPointerOver={(e) => {
            e.stopPropagation();
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            document.body.style.cursor = "default";
          }}
        >
          {/* Hexagonal Base */}
          <mesh position={[0, -1.2, 0]}>
            <cylinderGeometry args={[1.5, 1.7, 0.6, 6]} />
            <meshStandardMaterial color="#0F172A" metalness={0.92} roughness={0.2} />
          </mesh>
          <mesh position={[0, -0.88, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[1.3, 1.45, 6]} />
            <meshBasicMaterial color="#3B82F6" side={THREE.DoubleSide} />
          </mesh>

          {/* Detailed Astronomical Orrery Armatures */}
          <group position={[0, -0.3, 0]}>
            {/* Central Star with Coronal Flare */}
            <mesh>
              <sphereGeometry args={[0.42, 28, 28]} />
              <meshStandardMaterial color="#BFDBFE" emissive="#287BFF" emissiveIntensity={2.8} />
            </mesh>

            {/* Revolving Planetary System */}
            <group ref={nasaOrreryRef}>
              {/* Orbit 1: Kepler-452b */}
              <mesh rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[1.05, 1.07, 48]} />
                <meshBasicMaterial color="#3B82F6" transparent opacity={0.5} side={THREE.DoubleSide} />
              </mesh>
              <group position={[1.06, 0, 0]}>
                <mesh>
                  <sphereGeometry args={[0.12, 18, 18]} />
                  <meshStandardMaterial color="#60A5FA" roughness={0.3} />
                </mesh>
                <mesh scale={1.3}>
                  <sphereGeometry args={[0.12, 14, 14]} />
                  <meshBasicMaterial color="#70DFFF" wireframe transparent opacity={0.4} />
                </mesh>
              </group>

              {/* Orbit 2: Gas Giant with Rings */}
              <mesh rotation={[-Math.PI / 2 + 0.15, 0, 0]}>
                <ringGeometry args={[1.65, 1.67, 48]} />
                <meshBasicMaterial color="#2563EB" transparent opacity={0.4} side={THREE.DoubleSide} />
              </mesh>
              <group position={[1.66, 0.1, 0]}>
                <mesh>
                  <sphereGeometry args={[0.2, 20, 20]} />
                  <meshStandardMaterial color="#1D4ED8" roughness={0.2} />
                </mesh>
                <mesh rotation={[Math.PI * 0.35, 0, 0]}>
                  <ringGeometry args={[0.28, 0.42, 32]} />
                  <meshBasicMaterial color="#93C5FD" transparent opacity={0.65} side={THREE.DoubleSide} />
                </mesh>
              </group>
            </group>
          </group>

          <pointLight position={[0, 0.2, 0]} color="#3B82F6" intensity={14} distance={6} />
        </group>

        {/* ------------------------------------------------------------ */}
        {/* 3D PROJECT PEDESTAL 3: HARMONIX (X = +1.5)                   */}
        {/* ------------------------------------------------------------ */}
        <group
          position={[1.5, 0, 0]}
          onClick={() => onSelectProjectPod("harmonix")}
          onPointerOver={(e) => {
            e.stopPropagation();
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            document.body.style.cursor = "default";
          }}
        >
          {/* Hexagonal Base */}
          <mesh position={[0, -1.2, 0]}>
            <cylinderGeometry args={[1.5, 1.7, 0.6, 6]} />
            <meshStandardMaterial color="#0F172A" metalness={0.92} roughness={0.2} />
          </mesh>
          <mesh position={[0, -0.88, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[1.3, 1.45, 6]} />
            <meshBasicMaterial color="#A855F7" side={THREE.DoubleSide} />
          </mesh>

          {/* 3D Synthesizer Equalizer Towers & Laser Waveform */}
          <group position={[0, -0.4, 0]}>
            {/* 18 Bouncing Frequency Spectrum Columns */}
            <group ref={harmonixTowersRef}>
              {Array.from({ length: 16 }).map((_, i) => {
                const a = (i / 16) * Math.PI * 2;
                return (
                  <mesh key={i} position={[Math.cos(a) * 1.1, 0.4, Math.sin(a) * 1.1]}>
                    <boxGeometry args={[0.08, 0.8, 0.08]} />
                    <meshPhysicalMaterial
                      color="#A855F7"
                      emissive="#9333EA"
                      emissiveIntensity={1.8}
                      metalness={0.95}
                      roughness={0.1}
                    />
                  </mesh>
                );
              })}
            </group>

            {/* Undulating Audio Waveform Ribbon */}
            <mesh ref={harmonixWaveRef} rotation={[Math.PI * 0.35, 0, 0]}>
              <torusGeometry args={[1.45, 0.025, 16, 64]} />
              <meshBasicMaterial color="#E879F9" transparent opacity={0.85} />
            </mesh>
          </group>

          <pointLight position={[0, 0.3, 0]} color="#A855F7" intensity={15} distance={6} />
        </group>

        {/* ------------------------------------------------------------ */}
        {/* 3D PROJECT PEDESTAL 4: WELLORA (X = +4.5)                    */}
        {/* ------------------------------------------------------------ */}
        <group
          position={[4.5, 0, 0]}
          onClick={() => onSelectProjectPod("wellora")}
          onPointerOver={(e) => {
            e.stopPropagation();
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            document.body.style.cursor = "default";
          }}
        >
          {/* Hexagonal Base */}
          <mesh position={[0, -1.2, 0]}>
            <cylinderGeometry args={[1.5, 1.7, 0.6, 6]} />
            <meshStandardMaterial color="#0F172A" metalness={0.92} roughness={0.2} />
          </mesh>
          <mesh position={[0, -0.88, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[1.3, 1.45, 6]} />
            <meshBasicMaterial color="#06B6D4" side={THREE.DoubleSide} />
          </mesh>

          {/* Layered Holographic Medical Trays & B-Tree Conduit */}
          <group ref={welloraStackRef} position={[0, -0.3, 0]}>
            {[-0.55, -0.05, 0.45].map((y, idx) => (
              <group key={idx} position={[0, y, 0]}>
                {/* Translucent Medical Tray Plate */}
                <mesh rotation={[-Math.PI / 2, 0, 0]}>
                  <planeGeometry args={[1.7, 1.3]} />
                  <meshPhysicalMaterial
                    color="#042F2E"
                    metalness={0.85}
                    roughness={0.15}
                    transmission={0.65}
                    transparent
                    opacity={0.7}
                    side={THREE.DoubleSide}
                  />
                </mesh>
                {/* Neon Cyan Border */}
                <mesh rotation={[-Math.PI / 2, 0, 0]}>
                  <planeGeometry args={[1.72, 1.32]} />
                  <meshBasicMaterial color="#06B6D4" wireframe />
                </mesh>
              </group>
            ))}

            {/* Vertical Index Rods */}
            {[-0.6, 0.6].map((x, xi) => (
              <mesh key={xi} position={[x, 0, 0]}>
                <cylinderGeometry args={[0.02, 0.02, 1.6, 8]} />
                <meshBasicMaterial color="#70DFFF" />
              </mesh>
            ))}
          </group>

          <pointLight position={[0, 0.2, 0]} color="#06B6D4" intensity={12} distance={6} />
        </group>
      </group>

      {/* ============================================================== */}
      {/* CHAMBER 04: THE INTELLIGENCE CORE (Z ≈ -66 to -88)             */}
      {/* ============================================================== */}
      <group position={[0, 0, -74]}>
        {/* Curved Hexagonal Supercomputer Hall Panels */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[5.2, 5.2, 8, 6, 1, true]} />
          <meshStandardMaterial color="#080C14" metalness={0.94} roughness={0.2} side={THREE.BackSide} />
        </mesh>

        {/* Synaptic Fiber Connections between Layers */}
        {neuralSynapses.map((syn, idx) => {
          const isAttn = activeAiMode === "attention" && idx % 3 === 0;
          return (
            <line key={idx}>
              <bufferGeometry
                attach="geometry"
                {...new THREE.BufferGeometry().setFromPoints([
                  new THREE.Vector3(syn.from[0], syn.from[1], syn.from[2] + 74),
                  new THREE.Vector3(syn.to[0], syn.to[1], syn.to[2] + 74),
                ])}
              />
              <lineBasicMaterial
                color={isAttn ? "#70DFFF" : "#287BFF"}
                transparent
                opacity={isAttn ? 0.75 : 0.25}
                blending={THREE.AdditiveBlending}
              />
            </line>
          );
        })}

        {/* Real-Time Traveling Synaptic Signal Packets */}
        <points ref={neuralSignalParticlesRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[synapticParticlePositions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.085}
            color="#70DFFF"
            transparent
            opacity={0.9}
            blending={THREE.AdditiveBlending}
          />
        </points>

        {/* 16 Neural Network Nodes in Space */}
        {neuralNetworkNodes.map((n) => {
          const isHovered = hoveredNeuralNode === n.id;
          return (
            <group
              key={n.id}
              position={[n.pos[0], n.pos[1], n.pos[2] + 74]}
              onPointerOver={(e) => {
                e.stopPropagation();
                onHoverNeuralNode(n.id);
                document.body.style.cursor = "pointer";
              }}
              onPointerOut={() => {
                onHoverNeuralNode(null);
                document.body.style.cursor = "default";
              }}
            >
              <mesh scale={isHovered ? 1.45 : 1.0}>
                <sphereGeometry args={[0.18, 20, 20]} />
                <meshStandardMaterial
                  color={n.color}
                  emissive={n.color}
                  emissiveIntensity={isHovered ? 2.8 : 1.3}
                  roughness={0.15}
                  metalness={0.8}
                />
              </mesh>
              {/* Outer Wireframe Aura */}
              <mesh scale={isHovered ? 1.8 : 1.35}>
                <sphereGeometry args={[0.18, 12, 12]} />
                <meshBasicMaterial color={n.color} wireframe transparent opacity={isHovered ? 0.8 : 0.3} />
              </mesh>
            </group>
          );
        })}

        <pointLight position={[0, 0, 0]} color="#287BFF" intensity={20} distance={12} />
      </group>

      {/* ============================================================== */}
      {/* CHAMBER 05: THE ENGINEERING ENGINE (Z ≈ -100 to -122)          */}
      {/* ============================================================== */}
      <group position={[0, 0, -106]}>
        {/* Steel Floor Grating Plate */}
        <mesh position={[0, -2.4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[6, 6]} />
          <meshStandardMaterial color="#0A0E16" metalness={0.95} roughness={0.2} />
        </mesh>
        <mesh position={[0, -2.39, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.8, 2.4, 32]} />
          <meshBasicMaterial color="#287BFF" transparent opacity={0.5} />
        </mesh>

        {/* 5-Tier Exploded/Assembled Mainframe Chassis */}
        {[
          { level: 5, y: chassisExploded ? 1.7 : 0.8, w: 1.8, col: "#1E3A8A" },
          { level: 4, y: chassisExploded ? 0.85 : 0.4, w: 2.1, col: "#1E293B" },
          { level: 3, y: 0.0, w: 2.4, col: "#0F172A" },
          { level: 2, y: chassisExploded ? -0.85 : -0.4, w: 2.7, col: "#172554" },
          { level: 1, y: chassisExploded ? -1.7 : -0.8, w: 3.0, col: "#0B132B" },
        ].map((t) => (
          <group key={t.level} position={[0, t.y, 0]}>
            <mesh>
              <boxGeometry args={[t.w, 0.28, t.w]} />
              <meshStandardMaterial color={t.col} metalness={0.94} roughness={0.16} />
            </mesh>
            <mesh position={[0, 0, t.w / 2 + 0.015]}>
              <boxGeometry args={[t.w * 0.88, 0.04, 0.02]} />
              <meshBasicMaterial color="#287BFF" />
            </mesh>
          </group>
        ))}

        {/* 4 Heavy Hydraulic Piston Arms that Physically Expand / Contract */}
        <group ref={serverPistonsRef}>
          {[-1, 1].map((x) =>
            [-1, 1].map((z) => (
              <group key={`${x}-${z}`} position={[x * 1.3, 0, z * 1.3]}>
                <mesh>
                  <cylinderGeometry args={[0.045, 0.045, 3.8, 12]} />
                  <meshStandardMaterial color="#8995A5" metalness={0.96} roughness={0.1} />
                </mesh>
                <mesh>
                  <cylinderGeometry args={[0.02, 0.02, 3.8, 8]} />
                  <meshBasicMaterial color="#70DFFF" />
                </mesh>
              </group>
            ))
          )}
        </group>

        {/* Vertical Data Conduit Particles */}
        <points ref={serverBusRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[serverBusPositions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.08}
            color="#70DFFF"
            transparent
            opacity={0.9}
            blending={THREE.AdditiveBlending}
          />
        </points>

        <pointLight position={[0, 0, 0]} color="#287BFF" intensity={18} distance={12} />
      </group>

      {/* ============================================================== */}
      {/* CHAMBER 06: THE ABOUT VISTA (Z ≈ -134 to -156)                 */}
      {/* ============================================================== */}
      <group position={[0, 0, -138]}>
        {/* Monumental Circular Ring Portal framing the horizon */}
        <group ref={aboutPortalRingRef} position={[1.8, 0.6, -4]}>
          <mesh>
            <torusGeometry args={[3.8, 0.24, 24, 80]} />
            <meshPhysicalMaterial
              color="#CBD5E1"
              metalness={0.98}
              roughness={0.1}
              clearcoat={1.0}
              reflectivity={1.0}
            />
          </mesh>
          <mesh position={[0, 0, 0.04]}>
            <torusGeometry args={[3.65, 0.035, 12, 80]} />
            <meshBasicMaterial color="#287BFF" />
          </mesh>
          <mesh position={[0, 0, -0.04]}>
            <torusGeometry args={[3.95, 0.015, 8, 80]} />
            <meshBasicMaterial color="#70DFFF" />
          </mesh>
        </group>

        {/* Floating Parallax Monolithic Megaliths */}
        <mesh position={[-3.2, 1.8, -6]} rotation={[0.2, 0.4, 0.1]}>
          <boxGeometry args={[1.1, 3.6, 1.1]} />
          <meshStandardMaterial color="#080C14" roughness={0.6} metalness={0.8} />
        </mesh>
        <mesh position={[3.6, -0.6, -8]} rotation={[-0.3, 0.2, 0.3]}>
          <boxGeometry args={[1.5, 3.2, 1.3]} />
          <meshStandardMaterial color="#06090F" roughness={0.5} metalness={0.85} />
        </mesh>

        {/* Wet-Metal Balcony Floor with Reflections */}
        <mesh position={[0, -2.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[14, 12]} />
          <meshPhysicalMaterial
            color="#05070B"
            metalness={0.98}
            roughness={0.08}
            clearcoat={1.0}
            reflectivity={1.0}
          />
        </mesh>

        <pointLight position={[1, 1, -2]} color="#287BFF" intensity={25} distance={16} />
      </group>

      {/* ============================================================== */}
      {/* CHAMBER 07: THE EXIT APERTURE (Z ≈ -168 to -185)               */}
      {/* ============================================================== */}
      <group position={[0, 0, -170]}>
        {/* Massive Exit Aperture Blades */}
        <group ref={exitPortalBladesRef}>
          <mesh>
            <torusGeometry args={[4.2, 0.32, 24, 80]} />
            <meshPhysicalMaterial
              color="#F1F5F9"
              metalness={0.98}
              roughness={0.06}
              clearcoat={1.0}
              reflectivity={1.0}
            />
          </mesh>
          <mesh position={[0, 0, 0.05]}>
            <torusGeometry args={[3.95, 0.06, 12, 80]} />
            <meshBasicMaterial color="#70DFFF" />
          </mesh>
        </group>

        {/* Brilliant Volumetric Portal Exit Lights */}
        <pointLight position={[0, 0, -2]} color="#70DFFF" intensity={35} distance={22} />
        <pointLight position={[0, 0, 2]} color="#287BFF" intensity={28} distance={18} />

        {/* Horizon Void Disc */}
        <mesh position={[0, 0, -6]}>
          <circleGeometry args={[6, 48]} />
          <meshBasicMaterial color="#020408" />
        </mesh>
      </group>
    </group>
  );
}
