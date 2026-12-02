"use client";

import React, { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { useCity } from "@/lib/cityContext";
import { soundFx } from "@/lib/sounds";
import { Cpu, Brain, Network, Database, Sparkles, ArrowRight } from "lucide-react";

interface AIResearchCenter3DProps {
  onOpenResearchWorkspace: (workspaceId?: string) => void;
}

export function AIResearchCenter3D({ onOpenResearchWorkspace }: AIResearchCenter3DProps) {
  const { activeDistrict, goToDistrict, selectBuilding } = useCity();
  const [hoveredBuilding, setHoveredBuilding] = useState<string | null>(null);

  // Animated elements refs
  const ragCoreRef = useRef<THREE.Mesh>(null);
  const dlTensorRef = useRef<THREE.Group>(null);
  const genAiPrismRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (typeof document !== "undefined" && document.hidden) return;
    const t = clock.getElapsedTime();

    if (ragCoreRef.current) {
      ragCoreRef.current.rotation.y = t * 0.7;
      ragCoreRef.current.rotation.x = t * 0.4;
    }

    if (dlTensorRef.current) {
      dlTensorRef.current.rotation.y = -t * 0.5;
    }

    if (genAiPrismRef.current) {
      const s = 1.0 + Math.sin(t * 3.0) * 0.08;
      genAiPrismRef.current.scale.set(s, s, s);
    }
  });

  const handleClick = (workspaceId: string) => {
    soundFx.playClick();
    goToDistrict("research");
    selectBuilding(workspaceId);
    onOpenResearchWorkspace(workspaceId);
  };

  return (
    <group position={[-16, 0, -4]}>
      {/* Central Research District Platform Disc */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
        <ringGeometry args={[4.2, 4.6, 48]} />
        <meshBasicMaterial
          color="#a855f7"
          transparent
          opacity={activeDistrict === "research" ? 0.9 : 0.4}
        />
      </mesh>

      {/* ======================================================== */}
      {/* 1. RAG RESEARCH UNIT (Center-Front: [0, 0, 0])           */}
      {/* ======================================================== */}
      <group
        position={[0, 0, 0]}
        onClick={(e) => {
          e.stopPropagation();
          handleClick("rag-retrieval");
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          if (typeof document !== "undefined") document.body.style.cursor = "pointer";
          setHoveredBuilding("rag");
        }}
        onPointerOut={() => {
          if (typeof document !== "undefined") document.body.style.cursor = "default";
          setHoveredBuilding(null);
        }}
      >
        {/* Crystalline Base Pavilion */}
        <mesh position={[0, 1.8, 0]}>
          <cylinderGeometry args={[2.0, 2.6, 3.6, 8]} />
          <meshStandardMaterial
            color="#140728"
            roughness={0.15}
            metalness={0.9}
            emissive="#7c3aed"
            emissiveIntensity={hoveredBuilding === "rag" ? 0.8 : 0.25}
          />
        </mesh>

        {/* Rotating Holographic Vector Core */}
        <mesh ref={ragCoreRef} position={[0, 4.6, 0]}>
          <octahedronGeometry args={[1.1, 0]} />
          <meshStandardMaterial
            color="#c084fc"
            wireframe
            emissive="#d8b4fe"
            emissiveIntensity={1.0}
          />
        </mesh>

        {/* Floating Building HUD Label */}
        {hoveredBuilding === "rag" && (
          <Html position={[0, 6.4, 0]} center distanceFactor={14}>
            <div className="pointer-events-none select-none px-4 py-2.5 rounded-2xl bg-[#0b0616]/95 border border-purple-400 text-white shadow-[0_0_25px_rgba(168,85,247,0.5)] backdrop-blur-xl w-64 text-center space-y-1 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-purple-300 font-bold uppercase tracking-wider">
                <Database className="w-3.5 h-3.5 text-purple-400" />
                <span>RAG Research Unit</span>
              </div>
              <div className="text-xs font-bold text-white">Retrieval-Augmented Intelligence</div>
              <div className="text-[10px] text-white/70">Documents → Embeddings → Vector DB → LLM</div>
              <div className="pt-1 text-[9px] font-mono text-purple-300 font-semibold tracking-wider">
                [ CLICK TO OPEN WORKSPACE ]
              </div>
            </div>
          </Html>
        )}
      </group>

      {/* ======================================================== */}
      {/* 2. DEEP LEARNING & TRAINING LAB (Left: [-2.4, 0, -1.8])   */}
      {/* ======================================================== */}
      <group
        position={[-2.4, 0, -1.8]}
        onClick={(e) => {
          e.stopPropagation();
          handleClick("neural-net");
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          if (typeof document !== "undefined") document.body.style.cursor = "pointer";
          setHoveredBuilding("dl");
        }}
        onPointerOut={() => {
          if (typeof document !== "undefined") document.body.style.cursor = "default";
          setHoveredBuilding(null);
        }}
      >
        {/* Tiered Tensor Computing Pod */}
        <mesh position={[0, 1.6, 0]}>
          <boxGeometry args={[1.6, 3.2, 1.6]} />
          <meshStandardMaterial
            color="#180b33"
            metalness={0.8}
            roughness={0.2}
            emissive="#9333ea"
            emissiveIntensity={hoveredBuilding === "dl" ? 0.8 : 0.3}
          />
        </mesh>

        {/* Orbiting Tensor Rings */}
        <group ref={dlTensorRef} position={[0, 3.6, 0]}>
          <mesh rotation={[Math.PI / 4, 0, 0]}>
            <torusGeometry args={[0.9, 0.04, 8, 24]} />
            <meshBasicMaterial color="#a855f7" />
          </mesh>
        </group>

        {/* Floating Building HUD Label */}
        {hoveredBuilding === "dl" && (
          <Html position={[0, 5.0, 0]} center distanceFactor={14}>
            <div className="pointer-events-none select-none px-4 py-2.5 rounded-2xl bg-[#0b0616]/95 border border-purple-400 text-white shadow-[0_0_25px_rgba(168,85,247,0.5)] backdrop-blur-xl w-64 text-center space-y-1 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-purple-300 font-bold uppercase tracking-wider">
                <Brain className="w-3.5 h-3.5 text-purple-400" />
                <span>Deep Learning Lab</span>
              </div>
              <div className="text-xs font-bold text-white">Loss Convergence & MLP Training</div>
              <div className="text-[10px] text-white/70">Dataset → Feature Ingestion → Loss Curve</div>
              <div className="pt-1 text-[9px] font-mono text-purple-300 font-semibold tracking-wider">
                [ CLICK TO OPEN WORKSPACE ]
              </div>
            </div>
          </Html>
        )}
      </group>

      {/* ======================================================== */}
      {/* 3. GENERATIVE AI & TOKENIZER LAB (Right: [2.4, 0, -1.8]) */}
      {/* ======================================================== */}
      <group
        position={[2.4, 0, -1.8]}
        onClick={(e) => {
          e.stopPropagation();
          handleClick("tokenizer");
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          if (typeof document !== "undefined") document.body.style.cursor = "pointer";
          setHoveredBuilding("genai");
        }}
        onPointerOut={() => {
          if (typeof document !== "undefined") document.body.style.cursor = "default";
          setHoveredBuilding(null);
        }}
      >
        {/* Stepped Prism Structure */}
        <mesh position={[0, 1.8, 0]}>
          <cylinderGeometry args={[0.8, 1.2, 3.6, 6]} />
          <meshStandardMaterial
            color="#140728"
            metalness={0.9}
            roughness={0.1}
            emissive="#a855f7"
            emissiveIntensity={hoveredBuilding === "genai" ? 0.8 : 0.3}
          />
        </mesh>

        {/* Pulsing Linguistic Emitter */}
        <mesh ref={genAiPrismRef} position={[0, 4.0, 0]}>
          <dodecahedronGeometry args={[0.7, 0]} />
          <meshBasicMaterial color="#e9d5ff" wireframe />
        </mesh>

        {/* Floating Building HUD Label */}
        {hoveredBuilding === "genai" && (
          <Html position={[0, 5.2, 0]} center distanceFactor={14}>
            <div className="pointer-events-none select-none px-4 py-2.5 rounded-2xl bg-[#0b0616]/95 border border-purple-400 text-white shadow-[0_0_25px_rgba(168,85,247,0.5)] backdrop-blur-xl w-64 text-center space-y-1 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-purple-300 font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                <span>Generative AI Facility</span>
              </div>
              <div className="text-xs font-bold text-white">Live BPE Tokenizer & Context</div>
              <div className="text-[10px] text-white/70">Byte-Pair Encoding • Token IDs • Context Window</div>
              <div className="pt-1 text-[9px] font-mono text-purple-300 font-semibold tracking-wider">
                [ CLICK TO OPEN WORKSPACE ]
              </div>
            </div>
          </Html>
        )}
      </group>
    </group>
  );
}
