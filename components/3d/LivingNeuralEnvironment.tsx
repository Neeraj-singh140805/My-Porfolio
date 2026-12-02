"use client";

import React, { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  Brain,
  Activity,
  Sliders,
  Search,
  ArrowRight,
  Info,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

interface NeuralNodeData {
  id: number;
  label: string;
  layer: "input" | "attention" | "mlp" | "output";
  pos: [number, number, number];
  formula: string;
  description: string;
}

function LivingNeuralMesh({
  activeMode,
  hoveredNode,
  onHoverNode,
  mousePos,
}: {
  activeMode: "attention" | "loss" | "tokenizer" | "rag";
  hoveredNode: NeuralNodeData | null;
  onHoverNode: (node: NeuralNodeData | null) => void;
  mousePos: { x: number; y: number };
}) {
  const groupRef = useRef<THREE.Group>(null);
  const signalParticlesRef = useRef<THREE.Points>(null);

  // 16 Structured Neural Nodes arranged in 4 architectural layers
  const nodes: NeuralNodeData[] = useMemo(() => {
    return [
      // Layer 1: Input Embeddings (x = -3)
      {
        id: 1,
        label: "Token Embeddings (E)",
        layer: "input",
        pos: [-3.2, 1.2, 0],
        formula: "E = W_e \\cdot X_{tokens}",
        description: "Projects discrete token IDs into dense d-dimensional vector representations.",
      },
      {
        id: 2,
        label: "Positional Encoding (P)",
        layer: "input",
        pos: [-3.2, 0.4, 0.8],
        formula: "PE_{(pos, 2i)} = \\sin(pos / 10000^{2i/d})",
        description: "Injects sequence order semantics into invariant attention computations.",
      },
      {
        id: 3,
        label: "Input LayerNorm",
        layer: "input",
        pos: [-3.2, -0.4, -0.8],
        formula: "y = \\frac{x - \\mu}{\\sqrt{\\sigma^2 + \\epsilon}} \\cdot \\gamma + \\beta",
        description: "Normalizes activation variance to stabilize forward gradient flow.",
      },
      {
        id: 4,
        label: "Context Vector (C)",
        layer: "input",
        pos: [-3.2, -1.2, 0],
        formula: "X_0 = E + P",
        description: "Aggregates contextualized initial token representations.",
      },

      // Layer 2: Multi-Head Attention Heads (x = -1)
      {
        id: 5,
        label: "Query Projection (Q)",
        layer: "attention",
        pos: [-1.0, 1.4, -0.6],
        formula: "Q = X \\cdot W_Q",
        description: "Generates interrogation vectors seeking relevant contextual dependencies.",
      },
      {
        id: 6,
        label: "Key Projection (K)",
        layer: "attention",
        pos: [-1.0, 0.5, 0.9],
        formula: "K = X \\cdot W_K",
        description: "Provides feature keys matched against queries via dot products.",
      },
      {
        id: 7,
        label: "Value Projection (V)",
        layer: "attention",
        pos: [-1.0, -0.5, -0.9],
        formula: "V = X \\cdot W_V",
        description: "Carries semantic content weighted by attention distribution probabilities.",
      },
      {
        id: 8,
        label: "Scaled Dot-Product",
        layer: "attention",
        pos: [-1.0, -1.4, 0.6],
        formula: "\\text{Attention}(Q, K, V) = \\text{Softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right)V",
        description: "Computes pairwise affinity matrices with scaled variance normalization.",
      },

      // Layer 3: Feed-Forward MLP & Residuals (x = 1.1)
      {
        id: 9,
        label: "Linear Expansion",
        layer: "mlp",
        pos: [1.1, 1.2, 0.5],
        formula: "h_1 = W_1 \\cdot x + b_1",
        description: "Expands representation dimension by 4x for non-linear feature transformation.",
      },
      {
        id: 10,
        label: "GeLU Activation",
        layer: "mlp",
        pos: [1.1, 0.4, -0.7],
        formula: "\\text{GeLU}(x) = x \\cdot \\Phi(x)",
        description: "Smooth probabilistic gating enabling high gradient fidelity.",
      },
      {
        id: 11,
        label: "Linear Projection",
        layer: "mlp",
        pos: [1.1, -0.4, 0.7],
        formula: "h_2 = W_2 \\cdot \\text{GeLU}(h_1) + b_2",
        description: "Projects hidden representation back to residual stream dimension.",
      },
      {
        id: 12,
        label: "Residual Add",
        layer: "mlp",
        pos: [1.1, -1.2, -0.5],
        formula: "x_{out} = x_{in} + \\text{Sublayer}(x_{in})",
        description: "Preserves gradient identity through deep transformer layers.",
      },

      // Layer 4: Output Logits & Softmax (x = 3.2)
      {
        id: 13,
        label: "Final LayerNorm",
        layer: "output",
        pos: [3.2, 1.0, -0.4],
        formula: "\\text{RMSNorm}(x) = \\frac{x}{\\text{RMS}(x)} \\cdot g",
        description: "Stabilizes final representation before unembedding projection.",
      },
      {
        id: 14,
        label: "Unembedding Matrix",
        layer: "output",
        pos: [3.2, 0.3, 0.6],
        formula: "\\text{logits} = X_{final} \\cdot W_U",
        description: "Maps hidden vectors to full vocabulary token distribution.",
      },
      {
        id: 15,
        label: "Softmax Distribution",
        layer: "output",
        pos: [3.2, -0.4, -0.6],
        formula: "P(w_i) = \\frac{\\exp(z_i)}{\\sum_j \\exp(z_j)}",
        description: "Normalizes raw logits into valid probability simplex.",
      },
      {
        id: 16,
        label: "Top-p Nucleus Sample",
        layer: "output",
        pos: [3.2, -1.1, 0.4],
        formula: "\\sum_{i \\in V^{(p)}} P(w_i) \\ge p",
        description: "Dynamically truncates vocabulary tail for coherent text generation.",
      },
    ];
  }, []);

  // Interconnecting synaptic lines between adjacent layers
  const synapses = useMemo(() => {
    const lines: Array<{ from: [number, number, number]; to: [number, number, number] }> = [];
    // Connect Layer 1 to Layer 2
    nodes.slice(0, 4).forEach((n1) => {
      nodes.slice(4, 8).forEach((n2) => {
        lines.push({ from: n1.pos, to: n2.pos });
      });
    });
    // Connect Layer 2 to Layer 3
    nodes.slice(4, 8).forEach((n2) => {
      nodes.slice(8, 12).forEach((n3) => {
        lines.push({ from: n2.pos, to: n3.pos });
      });
    });
    // Connect Layer 3 to Layer 4
    nodes.slice(8, 12).forEach((n3) => {
      nodes.slice(12, 16).forEach((n4) => {
        lines.push({ from: n3.pos, to: n4.pos });
      });
    });
    return lines;
  }, [nodes]);

  // Animated traveling signal pulses along connections
  const [signalPositions, signalProgress] = useMemo(() => {
    const count = 48;
    const pos = new Float32Array(count * 3);
    const prog = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      prog[i] = Math.random();
    }
    return [pos, prog];
  }, []);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    if (groupRef.current) {
      // Gentle spatial rotation + pointer parallax
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mousePos.x * 0.4 + time * 0.08,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -mousePos.y * 0.3 + Math.sin(time * 0.5) * 0.05,
        0.04
      );
    }

    // Update signal pulses along synapses
    if (signalParticlesRef.current && synapses.length > 0) {
      const positions = signalParticlesRef.current.geometry.attributes.position.array as Float32Array;
      const count = positions.length / 3;

      for (let i = 0; i < count; i++) {
        signalProgress[i] += delta * 0.8;
        if (signalProgress[i] > 1) {
          signalProgress[i] = 0;
        }

        const synIdx = i % synapses.length;
        const syn = synapses[synIdx];
        const p = signalProgress[i];

        positions[i * 3] = THREE.MathUtils.lerp(syn.from[0], syn.to[0], p);
        positions[i * 3 + 1] = THREE.MathUtils.lerp(syn.from[1], syn.to[1], p);
        positions[i * 3 + 2] = THREE.MathUtils.lerp(syn.from[2], syn.to[2], p);
      }
      signalParticlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      {/* 01. SYNAPTIC CONNECTION FIBERS */}
      {synapses.map((syn, idx) => {
        const lineGeo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(...syn.from),
          new THREE.Vector3(...syn.to),
        ]);
        const isAttentionHighlight = activeMode === "attention" && idx % 3 === 0;

        return (
          <line key={idx}>
            <bufferGeometry attach="geometry" {...lineGeo} />
            <lineBasicMaterial
              color={isAttentionHighlight ? "#70DFFF" : "#287BFF"}
              transparent
              opacity={isAttentionHighlight ? 0.6 : 0.2}
              blending={THREE.AdditiveBlending}
            />
          </line>
        );
      })}

      {/* 02. TRAVELING ELECTRIC SIGNAL PULSES */}
      <points ref={signalParticlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[signalPositions, 3]}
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

      {/* 03. 16 NEURAL NETWORK NODES */}
      {nodes.map((node) => {
        const isHovered = hoveredNode?.id === node.id;
        const nodeColor =
          node.layer === "input"
            ? "#287BFF"
            : node.layer === "attention"
            ? "#70DFFF"
            : node.layer === "mlp"
            ? "#A855F7"
            : "#38BDF8";

        return (
          <group
            key={node.id}
            position={node.pos}
            onPointerOver={(e) => {
              e.stopPropagation();
              onHoverNode(node);
            }}
            onPointerOut={() => onHoverNode(null)}
          >
            {/* Core Node Sphere */}
            <mesh scale={isHovered ? 1.4 : 1.0}>
              <sphereGeometry args={[0.16, 20, 20]} />
              <meshStandardMaterial
                color={nodeColor}
                emissive={nodeColor}
                emissiveIntensity={isHovered ? 2.5 : 1.2}
                roughness={0.15}
                metalness={0.8}
              />
            </mesh>

            {/* Glowing Orbital Rim */}
            <mesh scale={isHovered ? 1.8 : 1.35}>
              <sphereGeometry args={[0.16, 12, 12]} />
              <meshBasicMaterial
                color={nodeColor}
                wireframe
                transparent
                opacity={isHovered ? 0.7 : 0.3}
              />
            </mesh>
          </group>
        );
      })}

      {/* Atmospheric Neural Lighting */}
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 2, 4]} color="#287BFF" intensity={12} distance={10} />
      <pointLight position={[0, -2, -3]} color="#70DFFF" intensity={8} distance={8} />
    </group>
  );
}

