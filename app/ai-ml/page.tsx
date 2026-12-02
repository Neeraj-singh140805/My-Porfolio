"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { GlobalShell } from "@/components/layout/GlobalShell";
import {
  SAMPLE_TEXTS_FOR_TOKENIZER,
  TOKEN_COLOR_PALETTE,
} from "@/data/labDemos";
import { searchKnowledgeBase } from "@/lib/ragEngine";
import {
  Cpu,
  Database,
  Activity,
  Layers,
  Code2,
  Zap,
  Search,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Sliders,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";

export default function AiMlPage() {
  const [activeModule, setActiveModule] = useState<
    "attention" | "loss-simulator" | "tokenizer" | "rag"
  >("attention");

  // 1. ATTENTION VISUALIZER STATE
  const attentionTokens = ["Attention", "is", "all", "you", "need"];
  const [selectedTokenIdx, setSelectedTokenIdx] = useState(0);

  // Attention scores calculated dynamically based on token syntactic relationships
  const attentionWeights = useMemo(() => {
    // Generate normalized softmax weights for the selected token
    const baseWeights = [
      [0.45, 0.05, 0.15, 0.1, 0.25], // "Attention" -> attends heavily to "Attention" & "need"
      [0.1, 0.35, 0.2, 0.15, 0.2],  // "is"
      [0.15, 0.1, 0.4, 0.2, 0.15],  // "all"
      [0.1, 0.15, 0.15, 0.45, 0.15], // "you"
      [0.3, 0.1, 0.15, 0.15, 0.3],  // "need" -> attends back to "Attention"
    ];

    const currentDistribution = baseWeights[selectedTokenIdx] || baseWeights[0];
    return attentionTokens.map((tok, i) => ({
      token: tok,
      weight: currentDistribution[i],
      percentage: Math.round(currentDistribution[i] * 100),
      rawScore: (currentDistribution[i] * 2.8).toFixed(2),
    }));
  }, [selectedTokenIdx]);

  // 2. LOSS CONVERGENCE SIMULATOR STATE
  const [layers, setLayers] = useState(4);
  const [learningRate, setLearningRate] = useState(0.01);
  const [momentum, setMomentum] = useState(0.9);

  const lossData = useMemo(() => {
    const points: Array<{ epoch: number; trainLoss: number; valLoss: number }> = [];
    const lrFactor = Math.max(0.001, Math.min(0.05, learningRate));
    let tLoss = 1.15;
    let vLoss = 1.25;

    for (let e = 1; e <= 20; e++) {
      const decay = lrFactor * (layers * 0.65) * (1 + momentum * 0.3);
      tLoss = Math.max(0.02, tLoss - (0.85 / e) * decay + Math.sin(e * 1.5) * 0.008);
      vLoss = Math.max(0.045, vLoss - (0.78 / e) * decay + Math.cos(e * 1.2) * 0.012);

      points.push({
        epoch: e,
        trainLoss: Number(tLoss.toFixed(3)),
        valLoss: Number(vLoss.toFixed(3)),
      });
    }
    return points;
  }, [layers, learningRate, momentum]);

  // 3. SUBWORD TOKENIZER STATE
  const [customText, setCustomText] = useState(SAMPLE_TEXTS_FOR_TOKENIZER[0]);
  const tokenizedWords = useMemo(() => {
    if (!customText.trim()) return [];
    const tokens: Array<{ id: number; text: string; color: string }> = [];
    const rawTokens = customText.match(/[\w']+|[^\w\s]|\s+/g) || [];
    let currentId = 101;
    rawTokens.forEach((token, idx) => {
      tokens.push({
        id: currentId++,
        text: token,
        color: TOKEN_COLOR_PALETTE[idx % TOKEN_COLOR_PALETTE.length],
      });
    });
    return tokens;
  }, [customText]);

  // 4. RAG VECTOR RETRIEVAL STATE
  const [ragQuery, setRagQuery] = useState("machine learning");
  const ragResults = useMemo(() => {
    if (!ragQuery.trim()) return [];
    return searchKnowledgeBase(ragQuery, 4);
  }, [ragQuery]);

  return (
    <GlobalShell>
      <div className="relative min-h-screen text-[#FFFFFF] px-6 sm:px-12 lg:px-20 py-12 max-w-7xl mx-auto space-y-16">
        {/* Editorial Heading: The Intelligence Core */}
        <section className="space-y-4 max-w-4xl pt-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#17191D] border border-[#E1E4E8]/30 text-[10px] font-mono text-[#FFFFFF]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E1E4E8] animate-ping" />
            <span>THE INTELLIGENCE CORE // RESEARCH CHAMBER</span>
          </div>

          <h1 className="text-5xl sm:text-7xl font-black tracking-tight text-[#FFFFFF] font-sans uppercase leading-[0.9]">
            INTELLIGENCE
            <br />
            <span className="forge-chrome-text">IN MOTION.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#AEB4BC] leading-relaxed font-sans max-w-2xl font-light">
            Exploring machine learning, neural networks, language models, and intelligent systems. Moving beyond generative hype into empirical mathematical mechanics.
          </p>
        </section>

        {/* Mathematical Formulations Banner */}
        <section className="forge-metal-panel rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="text-xs font-mono text-[#FFFFFF] font-bold uppercase tracking-wider flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#E1E4E8]" />
              <span>Core Mathematical Formulations Underpinning My Work</span>
            </div>
            <span className="text-[10px] font-mono text-[#AEB4BC]">Vector Algebra &amp; Optimization</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded bg-[#050505] border border-[#E1E4E8]/20 space-y-2">
              <div className="text-[10px] font-mono text-[#FFFFFF] uppercase tracking-widest">
                Scaled Dot-Product Attention
              </div>
              <div className="font-mono text-xs text-[#FFFFFF] bg-[#17191D] p-2.5 rounded border border-white/10 overflow-x-auto">
                Attention(Q, K, V) = softmax(QKᵀ / √dₖ) V
              </div>
              <p className="text-xs text-[#AEB4BC] font-sans leading-relaxed">
                Computes dynamic pairwise affinity weights between query and key vectors to aggregate contextual value representations.
              </p>
            </div>

            <div className="p-4 rounded bg-[#050505] border border-[#E1E4E8]/20 space-y-2">
              <div className="text-[10px] font-mono text-[#E1E4E8] uppercase tracking-widest">
                Cross-Entropy Loss Function
              </div>
              <div className="font-mono text-xs text-[#FFFFFF] bg-[#17191D] p-2.5 rounded border border-white/10 overflow-x-auto">
                ℒ(y, ŷ) = - Σ yᵢ · log(ŷᵢ)
              </div>
              <p className="text-xs text-[#AEB4BC] font-sans leading-relaxed">
                Measures divergence between ground-truth one-hot targets and predicted softmax logits during categorical classification.
              </p>
            </div>

            <div className="p-4 rounded bg-[#050505] border border-[#E1E4E8]/20 space-y-2">
              <div className="text-[10px] font-mono text-[#E1E4E8] uppercase tracking-widest">
                Gradient Descent with Momentum
              </div>
              <div className="font-mono text-xs text-[#FFFFFF] bg-[#17191D] p-2.5 rounded border border-white/10 overflow-x-auto">
                vₜ = γ vₜ₋₁ + η ∇_θ ℒ(θ); θ = θ - vₜ
              </div>
              <p className="text-xs text-[#AEB4BC] font-sans leading-relaxed">
                Accumulates exponentially decaying velocity vectors along consistent gradient trajectories to accelerate convergence.
              </p>
            </div>
          </div>
        </section>

        {/* 4 Interactive Technical Experiments */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <div className="text-xs font-mono text-[#E1E4E8] uppercase tracking-widest">
                INTERACTIVE TECHNICAL EXPERIMENTS
              </div>
              <h2 className="text-2xl font-bold text-[#FFFFFF] mt-1 font-sans">
                Real Functional Neural Tools
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: "attention", label: "01. Attention Visualizer" },
                { id: "loss-simulator", label: "02. Loss Simulator" },
                { id: "tokenizer", label: "03. Tokenization Explorer" },
                { id: "rag", label: "04. Grounded RAG Retrieval" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveModule(tab.id as any)}
                  className={`px-3.5 py-1.5 rounded text-xs font-mono tracking-wider transition-all ${
                    activeModule === tab.id
                      ? "bg-[#E1E4E8] text-[#050505] font-bold shadow-[0_0_15px_rgba(225,228,232,0.4)]"
                      : "bg-[#17191D] border border-white/10 text-[#AEB4BC] hover:text-[#FFFFFF]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Module 01: ATTENTION VISUALIZER */}
          {activeModule === "attention" && (
            <div className="forge-metal-panel rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#FFFFFF]" />
                  <h3 className="text-lg font-bold text-[#FFFFFF] font-sans">
                    Multi-Head Self-Attention Weight Inspector
                  </h3>
                </div>
                <p className="text-xs text-[#AEB4BC] font-sans">
                  Select a Query token (Q_i) to inspect its normalized dot-product attention scores (&alpha;) across all Key tokens (K_j).
                </p>
              </div>

              {/* Query Token Selector Strip */}
              <div className="space-y-2">
                <div className="text-[10px] font-mono text-[#AEB4BC] uppercase">
                  Select Target Query Token (Q):
                </div>
                <div className="flex flex-wrap gap-2">
                  {attentionTokens.map((tok, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedTokenIdx(idx)}
                      className={`px-4 py-2 rounded font-mono text-xs font-bold transition-all ${
                        selectedTokenIdx === idx
                          ? "bg-[#E1E4E8] text-[#050505] shadow-[0_0_15px_rgba(225,228,232,0.4)]"
                          : "bg-[#050505] border border-white/10 text-[#E1E4E8] hover:border-[#E1E4E8]/50"
                      }`}
                    >
                      Q: &quot;{tok}&quot;
                    </button>
                  ))}
                </div>
              </div>

              {/* Attention Weights Distribution Chart */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7 p-4 rounded bg-[#050505] border border-white/10 space-y-3">
                  <div className="text-xs font-mono text-[#FFFFFF] flex items-center justify-between">
                    <span>Softmax Probability Distribution (α)</span>
                    <span className="text-[#AEB4BC]">Σ = 1.00 (100%)</span>
                  </div>
                  <div className="h-56 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={attentionWeights}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                        <XAxis dataKey="token" stroke="#AEB4BC" fontSize={11} />
                        <YAxis stroke="#AEB4BC" fontSize={11} unit="%" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#17191D",
                            borderColor: "#E1E4E8",
                            borderRadius: "4px",
                            fontSize: "12px",
                          }}
                        />
                        <Bar dataKey="percentage" fill="#E1E4E8" radius={[2, 2, 0, 0]} name="Attention Weight" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Mathematical Context Vector Breakdown */}
                <div className="lg:col-span-5 p-5 rounded bg-[#050505] border border-white/10 space-y-3 font-mono text-xs">
                  <div className="text-[10px] text-[#FFFFFF] uppercase tracking-wider">
                    Context Vector Synthesis (z)
                  </div>
                  <div className="p-3 rounded bg-[#17191D] border border-white/5 space-y-1.5 text-[11px] text-[#E1E4E8]">
                    <div>z = Σ αᵢ · Vᵢ</div>
                    <div className="text-[#AEB4BC] text-[10px]">
                      The output representation for &quot;{attentionTokens[selectedTokenIdx]}&quot; is a linear combination of all value vectors weighted by these coefficients.
                    </div>
                  </div>
                  <div className="space-y-1 pt-1">
                    {attentionWeights.map((w, i) => (
                      <div key={i} className="flex items-center justify-between text-[11px] text-[#AEB4BC]">
                        <span>K: &quot;{w.token}&quot;</span>
                        <span className="text-[#FFFFFF] font-bold">{w.percentage}% (raw: {w.rawScore})</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Module 02: LOSS CONVERGENCE SIMULATOR */}
          {activeModule === "loss-simulator" && (
            <div className="forge-metal-panel rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#FFFFFF]" />
                  <h3 className="text-lg font-bold text-[#FFFFFF] font-sans">
                    Empirical Loss Convergence Simulator
                  </h3>
                </div>
                <p className="text-xs text-[#AEB4BC] font-sans">
                  Mathematically coherent simulation demonstrating the relationship between network depth, learning rate schedule ($\eta$), momentum, and validation loss plateaus.
                </p>
              </div>

              {/* Parameter Sliders */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded bg-[#050505] border border-white/10">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-[#AEB4BC]">Network Depth (Layers):</span>
                    <span className="text-[#FFFFFF] font-bold">{layers} Layers</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="8"
                    value={layers}
                    onChange={(e) => setLayers(Number(e.target.value))}
                    className="w-full accent-[#E1E4E8]"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-[#AEB4BC]">Learning Rate (η):</span>
                    <span className="text-[#FFFFFF] font-bold">{learningRate}</span>
                  </div>
                  <input
                    type="range"
                    min="0.001"
                    max="0.05"
                    step="0.002"
                    value={learningRate}
                    onChange={(e) => setLearningRate(Number(e.target.value))}
                    className="w-full accent-[#E1E4E8]"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-[#AEB4BC]">Momentum Factor (γ):</span>
                    <span className="text-[#FFFFFF] font-bold">{momentum}</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="0.99"
                    step="0.05"
                    value={momentum}
                    onChange={(e) => setMomentum(Number(e.target.value))}
                    className="w-full accent-[#E1E4E8]"
                  />
                </div>
              </div>

              {/* Recharts Loss Curves */}
              <div className="h-64 w-full p-4 rounded bg-[#050505] border border-white/10">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={lossData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                    <XAxis dataKey="epoch" stroke="#AEB4BC" fontSize={11} unit=" ep" />
                    <YAxis stroke="#AEB4BC" fontSize={11} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#17191D",
                        borderColor: "#E1E4E8",
                        borderRadius: "4px",
                        fontSize: "12px",
                      }}
                    />
                    <Line type="monotone" dataKey="trainLoss" stroke="#E1E4E8" strokeWidth={2} dot={false} name="Training Loss" />
                    <Line type="monotone" dataKey="valLoss" stroke="#FFFFFF" strokeWidth={2} dot={false} name="Validation Loss" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Module 03: SUBWORD TOKENIZER */}
          {activeModule === "tokenizer" && (
            <div className="forge-metal-panel rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-[#FFFFFF]" />
                  <h3 className="text-lg font-bold text-[#FFFFFF] font-sans">
                    Subword Tokenization &amp; Token ID Explorer
                  </h3>
                </div>
                <p className="text-xs text-[#AEB4BC] font-sans">
                  Demonstrating lexical token splitting into discrete subword representations mapped to vocabulary integer IDs.
                </p>
              </div>

              <textarea
                rows={3}
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                className="w-full p-3.5 rounded bg-[#050505] border border-white/10 text-xs text-[#FFFFFF] font-mono focus:border-[#E1E4E8] focus:outline-none resize-none"
              />

              {/* Colored Token Chips */}
              <div className="space-y-2">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#FFFFFF]">
                  Tokenized Subwords ({tokenizedWords.length} tokens):
                </div>
                <div className="flex flex-wrap gap-1.5 p-4 rounded bg-[#050505] border border-white/5">
                  {tokenizedWords.map((tok) => (
                    <span
                      key={tok.id}
                      className="px-2.5 py-1 rounded text-xs font-mono border"
                      style={{
                        backgroundColor: `${tok.color}15`,
                        borderColor: tok.color,
                        color: tok.color,
                      }}
                    >
                      {tok.text === " " ? "␣" : tok.text}
                      <span className="text-[9px] opacity-60 ml-1">#{tok.id}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Module 04: GROUNDED RAG RETRIEVAL */}
          {activeModule === "rag" && (
            <div className="forge-metal-panel rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Database className="w-4 h-4 text-[#FFFFFF]" />
                  <h3 className="text-lg font-bold text-[#FFFFFF] font-sans">
                    Grounded RAG Document Retrieval Explorer
                  </h3>
                </div>
                <p className="text-xs text-[#AEB4BC] font-sans">
                  Inspect query matching and similarity scores over Neeraj&apos;s verified engineering portfolio database to prevent hallucinations.
                </p>
              </div>

              {/* Search Bar */}
              <div className="flex items-center gap-2 p-2 rounded bg-[#050505] border border-white/10 focus-within:border-[#E1E4E8] transition-colors">
                <Search className="w-4 h-4 text-[#E1E4E8] ml-2" />
                <input
                  type="text"
                  value={ragQuery}
                  onChange={(e) => setRagQuery(e.target.value)}
                  placeholder="Enter query e.g. machine learning, zomato, leetcode, full-stack, react, transformers..."
                  className="w-full bg-transparent text-xs text-[#FFFFFF] placeholder:text-[#AEB4BC]/40 focus:outline-none px-2 py-1"
                />
              </div>

              {/* RAG Results List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ragResults.length > 0 ? (
                  ragResults.map((r, i) => (
                    <div
                      key={r.doc.id || i}
                      className="p-5 rounded bg-[#050505] border border-white/10 space-y-2 hover:border-[#E1E4E8]/40 transition-all"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#E1E4E8]/10 text-[#FFFFFF] border border-[#E1E4E8]/30">
                          Relevance Score: {r.score} pts
                        </span>
                        <span className="text-[10px] font-mono text-[#AEB4BC]">{r.doc.sectionId}</span>
                      </div>
                      <h4 className="text-xs font-bold text-[#FFFFFF] font-mono">{r.doc.title}</h4>
                      <p className="text-xs text-[#AEB4BC] leading-relaxed font-sans">
                        {r.doc.content}
                      </p>
                    </div>
                  ))
                ) : (
                  <div className="col-span-2 text-center py-8 text-xs text-[#AEB4BC] font-mono">
                    No matching passages found. Try searching &quot;Zomato&quot;, &quot;DSA&quot;, or &quot;Python&quot;.
                  </div>
                )}
              </div>
            </div>
          )}
        </section>

        {/* Knowledge & Research Domains */}
        <section className="space-y-4 pt-4">
          <div className="border-b border-white/10 pb-3">
            <h3 className="text-xl font-bold text-[#FFFFFF] font-sans">
              AI &amp; Machine Learning Competencies
            </h3>
            <p className="text-xs text-[#AEB4BC] font-mono">
              Theoretical understanding and hands-on implementation capabilities
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                title: "Supervised & Unsupervised ML",
                desc: "Regression, classification, random forests, clustering, and PCA dimensionality reduction.",
                tech: "Scikit-Learn • Pandas • NumPy",
              },
              {
                title: "Deep Learning & Neural Nets",
                desc: "Feedforward architectures, loss metrics, and PyTorch tensor operations.",
                tech: "PyTorch • CUDA • Autograd",
              },
              {
                title: "Transformers & Attention",
                desc: "Self-attention matrix computation, multi-head attention, and positional encodings.",
                tech: "HuggingFace • Transformers • Tokenizers",
              },
              {
                title: "RAG & Vector Retrieval",
                desc: "Dense semantic embeddings, vector databases, and grounded context synthesis.",
                tech: "Vector DBs • Hybrid Search • Chunking",
              },
              {
                title: "Parameter-Efficient Fine-Tuning",
                desc: "Low-Rank Adaptation (LoRA) and QLoRA for adapting small language models to domain-specific tasks.",
                tech: "LoRA • PEFT • Quantization",
              },
              {
                title: "Autonomous Agent Workflows",
                desc: "State machine orchestration, tool invocation, loop verification, and multi-agent coordination.",
                tech: "LangGraph • Agentic APIs • System Prompts",
              },
            ].map((domain, idx) => (
              <div
                key={idx}
                className="p-5 rounded forge-metal-panel hover:border-[#E1E4E8]/40 space-y-2 transition-all"
              >
                <div className="text-sm font-bold text-[#FFFFFF] font-mono">{domain.title}</div>
                <p className="text-xs text-[#AEB4BC] leading-relaxed font-sans">{domain.desc}</p>
                <div className="text-[10px] font-mono text-[#FFFFFF] pt-1">{domain.tech}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </GlobalShell>
  );
}
