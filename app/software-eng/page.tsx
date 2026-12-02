"use client";

import React, { useState } from "react";
import Link from "next/link";
import { GlobalShell } from "@/components/layout/GlobalShell";
import { PERSONAL_INFO } from "@/data/portfolioData";
import {
  Layers,
  Database,
  Cpu,
  Code2,
  CheckCircle2,
  ArrowRight,
  Activity,
  Network,
  ExternalLink,
} from "lucide-react";

export default function SoftwareEngineeringPage() {
  const [activeWorkflow, setActiveWorkflow] = useState<
    "audio-pipeline" | "mern-auth" | "etl-pipeline" | "dsa-engine"
  >("audio-pipeline");

  const [activeTier, setActiveTier] = useState<1 | 2 | 3 | 4>(1);

  return (
    <GlobalShell>
      <div className="relative min-h-screen text-[#FFFFFF] px-6 sm:px-12 lg:px-20 py-12 max-w-7xl mx-auto space-y-16">
        {/* Editorial Heading: The Systems Chamber */}
        <section className="space-y-4 max-w-4xl pt-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#17191D] border border-[#E1E4E8]/30 text-[10px] font-mono text-[#FFFFFF]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E1E4E8] animate-ping" />
            <span>THE SYSTEMS CHAMBER // ENGINEERING CORE</span>
          </div>

          <h1 className="text-5xl sm:text-7xl font-black tracking-tight text-[#FFFFFF] font-sans uppercase leading-[0.9]">
            ENGINEERING
            <br />
            <span className="forge-chrome-text">THE SYSTEM.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#AEB4BC] leading-relaxed font-sans max-w-2xl font-light">
            Architectural wireframes, metallic structural layers, technical grid topologies, and concrete engineering trade-offs behind real production projects.
          </p>
        </section>

        {/* 4-Tier Interactive System Topology Blueprint */}
        <section className="forge-metal-panel rounded-2xl p-6 sm:p-10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <div className="text-xs font-mono text-[#E1E4E8] uppercase tracking-widest">
                SYSTEM TOPOLOGY BLUEPRINT
              </div>
              <h2 className="text-2xl font-bold text-[#FFFFFF] mt-1 font-sans">
                Full-Stack Architecture &amp; Data Serialization
              </h2>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs text-[#AEB4BC]">
              <span className="w-2 h-2 rounded-full bg-[#FFFFFF] animate-pulse" />
              <span>ALL SERVICES OPERATIONAL</span>
            </div>
          </div>

          {/* 4 Architectural Divisions Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Tier 1: Client & Presentation */}
            <div
              onClick={() => setActiveTier(1)}
              className={`cursor-pointer p-5 rounded-xl border space-y-3 transition-all ${
                activeTier === 1
                  ? "bg-[#17191D] border-[#E1E4E8] shadow-[0_0_20px_rgba(225,228,232,0.25)]"
                  : "bg-[#050505] border-white/10 hover:border-white/20"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-[#E1E4E8] font-bold">01 // TIER</span>
                <Cpu className="w-4 h-4 text-[#FFFFFF]" />
              </div>
              <h3 className="text-sm font-bold text-[#FFFFFF] font-mono">
                Client &amp; Presentation
              </h3>
              <p className="text-xs text-[#AEB4BC] leading-relaxed font-sans">
                Next.js 14 App Router, React 18 Concurrent Mode, Tailwind CSS, and Web Audio API buffer management.
              </p>
              <div className="text-[10px] font-mono text-[#FFFFFF] pt-2 border-t border-white/5">
                Sub-120ms Clock • 60 FPS
              </div>
            </div>

            {/* Tier 2: Application & API */}
            <div
              onClick={() => setActiveTier(2)}
              className={`cursor-pointer p-5 rounded-xl border space-y-3 transition-all ${
                activeTier === 2
                  ? "bg-[#17191D] border-[#E1E4E8] shadow-[0_0_20px_rgba(225,228,232,0.25)]"
                  : "bg-[#050505] border-white/10 hover:border-white/20"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-[#E1E4E8] font-bold">02 // TIER</span>
                <Network className="w-4 h-4 text-[#E1E4E8]" />
              </div>
              <h3 className="text-sm font-bold text-[#FFFFFF] font-mono">
                Application &amp; API
              </h3>
              <p className="text-xs text-[#AEB4BC] leading-relaxed font-sans">
                Node.js &amp; Express REST APIs, JWT verification middleware, Zod schema validation, and anti-spam honeypots.
              </p>
              <div className="text-[10px] font-mono text-[#FFFFFF] pt-2 border-t border-white/5">
                Stateless Auth • SSL Transport
              </div>
            </div>

            {/* Tier 3: Data & Persistence */}
            <div
              onClick={() => setActiveTier(3)}
              className={`cursor-pointer p-5 rounded-xl border space-y-3 transition-all ${
                activeTier === 3
                  ? "bg-[#17191D] border-[#E1E4E8] shadow-[0_0_20px_rgba(225,228,232,0.25)]"
                  : "bg-[#050505] border-white/10 hover:border-white/20"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-[#E1E4E8] font-bold">03 // TIER</span>
                <Database className="w-4 h-4 text-[#E1E4E8]" />
              </div>
              <h3 className="text-sm font-bold text-[#FFFFFF] font-mono">
                Data &amp; Persistence
              </h3>
              <p className="text-xs text-[#AEB4BC] leading-relaxed font-sans">
                MongoDB Atlas with compound indexing on user queries, Firebase Firestore for real-time state sync, and JSON vector stores.
              </p>
              <div className="text-[10px] font-mono text-[#FFFFFF] pt-2 border-t border-white/5">
                -65% Query Latency Optimization
              </div>
            </div>

            {/* Tier 4: Intelligence & Analytics */}
            <div
              onClick={() => setActiveTier(4)}
              className={`cursor-pointer p-5 rounded-xl border space-y-3 transition-all ${
                activeTier === 4
                  ? "bg-[#17191D] border-[#E1E4E8] shadow-[0_0_20px_rgba(225,228,232,0.25)]"
                  : "bg-[#050505] border-white/10 hover:border-white/20"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-[#E1E4E8] font-bold">04 // TIER</span>
                <Activity className="w-4 h-4 text-[#FFFFFF]" />
              </div>
              <h3 className="text-sm font-bold text-[#FFFFFF] font-mono">
                Intelligence &amp; Analytics
              </h3>
              <p className="text-xs text-[#AEB4BC] leading-relaxed font-sans">
                Automated ETL staging, Tableau multi-parameter dashboards, and cosine vector semantic ranking.
              </p>
              <div className="text-[10px] font-mono text-[#FFFFFF] pt-2 border-t border-white/5">
                45K+ Records Processed
              </div>
            </div>
          </div>
        </section>

        {/* Concrete Engineering Case Studies */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <div className="text-xs font-mono text-[#E1E4E8] uppercase tracking-widest">
                ACTUAL ARCHITECTURAL DECISIONS
              </div>
              <h2 className="text-2xl font-bold text-[#FFFFFF] mt-1 font-sans">
                Real Case Studies &amp; Trade-Offs
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: "audio-pipeline", label: "Harmonix Audio Clock" },
                { id: "mern-auth", label: "Wellora MongoDB Indexing" },
                { id: "etl-pipeline", label: "Zomato 45K+ ETL Cleaning" },
                { id: "dsa-engine", label: "159+ LeetCode Rigor" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveWorkflow(tab.id as any)}
                  className={`px-3.5 py-1.5 rounded text-xs font-mono transition-all ${
                    activeWorkflow === tab.id
                      ? "bg-[#E1E4E8] text-[#050505] font-bold shadow-[0_0_15px_rgba(225,228,232,0.4)]"
                      : "bg-[#17191D] border border-white/10 text-[#AEB4BC] hover:text-[#FFFFFF]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Decision Case Study Display */}
          <div className="forge-metal-panel rounded-2xl p-6 sm:p-8 space-y-6">
            {activeWorkflow === "audio-pipeline" && (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#E1E4E8]/10 text-[#FFFFFF] border border-[#E1E4E8]/30">
                    Project: Harmonix
                  </span>
                  <span className="text-xs text-[#AEB4BC] font-mono">Client-Side Performance Optimization</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#FFFFFF] font-sans">
                  Decoupling Audio Buffer Clocks from React Component Render Cycles
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono text-[#E1E4E8] uppercase tracking-wider">
                      The Problem &amp; Trade-off:
                    </h4>
                    <p className="text-xs sm:text-sm text-[#E1E4E8] leading-relaxed font-sans">
                      Binding the audio scrubbing timeline to standard React component state caused micro-stutters during rapid cursor drags. Every state update forced re-renders across the playlist queue, audio spectrum bars, and player controls, dropping framerate from 60 FPS down to 38 FPS.
                    </p>
                  </div>
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono text-[#FFFFFF] uppercase tracking-wider">
                      The Architectural Solution:
                    </h4>
                    <p className="text-xs sm:text-sm text-[#E1E4E8] leading-relaxed font-sans">
                      Separated the high-frequency clock into a Web Audio API audioContext.currentTime ref that runs independently of React&apos;s reconciler. UI updates are throttled via requestAnimationFrame, while track selection and playlist persistence remain in global Context API.
                    </p>
                  </div>
                </div>
                <div className="p-3.5 rounded bg-[#050505] border border-white/5 font-mono text-xs text-[#AEB4BC] flex items-center justify-between">
                  <span>Result: Sustained 60 FPS animation • Sub-120ms buffer seek latency</span>
                  <span className="text-[#FFFFFF] font-bold">VERIFIED</span>
                </div>
              </div>
            )}

            {activeWorkflow === "mern-auth" && (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#E1E4E8]/10 text-[#FFFFFF] border border-[#E1E4E8]/30">
                    Project: Wellora
                  </span>
                  <span className="text-xs text-[#AEB4BC] font-mono">Database Query Optimization</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#FFFFFF] font-sans">
                  Compound Indexing &amp; Atomic Concurrency in MongoDB
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono text-[#E1E4E8] uppercase tracking-wider">
                      The Problem:
                    </h4>
                    <p className="text-xs sm:text-sm text-[#E1E4E8] leading-relaxed font-sans">
                      As workout logs accumulated, querying historical user habit streaks using unindexed collections triggered full-collection scans (COLLSCAN), causing REST response latencies to escalate past 320ms on mobile gym networks.
                    </p>
                  </div>
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono text-[#FFFFFF] uppercase tracking-wider">
                      The Solution:
                    </h4>
                    <p className="text-xs sm:text-sm text-[#E1E4E8] leading-relaxed font-sans">
                      Constructed compound indices on &#123; userId: 1, date: -1 &#125; and leveraged atomic MongoDB $inc and $set operators within single transactional boundaries, eliminating race conditions on consecutive multi-day streaks and cutting query latency by ~65% to under 95ms.
                    </p>
                  </div>
                </div>
                <div className="p-3.5 rounded bg-[#050505] border border-white/5 font-mono text-xs text-[#AEB4BC] flex items-center justify-between">
                  <span>Result: &lt;95ms REST response time • 100% atomic streak integrity</span>
                  <span className="text-[#FFFFFF] font-bold">VERIFIED</span>
                </div>
              </div>
            )}

            {activeWorkflow === "etl-pipeline" && (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#E1E4E8]/10 text-[#FFFFFF] border border-[#E1E4E8]/30">
                    Project: Zomato Analytics
                  </span>
                  <span className="text-xs text-[#AEB4BC] font-mono">Data Pipeline Engineering</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#FFFFFF] font-sans">
                  Cleaning &amp; Normalizing 45K+ Transactional Delivery Logs
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono text-[#E1E4E8] uppercase tracking-wider">
                      The Problem:
                    </h4>
                    <p className="text-xs sm:text-sm text-[#E1E4E8] leading-relaxed font-sans">
                      The raw 45,000+ delivery records contained heterogeneous time formats, missing coordinates, and inconsistent weather labels (&quot;Fog&quot;, &quot;foggy&quot;, &quot;Stormy&quot;), preventing reliable statistical modeling of SLA delays.
                    </p>
                  </div>
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono text-[#FFFFFF] uppercase tracking-wider">
                      The Solution:
                    </h4>
                    <p className="text-xs sm:text-sm text-[#E1E4E8] leading-relaxed font-sans">
                      Engineered multi-stage automated transformation scripts in Python and Excel to standardize categorical weather tiers, impute missing geographic coordinates via hub geocoding, and compute cross-tier variance.
                    </p>
                  </div>
                </div>
                <div className="p-3.5 rounded bg-[#050505] border border-white/5 font-mono text-xs text-[#AEB4BC] flex items-center justify-between">
                  <span>Result: 45,000+ records standardized • Validated non-linear weather delay jump (+35% to +48%)</span>
                  <span className="text-[#FFFFFF] font-bold">VERIFIED</span>
                </div>
              </div>
            )}

            {activeWorkflow === "dsa-engine" && (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#E1E4E8]/10 text-[#FFFFFF] border border-[#E1E4E8]/30">
                    Discipline: LeetCode DSA
                  </span>
                  <span className="text-xs text-[#AEB4BC] font-mono">159+ Verified Problem Solutions</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#FFFFFF] font-sans">
                  Algorithmic Rigor &amp; Computational Complexity Analysis
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono text-[#FFFFFF] uppercase tracking-wider">
                      Domain Breakdown:
                    </h4>
                    <div className="space-y-1.5 text-xs text-[#E1E4E8] font-sans">
                      <div>• <strong>Binary Trees &amp; BSTs:</strong> Traversal recursion, lowest common ancestors, subtree validation.</div>
                      <div>• <strong>Dynamic Programming:</strong> Memoization, tabulation, knapsack variants, longest increasing subsequence.</div>
                      <div>• <strong>Graph Algorithms:</strong> BFS/DFS, Dijkstra&apos;s shortest path, cycle detection, topological sort.</div>
                      <div>• <strong>Two Pointers &amp; Sliding Window:</strong> Substring matching, two-sum variants, array partitions.</div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono text-[#E1E4E8] uppercase tracking-wider">
                      Why It Matters for SDE Roles:
                    </h4>
                    <p className="text-xs sm:text-sm text-[#E1E4E8] leading-relaxed font-sans">
                      Consistent algorithmic practice sharpens code clarity and edge-case anticipation. It guarantees that when architecting high-throughput services or in-memory caches, asymptotic complexity and space efficiency are prioritized by default.
                    </p>
                  </div>
                </div>
                <div className="p-3.5 rounded bg-[#050505] border border-white/5 font-mono text-xs text-[#AEB4BC] flex items-center justify-between">
                  <span>Profile: leetcode.com/u/NeerajSingh1 • 159+ Solved</span>
                  <a
                    href={PERSONAL_INFO.socials.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#FFFFFF] hover:underline flex items-center gap-1"
                  >
                    <span>View LeetCode Profile</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Competencies Matrix */}
        <section className="space-y-4 pt-4">
          <div className="border-b border-white/10 pb-3">
            <h3 className="text-xl font-bold text-[#FFFFFF] font-sans">
              Software Development Engineering Competencies
            </h3>
            <p className="text-xs text-[#AEB4BC] font-mono">
              Core areas of technical execution across the software lifecycle
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                title: "Object-Oriented & Functional Design",
                desc: "Clean component hierarchies, separation of concerns, SOLID principles, and deterministic state reducers.",
                badge: "Architecture",
              },
              {
                title: "RESTful API Engineering",
                desc: "Stateless route design, query parameter sanitization, error propagation, and HTTP response codes.",
                badge: "Backend",
              },
              {
                title: "Frontend State Synchronization",
                desc: "Managing optimistic updates, client caching, route transitions, and responsive viewports.",
                badge: "Frontend",
              },
              {
                title: "Database Indexing & Normalization",
                desc: "Relational foreign keys, document schema validation, compound indices, and aggregation pipelines.",
                badge: "Databases",
              },
              {
                title: "Version Control & Git Workflows",
                desc: "Branching strategies, atomic commits, pull request documentation, and continuous integration checks.",
                badge: "DevOps",
              },
              {
                title: "Testing & Edge Case Verification",
                desc: "Anticipating network failure, null pointer exceptions, boundary limits, and malformed inputs.",
                badge: "Quality",
              },
            ].map((comp, idx) => (
              <div
                key={idx}
                className="p-5 rounded forge-metal-panel hover:border-[#E1E4E8]/40 space-y-2 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="text-sm font-bold text-[#FFFFFF] font-mono">{comp.title}</div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#E1E4E8]/10 text-[#FFFFFF] border border-[#E1E4E8]/30">
                    {comp.badge}
                  </span>
                </div>
                <p className="text-xs text-[#AEB4BC] leading-relaxed font-sans">{comp.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </GlobalShell>
  );
}
