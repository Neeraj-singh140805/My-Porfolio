"use client";

import React, { useState, useMemo } from "react";
import { Sparkles, Cpu, Sliders, Play, RotateCcw, Brain, Check, BarChart2 } from "lucide-react";
import {
  SAMPLE_TEXTS_FOR_TOKENIZER,
  TOKEN_COLOR_PALETTE,
  PRESET_SENTIMENT_QUERIES,
  SentimentAnalysisResult,
} from "@/data/labDemos";
import { soundFx } from "@/lib/sounds";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export function AILabPlayground() {
  const [activeTab, setActiveTab] = useState<"sentiment" | "tokenizer" | "neural-net">("sentiment");

  // 1. Sentiment Classifier State
  const [sentimentText, setSentimentText] = useState(PRESET_SENTIMENT_QUERIES[0]);
  const sentimentResult: SentimentAnalysisResult = useMemo(() => {
    const text = sentimentText.toLowerCase();
    const positiveWords = ["exceptional", "great", "clean", "smooth", "actionable", "strong", "best", "fast", "intelligent", "high-performance", "resilient"];
    const negativeWords = ["struggled", "noisy", "bias", "delay", "latency", "bottleneck", "issue", "congestion", "error", "slow", "fail"];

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
    // Heuristic BPE-style token splitting
    const regex = /[A-Z]?[a-z]+|[A-Z]+(?![a-z])|\d+|[^\s\w]/g;
    const matches = tokenInput.match(regex) || [];
    return matches.map((token, idx) => ({
      id: idx + 1,
      token,
      tokenId: 1000 + (Math.abs(token.split("").reduce((acc, c) => acc + c.charCodeAt(0) * 17, 0)) % 49000),
      color: TOKEN_COLOR_PALETTE[idx % TOKEN_COLOR_PALETTE.length],
      byteLength: new TextEncoder().encode(token).length,
    }));
  }, [tokenInput]);

  // 3. Neural Net Playground State
  const [layers, setLayers] = useState<number>(3);
  const [learningRate, setLearningRate] = useState<number>(0.02);
  const [epochs, setEpochs] = useState<number>(30);
  const [isTraining, setIsTraining] = useState<boolean>(false);

  const lossData = useMemo(() => {
    const data = [];
    const baseLoss = 1.45;
    for (let e = 1; e <= epochs; e++) {
      // Exponential loss curve simulated based on layers and LR
      const effectiveRate = learningRate * (layers * 0.4);
      const loss = Math.max(0.04, baseLoss * Math.exp(-effectiveRate * e) + (Math.sin(e * 0.8) * 0.03) / e);
      data.push({ epoch: e, loss: Number(loss.toFixed(4)) });
    }
    return data;
  }, [layers, learningRate, epochs]);

  const handleTrainSimulation = () => {
    soundFx.playPulse();
    setIsTraining(true);
    setTimeout(() => {
      setIsTraining(false);
    }, 400);
  };

  return (
    <section id="ai-lab" className="py-24 px-4 sm:px-6 relative z-10">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Section Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border border-cyan-400/30 bg-cyan-950/30 text-cyan-300">
            <Cpu className="w-3.5 h-3.5" />
            <span>03 // INTERACTIVE EXPERIMENTS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            AI Lab & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">Playground</span>
          </h2>
          <p className="text-sm text-white/60 max-w-xl mx-auto">
            Hands-on machine learning micro-experiments executing right inside your browser.
          </p>
        </div>

        {/* Lab Navigation Tabs */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-xl">
            <button
              onClick={() => {
                soundFx.playClick();
                setActiveTab("sentiment");
              }}
              className={`px-4 py-2 rounded-xl text-xs font-mono transition-all flex items-center gap-2 ${
                activeTab === "sentiment"
                  ? "bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 border border-cyan-400/40 shadow-[0_0_15px_rgba(6,182,212,0.2)]"
                  : "text-white/60 hover:text-white"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Sentiment Classifier</span>
            </button>

            <button
              onClick={() => {
                soundFx.playClick();
                setActiveTab("tokenizer");
              }}
              className={`px-4 py-2 rounded-xl text-xs font-mono transition-all flex items-center gap-2 ${
                activeTab === "tokenizer"
                  ? "bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 border border-cyan-400/40 shadow-[0_0_15px_rgba(6,182,212,0.2)]"
                  : "text-white/60 hover:text-white"
              }`}
            >
              <Cpu className="w-3.5 h-3.5 text-violet-400" />
              <span>Token Visualizer</span>
            </button>

            <button
              onClick={() => {
                soundFx.playClick();
                setActiveTab("neural-net");
              }}
              className={`px-4 py-2 rounded-xl text-xs font-mono transition-all flex items-center gap-2 ${
                activeTab === "neural-net"
                  ? "bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 border border-cyan-400/40 shadow-[0_0_15px_rgba(6,182,212,0.2)]"
                  : "text-white/60 hover:text-white"
              }`}
            >
              <Sliders className="w-3.5 h-3.5 text-amber-400" />
              <span>Neural Net Loss Curve</span>
            </button>
          </div>
        </div>

        {/* TAB 1: Sentiment Classifier */}
        {activeTab === "sentiment" && (
          <div className="rounded-2xl border border-white/10 bg-[#090B14]/80 backdrop-blur-xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Brain className="w-4 h-4 text-cyan-400" /> Real-Time Sentiment & Attention Weights
                </h3>
                <p className="text-xs text-white/50">
                  Simulates linear inference logits and token-level emotional polarity.
                </p>
              </div>
              <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/40 px-2.5 py-1 rounded-full border border-cyan-500/30">
                In-Browser Inference
              </span>
            </div>

            {/* Input & Presets */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-white/40">Presets:</span>
                {PRESET_SENTIMENT_QUERIES.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => setSentimentText(q)}
                    className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] text-white/70 hover:text-white border border-white/10 transition-colors"
                  >
                    Sample {i + 1}
                  </button>
                ))}
              </div>

              <textarea
                value={sentimentText}
                onChange={(e) => setSentimentText(e.target.value)}
                rows={3}
                className="w-full bg-white/[0.03] border border-white/10 rounded-xl p-3 text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none focus:border-cyan-400/50"
                placeholder="Type any sentence to compute token sentiment..."
              />
            </div>

            {/* Token Attention Visuals */}
            <div className="space-y-2">
              <div className="text-xs font-mono text-white/50 uppercase tracking-wider">
                Token Attention Map (Green = Positive, Red = Negative):
              </div>
              <div className="flex flex-wrap gap-1.5 p-4 rounded-xl bg-black/40 border border-white/5 min-h-[60px]">
                {sentimentResult.tokens.map((t, idx) => (
                  <span
                    key={idx}
                    className={`px-2 py-0.5 rounded text-xs font-mono ${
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

            {/* Prediction Output & Probabilities */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl border border-white/10 bg-white/[0.02]">
                <div className="text-xs font-mono text-white/50">Predicted Class</div>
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
                <div className="text-xs font-mono text-white/50">Confidence Interval</div>
                <div className="text-2xl font-bold font-mono text-cyan-300 mt-1">
                  {(sentimentResult.score * 100).toFixed(1)}%
                </div>
              </div>

              <div className="p-4 rounded-xl border border-white/10 bg-white/[0.02] flex flex-col justify-center space-y-1.5">
                <div className="flex justify-between text-[11px] font-mono text-white/60">
                  <span>Positive</span>
                  <span className="text-emerald-400">{(sentimentResult.probabilities.positive * 100).toFixed(0)}%</span>
                </div>
                <div className="flex justify-between text-[11px] font-mono text-white/60">
                  <span>Neutral</span>
                  <span className="text-amber-400">{(sentimentResult.probabilities.neutral * 100).toFixed(0)}%</span>
                </div>
                <div className="flex justify-between text-[11px] font-mono text-white/60">
                  <span>Negative</span>
                  <span className="text-rose-400">{(sentimentResult.probabilities.negative * 100).toFixed(0)}%</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Token Visualizer */}
        {activeTab === "tokenizer" && (
          <div className="rounded-2xl border border-white/10 bg-[#090B14]/80 backdrop-blur-xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-violet-400" /> BPE Tokenizer Breakdown
                </h3>
                <p className="text-xs text-white/50">
                  Inspect how LLMs break raw text strings into distinct subword tokens and vocab IDs.
                </p>
              </div>
              <span className="text-xs font-mono text-violet-300">
                Total Tokens: {tokenizedList.length}
              </span>
            </div>

            {/* Presets */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-white/40">Presets:</span>
              {SAMPLE_TEXTS_FOR_TOKENIZER.map((s, i) => (
                <button
                  key={i}
                  onClick={() => setTokenInput(s)}
                  className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] text-white/70 hover:text-white border border-white/10 transition-colors"
                >
                  Prompt {i + 1}
                </button>
              ))}
            </div>

            <input
              type="text"
              value={tokenInput}
              onChange={(e) => setTokenInput(e.target.value)}
              className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none focus:border-violet-400/50"
              placeholder="Type any prompt..."
            />

            {/* Visual Token Chips */}
            <div className="space-y-2">
              <div className="text-xs font-mono text-white/50 uppercase tracking-wider">
                Subword Token Chunks:
              </div>
              <div className="flex flex-wrap gap-2 p-5 rounded-xl bg-black/40 border border-white/5 min-h-[90px] items-center">
                {tokenizedList.map((t) => (
                  <div
                    key={t.id}
                    className="flex flex-col items-center px-2.5 py-1 rounded-lg border border-white/10"
                    style={{ backgroundColor: t.color }}
                  >
                    <span className="text-xs font-mono font-bold text-white">&quot;{t.token}&quot;</span>
                    <span className="text-[9px] font-mono text-white/50 mt-0.5">ID: {t.tokenId}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs font-mono text-white/40 pt-2 border-t border-white/5">
              <span>Tokenization rule: Regex heuristic (BPE-aligned)</span>
              <span>Byte count: {new TextEncoder().encode(tokenInput).length} bytes</span>
            </div>
          </div>
        )}

        {/* TAB 3: Neural Net Playground */}
        {activeTab === "neural-net" && (
          <div className="rounded-2xl border border-white/10 bg-[#090B14]/80 backdrop-blur-xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-amber-400" /> Neural Network Loss Convergence
                </h3>
                <p className="text-xs text-white/50">
                  Adjust hyper-parameters to visualize training loss decay across training epochs.
                </p>
              </div>

              <button
                onClick={handleTrainSimulation}
                className="px-4 py-1.5 rounded-xl text-xs font-mono bg-cyan-500/20 border border-cyan-400/40 text-cyan-200 hover:bg-cyan-500/30 flex items-center gap-1.5 transition-all shadow-[0_0_12px_rgba(6,182,212,0.2)]"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Run Step</span>
              </button>
            </div>

            {/* Sliders Controls */}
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
                  <span>Epochs</span>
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

            {/* Loss Convergence Chart */}
            <div className="h-64 w-full p-4 rounded-xl bg-black/40 border border-white/5">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lossData}>
                  <XAxis dataKey="epoch" stroke="#ffffff50" fontSize={11} label={{ value: "Epoch", position: "insideBottom", offset: -5, fill: "#ffffff50", fontSize: 10 }} />
                  <YAxis stroke="#ffffff50" fontSize={11} domain={[0, 1.5]} label={{ value: "Loss", angle: -90, position: "insideLeft", fill: "#ffffff50", fontSize: 10 }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#090B14", borderColor: "#38bdf840", borderRadius: 8, fontSize: 12 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="loss"
                    name="Cross-Entropy Loss"
                    stroke="#38bdf8"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="text-[11px] font-mono text-white/40 flex items-center justify-between">
              <span>Final Simulated Loss: {lossData[lossData.length - 1]?.loss}</span>
              <span>Model Architecture: Multi-Layer Perceptron (MLP)</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
