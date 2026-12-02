"use client";

import React, { useState, useMemo } from "react";
import {
  X,
  Cpu,
  Brain,
  Sparkles,
  Database,
  ArrowRight,
  Sliders,
  Play,
  RotateCcw,
  CheckCircle2,
  Compass,
} from "lucide-react";
import {
  SAMPLE_TEXTS_FOR_TOKENIZER,
  TOKEN_COLOR_PALETTE,
  PRESET_SENTIMENT_QUERIES,
} from "@/data/labDemos";
import { searchKnowledgeBase } from "@/lib/ragEngine";
import { soundFx } from "@/lib/sounds";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

interface WorkspaceSentimentResult {
  score: number;
  polarity: "positive" | "negative" | "neutral";
  confidence: number;
  detectedKeywords: string[];
}

interface AIResearchWorkspaceModalProps {
  isOpen: boolean;
  initialTab?: string;
  onClose: () => void;
}

export function AIResearchWorkspaceModal({
  isOpen,
  initialTab = "rag-retrieval",
  onClose,
}: AIResearchWorkspaceModalProps) {
  const [activeTab, setActiveTab] = useState<
    "rag-retrieval" | "neural-net" | "tokenizer" | "sentiment"
  >((initialTab as any) || "rag-retrieval");

  // 1. RAG Interactive State
  const [ragQuery, setRagQuery] = useState("machine learning");
  const ragResults = useMemo(() => {
    if (!ragQuery.trim()) return [];
    return searchKnowledgeBase(ragQuery, 4);
  }, [ragQuery]);

  // 2. Tokenizer State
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

  // 3. Loss Curve Simulator State
  const [layers, setLayers] = useState(3);
  const [learningRate, setLearningRate] = useState(0.01);
  const lossData = useMemo(() => {
    const points: Array<{ epoch: number; trainLoss: number; valLoss: number }> = [];
    const lrFactor = Math.max(0.001, Math.min(0.05, learningRate));
    let tLoss = 1.0;
    let vLoss = 1.1;

    for (let e = 1; e <= 20; e++) {
      const decay = lrFactor * (layers * 0.7);
      tLoss = Math.max(0.02, tLoss - (0.8 / e) * decay + Math.sin(e) * 0.01);
      vLoss = Math.max(0.04, vLoss - (0.75 / e) * decay + Math.cos(e) * 0.015);

      points.push({
        epoch: e,
        trainLoss: Number(tLoss.toFixed(3)),
        valLoss: Number(vLoss.toFixed(3)),
      });
    }
    return points;
  }, [layers, learningRate]);

  // 4. Sentiment State
  const [sentimentText, setSentimentText] = useState(PRESET_SENTIMENT_QUERIES[0]);
  const sentimentResult: WorkspaceSentimentResult = useMemo(() => {
    const text = sentimentText.toLowerCase();
    const positiveWords = ["exceptional", "great", "clean", "smooth", "actionable", "strong", "best", "fast", "intelligent", "high-performance", "resilient"];
    const negativeWords = ["struggled", "noisy", "bias", "delay", "latency", "failure", "bottleneck", "slow", "poor"];

    let posHits = 0;
    let negHits = 0;

    positiveWords.forEach((w) => {
      if (text.includes(w)) posHits++;
    });
    negativeWords.forEach((w) => {
      if (text.includes(w)) negHits++;
    });

    let polarity: "positive" | "negative" | "neutral" = "neutral";
    let score = 0.5;

    if (posHits > negHits) {
      polarity = "positive";
      score = Math.min(0.98, 0.65 + posHits * 0.08);
    } else if (negHits > posHits) {
      polarity = "negative";
      score = Math.max(0.05, 0.35 - negHits * 0.08);
    }

    return {
      score,
      polarity,
      confidence: Number((Math.abs(score - 0.5) * 2).toFixed(2)),
      detectedKeywords: [...positiveWords, ...negativeWords].filter((w) => text.includes(w)),
    };
  }, [sentimentText]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#020409]/90 backdrop-blur-xl animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] rounded-3xl border border-purple-500/30 bg-[#070512] shadow-[0_0_50px_rgba(168,85,247,0.3)] overflow-hidden flex flex-col divide-y divide-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 bg-[#070512]/95 backdrop-blur-md border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-purple-500/10 text-purple-300 border border-purple-500/30">
              DISTRICT 02 // AI RESEARCH CENTER
            </span>
            <div className="hidden sm:block text-xs font-mono text-white/40">
              INTERACTIVE AI LAB WORKSPACES
            </div>
          </div>

          <button
            onClick={() => {
              soundFx.playClick();
              onClose();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 hover:border-purple-400 text-xs font-mono text-white/70 hover:text-white transition-all bg-white/[0.03]"
          >
            <Compass className="w-3.5 h-3.5 text-purple-400" />
            <span>Back to City</span>
            <X className="w-3.5 h-3.5 ml-1" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 px-6 py-3 bg-[#0a0718] border-b border-white/10 overflow-x-auto">
          {[
            { id: "rag-retrieval", label: "01 // RAG Research Unit", icon: Database },
            { id: "neural-net", label: "02 // Machine Learning Lab", icon: Brain },
            { id: "tokenizer", label: "03 // Generative AI Tokenizer", icon: Sparkles },
            { id: "sentiment", label: "04 // Self-Attention Matrix", icon: Cpu },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => {
                  soundFx.playClick();
                  setActiveTab(tab.id as any);
                }}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono whitespace-nowrap transition-all ${
                  isActive
                    ? "bg-purple-500 text-black font-bold shadow-[0_0_15px_rgba(168,85,247,0.4)]"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Workspace Body */}
        <div className="p-6 sm:p-8 space-y-6 overflow-y-auto font-sans">
          {/* TAB 1: RAG RESEARCH UNIT */}
          {activeTab === "rag-retrieval" && (
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-mono text-purple-400 tracking-wider">
                  RAG RESEARCH UNIT // VECTOR KNOWLEDGE RETRIEVAL
                </div>
                <h3 className="text-2xl font-bold text-white font-display">
                  Retrieval-Augmented Generation Architecture
                </h3>
                <p className="text-sm text-white/70">
                  Grounded retrieval over curated technical knowledge. Explore how user queries map directly to source documents with semantic cosine distance scoring.
                </p>
              </div>

              {/* Animated RAG Pipeline Topology */}
              <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02] space-y-3">
                <div className="text-[10px] font-mono text-white/40 uppercase tracking-wider">
                  Animated Pipeline Topology:
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-7 gap-2 text-center text-xs font-mono">
                  {[
                    "Documents",
                    "Chunking",
                    "Embeddings",
                    "Vector DB",
                    "Retrieval",
                    "LLM Context",
                    "Response",
                  ].map((step, idx) => (
                    <div
                      key={step}
                      className="p-3 rounded-xl border border-purple-500/20 bg-purple-950/20 text-purple-200 flex flex-col items-center justify-center space-y-1"
                    >
                      <span className="text-[9px] text-purple-400">0{idx + 1}</span>
                      <span className="font-semibold text-[11px]">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive Vector Search Input */}
              <div className="space-y-3">
                <label className="text-xs font-mono text-white/70">
                  Semantic Query Testing (Live Search):
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={ragQuery}
                    onChange={(e) => setRagQuery(e.target.value)}
                    placeholder="e.g. Zomato data science, LeetCode DSA, Harmonix audio..."
                    className="flex-1 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm text-white focus:outline-none focus:border-purple-400"
                  />
                </div>
              </div>

              {/* Results Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ragResults.map((r, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl border border-white/10 bg-white/[0.02] space-y-2 hover:border-purple-400/40 transition-colors"
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span className="text-purple-300 font-bold">{r.doc.title}</span>
                      <span className="text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/30">
                        Score: {r.score}
                      </span>
                    </div>
                    <p className="text-xs text-white/70 leading-relaxed font-sans line-clamp-3">
                      {r.doc.content}
                    </p>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {r.doc.keywords.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60"
                        >
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: MACHINE LEARNING & LOSS CONVERGENCE */}
          {activeTab === "neural-net" && (
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-mono text-purple-400 tracking-wider">
                  MACHINE LEARNING LABORATORY // LOSS CONVERGENCE
                </div>
                <h3 className="text-2xl font-bold text-white font-display">
                  Multi-Layer Perceptron Loss Convergence Simulator
                </h3>
                <p className="text-sm text-white/70">
                  Dataset → Feature Processing → Model Training → Loss Evaluation → Prediction. Adjust hidden layers and learning rate to inspect convergence dynamics.
                </p>
              </div>

              {/* Interactive Sliders */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-5 rounded-2xl border border-white/10 bg-white/[0.02]">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-white/70">Hidden Layers:</span>
                    <span className="text-purple-400 font-bold">{layers} Layers</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="8"
                    value={layers}
                    onChange={(e) => setLayers(Number(e.target.value))}
                    className="w-full accent-purple-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-white/70">Learning Rate (α):</span>
                    <span className="text-purple-400 font-bold">{learningRate}</span>
                  </div>
                  <input
                    type="range"
                    min="0.001"
                    max="0.05"
                    step="0.005"
                    value={learningRate}
                    onChange={(e) => setLearningRate(Number(e.target.value))}
                    className="w-full accent-purple-500 cursor-pointer"
                  />
                </div>
              </div>

              {/* Loss Curve Chart */}
              <div className="p-6 rounded-2xl border border-white/10 bg-[#090b16] space-y-3">
                <div className="flex justify-between items-center text-xs font-mono text-white/60">
                  <span>Training Loss vs Validation Loss over 20 Epochs</span>
                  <span className="text-purple-400">Recharts Visualizer</span>
                </div>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={lossData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                      <XAxis dataKey="epoch" stroke="#ffffff50" fontSize={11} label={{ value: "Epoch", position: "insideBottom", offset: -5 }} />
                      <YAxis stroke="#ffffff50" fontSize={11} />
                      <Tooltip contentStyle={{ backgroundColor: "#070512", borderColor: "#a855f740", borderRadius: 8, fontSize: 12 }} />
                      <Line type="monotone" dataKey="trainLoss" stroke="#38bdf8" strokeWidth={2} name="Training Loss" dot={false} />
                      <Line type="monotone" dataKey="valLoss" stroke="#a855f7" strokeWidth={2} name="Validation Loss" dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: GENERATIVE AI TOKENIZER */}
          {activeTab === "tokenizer" && (
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-mono text-purple-400 tracking-wider">
                  GENERATIVE AI RESEARCH // BPE SUBWORD TOKENIZATION
                </div>
                <h3 className="text-2xl font-bold text-white font-display">
                  Live Byte-Pair Encoding (BPE) Visualizer
                </h3>
                <p className="text-sm text-white/70">
                  Inspect how LLMs fragment raw strings into vocabulary subword tokens, token IDs, and compute context window boundaries.
                </p>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-mono text-white/70">Interactive Text Input:</label>
                <textarea
                  rows={3}
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  className="w-full p-4 rounded-xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm text-white focus:outline-none focus:border-purple-400 font-mono"
                />
              </div>

              {/* Tokens Output */}
              <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] space-y-3">
                <div className="flex justify-between text-xs font-mono text-white/60">
                  <span>Token Count: {tokenizedWords.length} tokens</span>
                  <span>Estimated Context: {(tokenizedWords.length * 1.3).toFixed(0)} chars</span>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  {tokenizedWords.map((t) => (
                    <span
                      key={t.id}
                      className="px-2.5 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 border"
                      style={{
                        backgroundColor: `${t.color}15`,
                        borderColor: `${t.color}40`,
                        color: t.color,
                      }}
                    >
                      <span className="text-white">{t.text}</span>
                      <span className="text-[10px] opacity-60">#{t.id}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: SENTIMENT & SELF-ATTENTION */}
          {activeTab === "sentiment" && (
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-mono text-purple-400 tracking-wider">
                  NLP LABORATORY // SELF-ATTENTION WEIGHT MATRIX
                </div>
                <h3 className="text-2xl font-bold text-white font-display">
                  Sentiment & Token Attention Weight Classifier
                </h3>
                <p className="text-sm text-white/70">
                  Simulates self-attention token weighting, polarity scoring, and keyword activation matrices.
                </p>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-mono text-white/70">Evaluation Query:</label>
                <input
                  type="text"
                  value={sentimentText}
                  onChange={(e) => setSentimentText(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm text-white focus:outline-none focus:border-purple-400 font-mono"
                />
              </div>

              {/* Polarity Output Card */}
              <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-mono text-white/50">Predicted Polarity:</div>
                  <div
                    className={`text-xl font-bold font-mono capitalize ${
                      sentimentResult.polarity === "positive"
                        ? "text-emerald-400"
                        : sentimentResult.polarity === "negative"
                        ? "text-rose-400"
                        : "text-amber-400"
                    }`}
                  >
                    {sentimentResult.polarity}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-xs font-mono text-white/50">Score (0 to 1):</div>
                  <div className="text-xl font-bold font-mono text-cyan-300">
                    {sentimentResult.score.toFixed(3)}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-xs font-mono text-white/50">Model Confidence:</div>
                  <div className="text-xl font-bold font-mono text-purple-400">
                    {(sentimentResult.confidence * 100).toFixed(0)}%
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
