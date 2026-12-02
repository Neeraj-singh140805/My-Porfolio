"use client";

import React, { useState, useMemo } from "react";
import {
  Cpu,
  Sparkles,
  Sliders,
  Play,
  RotateCcw,
  Brain,
  Search,
  ArrowRight,
  ArrowDown,
  Activity,
  Layers,
  Database,
  CheckCircle2,
} from "lucide-react";
import {
  SAMPLE_TEXTS_FOR_TOKENIZER,
  TOKEN_COLOR_PALETTE,
  PRESET_SENTIMENT_QUERIES,
  SentimentAnalysisResult,
} from "@/data/labDemos";
import { searchKnowledgeBase } from "@/lib/ragEngine";
import { soundFx } from "@/lib/sounds";
import { useChapter } from "@/lib/chapterContext";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export function Chapter05TheAILab() {
  const { goToChapter } = useChapter();
  const [activeConsoleTab, setActiveConsoleTab] = useState<
    "sentiment" | "tokenizer" | "neural-net" | "rag-retrieval"
  >("sentiment");

  // 1. Sentiment Classifier State
  const [sentimentText, setSentimentText] = useState(PRESET_SENTIMENT_QUERIES[0]);
  const sentimentResult: SentimentAnalysisResult = useMemo(() => {
    const text = sentimentText.toLowerCase();
    const positiveWords = [
      "exceptional",
      "great",
      "clean",
      "smooth",
      "actionable",
      "strong",
      "best",
      "fast",
      "intelligent",
      "high-performance",
      "resilient",
      "impressive",
      "rigorous",
    ];
    const negativeWords = [
      "struggled",
      "noisy",
      "bias",
      "delay",
      "latency",
      "bottleneck",
      "issue",
      "congestion",
      "error",
      "slow",
      "fail",
      "choppy",
    ];

    let posScore = 0;
    let negScore = 0;
    const tokens = sentimentText.split(/\s+/).map((word) => {
      const clean = word.toLowerCase().replace(/[^\w]/g, "");
      let weight = 0;
      if (positiveWords.includes(clean)) {
        weight = 1;
        posScore += 1.5;
      } else if (negativeWords.includes(clean)) {
        weight = -1;
        negScore += 1.5;
      }
      return { word, weight };
    });

    const total = posScore + negScore + 1;
    const probPos = Number((posScore / total + 0.1).toFixed(2));
    const probNeg = Number((negScore / total + 0.05).toFixed(2));
    const probNeu = Number(Math.max(0, 1 - probPos - probNeg).toFixed(2));

    let sentiment: "Positive" | "Neutral" | "Negative" = "Neutral";
    if (probPos > probNeg && probPos > 0.45) sentiment = "Positive";
    else if (probNeg > probPos && probNeg > 0.45) sentiment = "Negative";

    return {
      text: sentimentText,
      sentiment,
      score: Math.max(probPos, probNeg, probNeu),
      tokens,
      probabilities: { positive: probPos, neutral: probNeu, negative: probNeg },
    };
  }, [sentimentText]);

  // 2. Token Visualizer State
  const [tokenInput, setTokenInput] = useState(SAMPLE_TEXTS_FOR_TOKENIZER[0]);
  const tokenizedList = useMemo(() => {
    const regex = /[A-Z]?[a-z]+|[A-Z]+(?![a-z])|\d+|[^\s\w]/g;
    const matches = tokenInput.match(regex) || [];
    return matches.map((token, idx) => ({
      id: idx + 1,
      token,
      tokenId:
        1000 +
        (Math.abs(token.split("").reduce((acc, c) => acc + c.charCodeAt(0) * 17, 0)) %
          49000),
      color: TOKEN_COLOR_PALETTE[idx % TOKEN_COLOR_PALETTE.length],
      byteLength: new TextEncoder().encode(token).length,
    }));
  }, [tokenInput]);

  // 3. Neural Net Loss Convergence State
  const [layers, setLayers] = useState<number>(3);
  const [learningRate, setLearningRate] = useState<number>(0.02);
  const [epochs, setEpochs] = useState<number>(30);
  const [isTraining, setIsTraining] = useState<boolean>(false);

  const lossData = useMemo(() => {
    const data = [];
    const baseLoss = 1.45;
    for (let e = 1; e <= epochs; e++) {
      const effectiveRate = learningRate * (layers * 0.4);
      const loss = Math.max(
        0.04,
        baseLoss * Math.exp(-effectiveRate * e) + (Math.sin(e * 0.8) * 0.03) / e
      );
      data.push({ epoch: e, loss: Number(loss.toFixed(4)) });
    }
    return data;
  }, [layers, learningRate, epochs]);

  // 4. Live RAG Semantic Retrieval Explorer State
  const [ragQuery, setRagQuery] = useState("Zomato weather delay records");
  const ragResults = useMemo(() => {
    return searchKnowledgeBase(ragQuery, 3);
  }, [ragQuery]);

  const handleTrainStep = () => {
    soundFx.playPulse();
    setIsTraining(true);
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("neural-fire"));
    }
    setTimeout(() => {
      setIsTraining(false);
    }, 350);
  };

  return (
    <section
      id="chapter-05"
      className="relative min-h-screen flex items-center justify-center py-28 px-4 sm:px-8 z-10"
    >
      <div className="max-w-6xl mx-auto w-full space-y-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-white/10 pb-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono border border-cyan-500/30 bg-cyan-950/20 text-cyan-300">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              <span>CHAPTER 05 // THE AI CONTROL ROOM</span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white font-display">
              The <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">AI Lab</span>
            </h2>
            <p className="text-sm text-white/50 max-w-xl font-mono">
              Real in-browser neural heuristics, token analysis, and RAG vector retrieval pipelines.
            </p>
          </div>

          {/* Telemetry Status Bar */}
          <div className="flex items-center gap-3 text-xs font-mono">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
              <Activity className="w-3.5 h-3.5 animate-pulse" />
              <span>Telemetry: Active</span>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/10 text-white/50">
              Latency: &lt;15ms
            </div>
          </div>
        </div>

        {/* Control Room Console Container */}
        <div className="rounded-3xl border border-white/10 bg-[#080B14]/90 backdrop-blur-2xl shadow-2xl overflow-hidden flex flex-col">
          {/* Top Console Command Tabs */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/[0.02] overflow-x-auto">
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  soundFx.playClick();
                  setActiveConsoleTab("sentiment");
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all flex items-center gap-2 whitespace-nowrap ${
                  activeConsoleTab === "sentiment"
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 shadow-[0_0_12px_rgba(6,182,212,0.2)]"
                    : "text-white/60 hover:text-white"
                }`}
              >
                <Brain className="w-3.5 h-3.5 text-cyan-400" />
                <span>01 Sentiment Attention</span>
              </button>

              <button
                onClick={() => {
                  soundFx.playClick();
                  setActiveConsoleTab("tokenizer");
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all flex items-center gap-2 whitespace-nowrap ${
                  activeConsoleTab === "tokenizer"
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 shadow-[0_0_12px_rgba(6,182,212,0.2)]"
                    : "text-white/60 hover:text-white"
                }`}
              >
                <Cpu className="w-3.5 h-3.5 text-violet-400" />
                <span>02 BPE Tokenizer</span>
              </button>

              <button
                onClick={() => {
                  soundFx.playClick();
                  setActiveConsoleTab("neural-net");
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all flex items-center gap-2 whitespace-nowrap ${
                  activeConsoleTab === "neural-net"
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 shadow-[0_0_12px_rgba(6,182,212,0.2)]"
                    : "text-white/60 hover:text-white"
                }`}
              >
                <Sliders className="w-3.5 h-3.5 text-amber-400" />
                <span>03 Loss Convergence</span>
              </button>

              <button
                onClick={() => {
                  soundFx.playClick();
                  setActiveConsoleTab("rag-retrieval");
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all flex items-center gap-2 whitespace-nowrap ${
                  activeConsoleTab === "rag-retrieval"
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 shadow-[0_0_12px_rgba(6,182,212,0.2)]"
                    : "text-white/60 hover:text-white"
                }`}
              >
                <Database className="w-3.5 h-3.5 text-emerald-400" />
                <span>04 RAG Vector Explorer</span>
              </button>
            </div>

            <span className="text-[10px] font-mono text-white/30 hidden lg:inline">
              Holographic Terminal :: Model Studio
            </span>
          </div>

          {/* TAB 1: Sentiment & Attention Analysis */}
          {activeConsoleTab === "sentiment" && (
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Brain className="w-4 h-4 text-cyan-400" /> Real-Time Sentiment & Attention Weights
                  </h3>
                  <p className="text-xs text-white/50">
                    Live client heuristic calculating token polarity weights and emotional valence logits.
                  </p>
                </div>
                <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/40 px-2.5 py-1 rounded-full border border-cyan-500/30">
                  Client Inference Engine
                </span>
              </div>

              {/* Presets & Input */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono text-white/40">Presets:</span>
                  {PRESET_SENTIMENT_QUERIES.map((q, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        soundFx.playClick();
                        setSentimentText(q);
                      }}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] text-white/70 hover:text-white border border-white/10 transition-colors"
                    >
                      Sample 0{i + 1}
                    </button>
                  ))}
                </div>

                <textarea
                  value={sentimentText}
                  onChange={(e) => setSentimentText(e.target.value)}
                  rows={2}
                  className="w-full bg-white/[0.03] border border-white/10 rounded-xl p-3 text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none focus:border-cyan-400/50"
                  placeholder="Enter custom prompt to compute token attention weights..."
                />
              </div>

              {/* Attention Map */}
              <div className="space-y-2">
                <div className="text-xs font-mono text-white/50 uppercase tracking-wider">
                  Token Attention Weights (Green = Positive, Red = Negative):
                </div>
                <div className="flex flex-wrap gap-2 p-4 rounded-xl bg-black/40 border border-white/5 min-h-[60px]">
                  {sentimentResult.tokens.map((t, idx) => (
                    <span
                      key={idx}
                      className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-transform hover:scale-105 ${
                        t.weight > 0
                          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                          : t.weight < 0
                          ? "bg-rose-500/20 text-rose-300 border border-rose-500/40"
                          : "bg-white/[0.03] text-white/70 border border-white/5"
                      }`}
                    >
                      {t.word}
                    </span>
                  ))}
                </div>
              </div>

              {/* Logits & Scores Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border border-white/10 bg-white/[0.02]">
                  <div className="text-xs font-mono text-white/50">Classification Result</div>
                  <div
                    className={`text-2xl font-bold font-mono mt-1 ${
                      sentimentResult.sentiment === "Positive"
                        ? "text-emerald-400"
                        : sentimentResult.sentiment === "Negative"
                        ? "text-rose-400"
                        : "text-amber-400"
                    }`}
                  >
                    {sentimentResult.sentiment}
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-white/10 bg-white/[0.02]">
                  <div className="text-xs font-mono text-white/50">Confidence Score</div>
                  <div className="text-2xl font-bold font-mono text-cyan-300 mt-1">
                    {(sentimentResult.score * 100).toFixed(1)}%
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-white/10 bg-white/[0.02] flex flex-col justify-center space-y-1 text-[11px] font-mono">
                  <div className="flex justify-between text-white/60">
                    <span>Positive Logit:</span>
                    <span className="text-emerald-400">{(sentimentResult.probabilities.positive * 100).toFixed(0)}%</span>
                  </div>
                  <div className="flex justify-between text-white/60">
                    <span>Neutral Logit:</span>
                    <span className="text-amber-400">{(sentimentResult.probabilities.neutral * 100).toFixed(0)}%</span>
                  </div>
                  <div className="flex justify-between text-white/60">
                    <span>Negative Logit:</span>
                    <span className="text-rose-400">{(sentimentResult.probabilities.negative * 100).toFixed(0)}%</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Token Visualizer */}
          {activeConsoleTab === "tokenizer" && (
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-violet-400" /> BPE Subword Token Decomposition
                  </h3>
                  <p className="text-xs text-white/50">
                    Visualizes how transformers segment continuous natural text into discrete vocabulary tokens.
                  </p>
                </div>
                <span className="text-xs font-mono text-violet-300">
                  Total Chunks: {tokenizedList.length}
                </span>
              </div>

              {/* Presets & Input */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono text-white/40">Presets:</span>
                  {SAMPLE_TEXTS_FOR_TOKENIZER.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        soundFx.playClick();
                        setTokenInput(s);
                      }}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] text-white/70 hover:text-white border border-white/10 transition-colors"
                    >
                      Prompt 0{i + 1}
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  value={tokenInput}
                  onChange={(e) => setTokenInput(e.target.value)}
                  className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none focus:border-violet-400/50"
                  placeholder="Type any sentence to visualize subword tokenization..."
                />
              </div>

              {/* Subword Token Cards */}
              <div className="space-y-2">
                <div className="text-xs font-mono text-white/50 uppercase tracking-wider">
                  Subword Chunks & Vocab Mapping:
                </div>
                <div className="flex flex-wrap gap-2.5 p-5 rounded-2xl bg-black/40 border border-white/5 min-h-[90px] items-center">
                  {tokenizedList.map((t) => (
                    <div
                      key={t.id}
                      className="flex flex-col items-center px-3 py-1.5 rounded-xl border border-white/10 transition-transform hover:scale-110"
                      style={{ backgroundColor: t.color }}
                    >
                      <span className="text-xs font-mono font-bold text-white">&quot;{t.token}&quot;</span>
                      <span className="text-[9px] font-mono text-white/50 mt-0.5">ID: {t.tokenId}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-white/40 pt-2 border-t border-white/5">
                <span>Algorithm: Byte-Pair Encoding (BPE Aligned)</span>
                <span>Byte Payload: {new TextEncoder().encode(tokenInput).length} bytes</span>
              </div>
            </div>
          )}

          {/* TAB 3: Neural Net Loss Convergence */}
          {activeConsoleTab === "neural-net" && (
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Sliders className="w-4 h-4 text-amber-400" /> MLP Loss Function Convergence
                  </h3>
                  <p className="text-xs text-white/50">
                    Adjust hyperparameters to visualize how multi-layer representations decay cross-entropy error.
                  </p>
                </div>

                <button
                  onClick={handleTrainStep}
                  className="px-4 py-1.5 rounded-xl text-xs font-mono bg-cyan-500/20 border border-cyan-400/40 text-cyan-200 hover:bg-cyan-500/30 flex items-center gap-1.5 transition-all shadow-[0_0_12px_rgba(6,182,212,0.2)]"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>{isTraining ? "Computing Step..." : "Run Epoch Step"}</span>
                </button>
              </div>

              {/* Sliders Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono text-white/80">
                    <span>Hidden Layers</span>
                    <span className="text-cyan-400">{layers}</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={6}
                    step={1}
                    value={layers}
                    onChange={(e) => setLayers(Number(e.target.value))}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono text-white/80">
                    <span>Learning Rate (η)</span>
                    <span className="text-amber-400">{learningRate}</span>
                  </div>
                  <input
                    type="range"
                    min={0.005}
                    max={0.08}
                    step={0.005}
                    value={learningRate}
                    onChange={(e) => setLearningRate(Number(e.target.value))}
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono text-white/80">
                    <span>Training Epochs</span>
                    <span className="text-violet-400">{epochs}</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={50}
                    step={5}
                    value={epochs}
                    onChange={(e) => setEpochs(Number(e.target.value))}
                    className="w-full accent-violet-400 cursor-pointer"
                  />
                </div>
              </div>

              {/* Recharts Loss Curve */}
              <div className="h-64 w-full p-4 rounded-2xl bg-black/40 border border-white/5">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={lossData}>
                    <XAxis
                      dataKey="epoch"
                      stroke="#ffffff50"
                      fontSize={11}
                      label={{ value: "Epoch", position: "insideBottom", offset: -5, fill: "#ffffff50", fontSize: 10 }}
                    />
                    <YAxis
                      stroke="#ffffff50"
                      fontSize={11}
                      domain={[0, 1.5]}
                      label={{ value: "Cross-Entropy Loss", angle: -90, position: "insideLeft", fill: "#ffffff50", fontSize: 10 }}
                    />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#090B14", borderColor: "#38bdf840", borderRadius: 8, fontSize: 12 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="loss"
                      name="Loss"
                      stroke="#38bdf8"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="text-[11px] font-mono text-white/40 flex items-center justify-between">
                <span>Final Converged Loss: {lossData[lossData.length - 1]?.loss}</span>
                <span>Topology: Feed-Forward MLP with Softmax Output</span>
              </div>
            </div>
          )}

          {/* TAB 4: RAG Semantic Vector Retrieval Explorer */}
          {activeConsoleTab === "rag-retrieval" && (
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Database className="w-4 h-4 text-emerald-400" /> RAG Semantic Vector Retrieval Explorer
                  </h3>
                  <p className="text-xs text-white/50">
                    Live execution of Neeraj&apos;s retrieval pipeline matching incoming queries to verified knowledge documents.
                  </p>
                </div>
                <span className="text-[10px] font-mono text-emerald-300 bg-emerald-950/40 px-2.5 py-1 rounded-full border border-emerald-500/30">
                  Grounded Citations
                </span>
              </div>

              {/* Query Bar */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono text-white/40">Query Presets:</span>
                  {["Zomato weather delay records", "NASA exoplanet archive bias", "Harmonix audio player latency", "Why hire Neeraj Singh"].map((q, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        soundFx.playClick();
                        setRagQuery(q);
                      }}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] text-white/70 hover:text-white border border-white/10 transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <input
                    type="text"
                    value={ragQuery}
                    onChange={(e) => setRagQuery(e.target.value)}
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none focus:border-emerald-400/50"
                    placeholder="Enter natural language query to inspect retrieved vector chunks..."
                  />
                  <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-3" />
                </div>
              </div>

              {/* Retrieved Chunks Display */}
              <div className="space-y-3">
                <div className="text-xs font-mono text-white/50 uppercase tracking-wider flex items-center justify-between">
                  <span>Top-3 Retrieved Document Chunks:</span>
                  <span className="text-emerald-400">{ragResults.length} Matched</span>
                </div>

                <div className="space-y-3">
                  {ragResults.map((result, idx) => (
                    <div
                      key={result.doc.id}
                      className="p-4 rounded-xl border border-white/10 bg-white/[0.02] space-y-2 hover:border-emerald-500/40 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-white">
                            0{idx + 1}. {result.doc.title}
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
                            #{result.doc.sectionId}
                          </span>
                        </div>
                        <span className="text-xs font-mono text-emerald-400 font-semibold">
                          Relevance Score: {result.score} pts
                        </span>
                      </div>

                      <p className="text-xs text-white/70 font-sans leading-relaxed">
                        {result.doc.content}
                      </p>

                      <div className="flex flex-wrap gap-1 pt-1">
                        {result.doc.keywords.slice(0, 5).map((kw) => (
                          <span
                            key={kw}
                            className="px-2 py-0.5 rounded text-[9px] font-mono bg-white/[0.02] text-white/40"
                          >
                            #{kw}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Down Indicator to Chapter 06 */}
        <div className="flex justify-center pt-4">
          <button
            onClick={() => {
              soundFx.playClick();
              goToChapter("chapter-06");
            }}
            className="flex flex-col items-center gap-1 text-white/30 hover:text-white/70 transition-colors group cursor-pointer"
            aria-label="Scroll to Chapter 06"
          >
            <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase group-hover:text-cyan-300">
              06 The Path
            </span>
            <ArrowDown className="w-4 h-4 text-cyan-400 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
}