export function LivingNeuralEnvironment() {
  const [activeMode, setActiveMode] = useState<"attention" | "loss" | "tokenizer" | "rag">(
    "attention"
  );
  const [hoveredNode, setHoveredNode] = useState<NeuralNodeData | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const modeDescriptions = {
    attention: {
      title: "Scaled Dot-Product Attention",
      formula: "Softmax((Q \\cdot K^T) / \\sqrt{d_k}) \\cdot V",
      description:
        "Calculates semantic pairwise affinity matrices across sequence positions, normalizing variance by dimension square root to avoid vanishing gradients in softmax regions.",
      route: "/ai-ml#attention-visualizer",
    },
    loss: {
      title: "Gradient Descent Optimization",
      formula: "\\theta_{t+1} = \\theta_t - \\eta \\cdot \\nabla_\\theta J(\\theta)",
      description:
        "Simulates convergence across non-convex loss surfaces, dynamically adjusting learning rate decays and momentum factors for resilient optimization.",
      route: "/ai-ml#loss-simulator",
    },
    tokenizer: {
      title: "Subword Byte-Pair Encoding",
      formula: "\\text{Vocabulary Compression} \\to \\text{Subword Tokens}",
      description:
        "Splits natural language into efficient token sub-sequences, balancing vocabulary size with sequence length efficiency and out-of-vocabulary resilience.",
      route: "/ai-ml#tokenizer",
    },
    rag: {
      title: "Grounded RAG Vector Retrieval",
      formula: "\\text{Sim}(q, d) = \\frac{q \\cdot d}{\\|q\\| \\|d\\|}",
      description:
        "Executes cosine distance scans in high-dimensional embedding space, retrieving verified factual context chunks prior to generative synthesis.",
      route: "/ai-ml#rag-search",
    },
  };

  const currentModeInfo = modeDescriptions[activeMode];

  return (
    <section
      id="neural-environment"
      className="relative z-10 py-28 sm:py-36 px-6 sm:px-12 lg:px-20 bg-[#05070B] overflow-hidden border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase tracking-widest text-[#287BFF] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#287BFF] animate-pulse" />
              // LIVING NEURAL ENVIRONMENT
            </div>
            <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-[#F4F7FB] font-sans uppercase">
              NEURAL ARCHITECTURE. <br />
              <span className="text-[#287BFF]">INTELLIGENCE IN MOTION</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#8995A5] font-mono">
              Hover over any 3D node to inspect its mathematical formulation. Toggle visual demonstrations below.
            </p>
          </div>

          {/* 4 Demonstration Mode Switches */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "attention", label: "Attention" },
                { id: "loss", label: "Loss Simulator" },
                { id: "tokenizer", label: "Tokenizer" },
                { id: "rag", label: "RAG Search" },
              ] as const
            ).map((m) => {
              const isSelected = activeMode === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => setActiveMode(m.id)}
                  className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider uppercase transition-all border ${
                    isSelected
                      ? "bg-[#287BFF] text-[#050608] border-[#70DFFF] font-bold shadow-[0_0_20px_rgba(40,123,255,0.4)]"
                      : "bg-[#080C14] text-[#C7D0DA] border-white/10 hover:border-white/30"
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D WebGL Neural Canvas */}
        <div className="relative w-full h-[450px] sm:h-[550px] rounded-3xl overflow-hidden border border-white/10 bg-[#030508] shadow-2xl">
          {mounted && (
            <Canvas
              camera={{ position: [0, 0, 7.5], fov: 46 }}
              gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
              dpr={Math.min(typeof window !== "undefined" ? window.devicePixelRatio : 1, 2)}
              className="w-full h-full"
            >
              <LivingNeuralMesh
                activeMode={activeMode}
                hoveredNode={hoveredNode}
                onHoverNode={setHoveredNode}
                mousePos={mousePos}
              />
            </Canvas>
          )}

          {/* Top Left Simulation Mode HUD */}
          <div className="absolute top-4 left-4 z-20 pointer-events-none max-w-sm">
            <div className="p-3.5 rounded-xl bg-[#05070B]/85 border border-white/10 backdrop-blur-md space-y-1">
              <div className="text-[10px] font-mono uppercase tracking-widest text-[#287BFF] font-bold">
                ACTIVE MODE // {currentModeInfo.title.toUpperCase()}
              </div>
              <div className="text-xs font-mono text-[#70DFFF]">
                {currentModeInfo.formula}
              </div>
              <p className="text-[11px] text-[#8995A5] font-sans pt-1 leading-relaxed">
                {currentModeInfo.description}
              </p>
              <div className="pt-2">
                <Link
                  href={currentModeInfo.route}
                  className="pointer-events-auto inline-flex items-center gap-1.5 text-xs font-mono text-[#70DFFF] hover:text-white transition-colors"
                >
                  <span>Open Interactive Lab Demo</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Right Hovered Node Tooltip HUD */}
          {hoveredNode && (
            <div className="absolute bottom-4 right-4 z-30 p-4 rounded-xl bg-[#080C14]/95 border border-[#287BFF]/50 backdrop-blur-xl max-w-xs space-y-1.5 animate-fadeIn shadow-[0_0_25px_rgba(40,123,255,0.35)]">
              <div className="flex items-center justify-between text-[10px] font-mono text-[#287BFF]">
                <span className="uppercase font-bold">NODE 0{hoveredNode.id} // {hoveredNode.layer}</span>
                <span className="text-[#70DFFF]">INSPECTED</span>
              </div>
              <div className="text-sm font-bold text-white font-sans">
                {hoveredNode.label}
              </div>
              <div className="text-xs font-mono text-[#70DFFF] p-1.5 rounded bg-black/40 border border-white/5">
                {hoveredNode.formula}
              </div>
              <p className="text-[11px] text-[#C7D0DA] font-sans leading-relaxed pt-1">
                {hoveredNode.description}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
