import { useRef, useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { skillsData } from "../../data/portfolioData";

/**
 * Interactive 3D Skill Globe
 * - Distributes technology skills across a 3D sphere using spherical geometry
 * - Supports drag-to-rotate with smooth momentum damping
 * - Interactive node hover highlight
 * - Lightweight 60 FPS performance
 */

const SkillTag = ({ name, color, position, isHovered, onHover, onLeave }) => {
  return (
    <group position={position}>
      {/* 3D Data Node Dot */}
      <mesh>
        <sphereGeometry args={[0.07, 8, 8]} />
        <meshBasicMaterial color={color} />
      </mesh>

      {/* HTML Overlay Billboard */}
      <Html
        center
        distanceFactor={7.5}
        zIndexRange={[100, 0]}
        style={{ pointerEvents: "auto", userSelect: "none" }}
      >
        <div
          onMouseEnter={onHover}
          onMouseLeave={onLeave}
          className={`px-3 py-1 rounded-full text-xs font-mono font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer backdrop-blur-md shadow-lg border ${
            isHovered
              ? "bg-cyan-400 text-black border-white scale-125 shadow-[0_0_20px_rgba(6,182,212,0.8)] z-50"
              : "bg-slate-900/80 text-gray-200 border-white/20 hover:border-cyan-400 hover:text-cyan-300"
          }`}
          style={{
            borderColor: isHovered ? "#fff" : `${color}66`,
          }}
        >
          {name}
        </div>
      </Html>
    </group>
  );
};

const GlobeContent = ({ hoveredSkill, setHoveredSkill }) => {
  const groupRef = useRef();
  const isDragging = useRef(false);
  const previousMousePosition = useRef({ x: 0, y: 0 });
  const velocity = useRef({ x: 0.002, y: 0.003 });

  // Distribute skills evenly on sphere surface using Golden Ratio / Fibonacci lattice
  const skillNodes = useMemo(() => {
    const list = skillsData.globeSkills;
    const radius = 2.5;
    const phi = Math.PI * (3 - Math.sqrt(5)); // Golden angle

    return list.map((skill, i) => {
      const y = 1 - (i / (list.length - 1)) * 2; // y goes from 1 to -1
      const r = Math.sqrt(1 - y * y); // radius at y
      const theta = phi * i; // golden angle increment

      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;

      return {
        ...skill,
        position: [x * radius, y * radius, z * radius],
      };
    });
  }, []);

  useFrame(() => {
    if (!groupRef.current) return;

    if (!isDragging.current) {
      // Natural slow auto-rotation with damping
      velocity.current.x *= 0.96;
      velocity.current.y *= 0.96;

      const baseSpeed = hoveredSkill ? 0.0008 : 0.0025;
      groupRef.current.rotation.y += baseSpeed + velocity.current.x;
      groupRef.current.rotation.x += velocity.current.y;
    }
  });

  const handlePointerDown = (e) => {
    isDragging.current = true;
    previousMousePosition.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e) => {
    if (!isDragging.current || !groupRef.current) return;
    const deltaX = e.clientX - previousMousePosition.current.x;
    const deltaY = e.clientY - previousMousePosition.current.y;

    groupRef.current.rotation.y += deltaX * 0.006;
    groupRef.current.rotation.x += deltaY * 0.006;

    velocity.current = { x: deltaX * 0.003, y: deltaY * 0.003 };
    previousMousePosition.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = () => {
    isDragging.current = false;
  };

  return (
    <group
      ref={groupRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      {/* Inner Wireframe Cybernetic Sphere */}
      <mesh>
        <sphereGeometry args={[2.3, 20, 20]} />
        <meshBasicMaterial
          color="#38bdf8"
          wireframe
          transparent
          opacity={0.15}
        />
      </mesh>

      {/* Latitudinal Orbital Tech Rings */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.48, 0.012, 16, 80]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.3} />
      </mesh>
      <mesh rotation={[0, Math.PI / 4, 0]}>
        <torusGeometry args={[2.52, 0.01, 16, 80]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.25} />
      </mesh>

      {/* Skill Pills Distributed across 3D Surface */}
      {skillNodes.map((skill, idx) => (
        <SkillTag
          key={idx}
          name={skill.name}
          color={skill.color}
          position={skill.position}
          isHovered={hoveredSkill === skill.name}
          onHover={() => setHoveredSkill(skill.name)}
          onLeave={() => setHoveredSkill(null)}
        />
      ))}
    </group>
  );
};

export const SkillGlobe3D = () => {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  return (
    <div className="w-full h-[400px] sm:h-[480px] relative cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#38bdf8" />
        <directionalLight position={[-10, -5, -5]} intensity={0.5} color="#c084fc" />

        <GlobeContent
          hoveredSkill={hoveredSkill}
          setHoveredSkill={setHoveredSkill}
        />
      </Canvas>

      {/* Hint overlay */}
      <div className="absolute bottom-2 left-0 right-0 text-center pointer-events-none text-xs font-mono text-cyan-400/60">
        Drag to rotate 3D skill globe • Hover nodes to inspect
      </div>
    </div>
  );
};
