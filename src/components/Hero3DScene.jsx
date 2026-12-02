import { useRef, useMemo, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

/**
 * Interactive 3D Neural Core for Hero Section
 * - Multi-layered icosahedron & octahedron core
 * - Gyroscopic orbital data rings
 * - Glowing vertex nodes & connecting lines
 * - Dynamic cursor-tracking parallax
 * - High-performance 60 FPS with zero memory leaks
 */

const NeuralCore = ({ mouse }) => {
  const coreGroup = useRef();
  const outerIcosaRef = useRef();
  const innerCoreRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();
  const [hovered, setHovered] = useState(false);

  // Pre-generate vertex positions for glowing nodes
  const vertexNodes = useMemo(() => {
    const geom = new THREE.IcosahedronGeometry(1.6, 0);
    const pos = geom.attributes.position;
    const points = [];
    const unique = new Set();

    for (let i = 0; i < pos.count; i++) {
      const x = Number(pos.getX(i).toFixed(3));
      const y = Number(pos.getY(i).toFixed(3));
      const z = Number(pos.getZ(i).toFixed(3));
      const key = `${x},${y},${z}`;
      if (!unique.has(key)) {
        unique.add(key);
        points.push([x, y, z]);
      }
    }
    return points;
  }, []);

  // Pre-generate orbital micro-particles
  const particlePositions = useMemo(() => {
    const count = 120;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 2.4 + Math.random() * 1.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    // Smooth mouse follow with damping (lerp)
    if (coreGroup.current) {
      const targetRotX = (mouse.current.y * 0.45) + Math.sin(t * 0.3) * 0.1;
      const targetRotY = (mouse.current.x * 0.6) + t * 0.15;
      
      coreGroup.current.rotation.x = THREE.MathUtils.lerp(
        coreGroup.current.rotation.x,
        targetRotX,
        0.05
      );
      coreGroup.current.rotation.y = THREE.MathUtils.lerp(
        coreGroup.current.rotation.y,
        targetRotY,
        0.05
      );

      // Subtle breathing scale when hovered
      const targetScale = hovered ? 1.08 : 1.0;
      coreGroup.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }

    // Individual component rotations
    if (outerIcosaRef.current) {
      outerIcosaRef.current.rotation.y = t * 0.2;
      outerIcosaRef.current.rotation.z = Math.sin(t * 0.4) * 0.15;
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y = -t * 0.35;
      innerCoreRef.current.rotation.x = Math.cos(t * 0.25) * 0.2;
    }

    // Gyroscopic rings rotation
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * 0.3;
      ring1Ref.current.rotation.y = t * 0.2;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -t * 0.25;
      ring2Ref.current.rotation.z = t * 0.35;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = Math.sin(t * 0.3) * 0.5;
      ring3Ref.current.rotation.z = -t * 0.18;
    }
  });

  return (
    <group
      ref={coreGroup}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Central Pulsing Energy Core */}
      <mesh ref={innerCoreRef}>
        <octahedronGeometry args={[0.9, 0]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#0284c7"
          emissiveIntensity={hovered ? 1.2 : 0.8}
          roughness={0.2}
          metalness={0.9}
          wireframe={false}
          transparent
          opacity={0.88}
        />
      </mesh>

      {/* Inner Wireframe Diamond Shell */}
      <mesh>
        <octahedronGeometry args={[1.05, 0]} />
        <meshBasicMaterial
          color="#a855f7"
          wireframe
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* Outer Geometric Icosahedron Frame */}
      <mesh ref={outerIcosaRef}>
        <icosahedronGeometry args={[1.6, 0]} />
        <meshStandardMaterial
          color="#60a5fa"
          wireframe
          transparent
          opacity={0.65}
          emissive="#1e40af"
          emissiveIntensity={0.4}
          roughness={0.4}
          metalness={0.8}
        />
      </mesh>

      {/* Vertex Nodes (Neural Data Points) */}
      {vertexNodes.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <sphereGeometry args={[0.045, 8, 8]} />
          <meshBasicMaterial
            color={idx % 2 === 0 ? "#38bdf8" : "#c084fc"}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}

      {/* Gyroscopic Ring 1 - Cyan */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.15, 0.02, 16, 100]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#0284c7"
          emissiveIntensity={0.5}
          transparent
          opacity={0.5}
          roughness={0.3}
          metalness={0.8}
        />
      </mesh>

      {/* Gyroscopic Ring 2 - Violet / Indigo */}
      <mesh ref={ring2Ref} rotation={[Math.PI / 3, Math.PI / 4, 0]}>
        <torusGeometry args={[2.45, 0.018, 16, 100]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#7e22ce"
          emissiveIntensity={0.5}
          transparent
          opacity={0.45}
          roughness={0.3}
          metalness={0.8}
        />
      </mesh>

      {/* Gyroscopic Ring 3 - Deep Tech Cyan */}
      <mesh ref={ring3Ref} rotation={[-Math.PI / 4, 0, Math.PI / 3]}>
        <torusGeometry args={[2.75, 0.015, 16, 100]} />
        <meshBasicMaterial
          color="#06b6d4"
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Floating Micro-Particles Halo */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={particlePositions}
            count={particlePositions.length / 3}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          color="#38bdf8"
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Internal Point Light for Real-Time Core Glow */}
      <pointLight color="#38bdf8" intensity={hovered ? 3.5 : 2.2} distance={5} />
      <pointLight color="#a855f7" intensity={1.5} distance={4} position={[0, -1, 0]} />
    </group>
  );
};

const MouseTracker = ({ mouse }) => {
  const { viewport } = useThree();

  useFrame(({ pointer }) => {
    // Smoothly update normalized mouse coordinates
    mouse.current.x = pointer.x;
    mouse.current.y = pointer.y;
  });

  return null;
};

export const Hero3DScene = () => {
  const mouse = useRef({ x: 0, y: 0 });

  return (
    <div className="w-full h-full relative cursor-grab active:cursor-grabbing select-none">
      <Canvas
        camera={{ position: [0, 0, 6.6], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 8, 5]} intensity={1.2} color="#60a5fa" />
        <directionalLight position={[-5, -5, -3]} intensity={0.8} color="#c084fc" />

        <MouseTracker mouse={mouse} />

        <Float
          speed={1.6}
          rotationIntensity={0.2}
          floatIntensity={0.4}
          floatingRange={[-0.12, 0.12]}
        >
          <NeuralCore mouse={mouse} />
        </Float>
      </Canvas>
    </div>
  );
};
