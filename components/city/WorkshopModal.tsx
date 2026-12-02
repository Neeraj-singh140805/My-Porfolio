"use client";

import React, { useState } from "react";
import {
  X,
  Wrench,
  Code2,
  Server,
  Database,
  Cloud,
  Terminal,
  Cpu,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Compass,
} from "lucide-react";
import { soundFx } from "@/lib/sounds";
import { SKILLS_DATA, PROJECTS_DATA, Project } from "@/data/portfolioData";

interface WorkstationData {
  id: string;
  title: string;
  category: string;
  tagline: string;
  technologies: string[];
  practicalUsage: string;
  relatedProjectIds: string[];
  codeSnippet: {
    language: string;
    title: string;
    code: string;
  };
}

const WORKSTATIONS: WorkstationData[] = [
  {
    id: "programming",
    title: "Station 01 // Core Programming & Algorithms",
    category: "Programming",
    tagline: "Asymptotic computational optimization and algorithmic problem solving",
    technologies: ["Python", "C++", "DSA", "Data Structures", "Dynamic Programming"],
    practicalUsage:
      "Solved 159+ algorithmic challenges on LeetCode covering dynamic programming, binary search, tree traversals, and graphs. Cultivated computational optimization intuition applied across backend logic and data parsing.",
    relatedProjectIds: ["zomato-analytics", "exoplanet-discovery"],
    codeSnippet: {
      language: "python",
      title: "Asymptotic Optimization / Sliding Window Maximum",
      code: `def max_sliding_window(nums: list[int], k: int) -> list[int]:
    from collections import deque
    dq = deque()  # stores indices of candidate maximums
    result = []
    
    for i, n in enumerate(nums):
        while dq and nums[dq[-1]] < n:
            dq.pop()
        dq.append(i)
        
        # Remove elements outside window boundary
        if dq[0] == i - k:
            dq.popleft()
            
        if i >= k - 1:
            result.append(nums[dq[0]])
    return result`,
    },
  },
  {
    id: "frontend",
    title: "Station 02 // Frontend Architecture & 3D WebGL",
    category: "Frontend",
    tagline: "Server components, reactive client state, and hardware-accelerated 3D graphics",
    technologies: ["React", "Next.js 14 App Router", "Three.js", "React Three Fiber", "Tailwind CSS", "GSAP"],
    practicalUsage:
      "Engineered production web systems with sub-100ms LCP, responsive glassmorphism, WebGL canvas shaders, Lenis scroll synchronization, and accessible keyboard navigation.",
    relatedProjectIds: ["harmonix-music", "wellora-fitness"],
    codeSnippet: {
      language: "typescript",
      title: "React Web Audio API Controller Hook",
      code: `export function useWebAudioController(audioUrl: string) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlayback = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(console.error);
    }
    setIsPlaying(!isPlaying);
  };

  return { isPlaying, togglePlayback, audioRef };
}`,
    },
  },
  {
    id: "backend",
    title: "Station 03 // Backend Systems & REST APIs",
    category: "Backend",
    tagline: "High-throughput asynchronous servers, middleware pipelines, and JWT security",
    technologies: ["Node.js", "Express.js", "REST APIs", "JWT Authentication", "MongoDB", "Mongoose"],
    practicalUsage:
      "Constructed REST APIs for Wellora with sub-95ms response latencies, atomic MongoDB streak counters, bcrypt password hashing, and token authorization middleware.",
    relatedProjectIds: ["wellora-fitness"],
    codeSnippet: {
      language: "javascript",
      title: "Express JWT Authorization Middleware",
      code: `const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Access denied." });

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified;
    next();
  } catch (err) {
    res.status(403).json({ error: "Invalid session token." });
  }
};`,
    },
  },
  {
    id: "machine-learning",
    title: "Station 04 // Machine Learning & PyTorch",
    category: "Machine Learning",
    tagline: "Supervised classification, regression modeling, and loss convergence dynamics",
    technologies: ["Python", "PyTorch", "Scikit-Learn", "NumPy", "Pandas", "Statistical Modeling"],
    practicalUsage:
      "Developed regression pipelines to evaluate non-linear delivery delays in 45K+ Zomato records; studying PyTorch tensor operations, LoRA fine-tuning, and agent architectures at Newton School.",
    relatedProjectIds: ["zomato-analytics", "ai-sentiment-lab"],
    codeSnippet: {
      language: "python",
      title: "Feature Engineering & Correlation Modeling",
      code: `import pandas as pd
import numpy as np

def compute_traffic_latency(df: pd.DataFrame) -> pd.DataFrame:
    # Model non-linear weather delay impact
    weather_multiplier = {
        "Sunny": 1.0,
        "Cloudy": 1.15,
        "Fog": 1.38,
        "Stormy": 1.48
    }
    df["predicted_latency"] = df["distance_km"] * 2.8 * df["weather"].map(weather_multiplier)
    return df`,
    },
  },
  {
    id: "data-eng",
    title: "Station 05 // Data Engineering & Analytics",
    category: "Data Engineering",
    tagline: "Large-scale transactional ETL, statistical anomaly detection, and BI dashboards",
    technologies: ["Tableau", "Looker Studio", "Excel Advanced", "Data Cleaning", "KPI Modeling"],
    practicalUsage:
      "Dissected 45,000+ food delivery trips in Tableau to isolate peak congestion escalations; cleaned 5,000+ NASA Exoplanet Archive records across 7 observational regimes.",
    relatedProjectIds: ["zomato-analytics", "exoplanet-discovery"],
    codeSnippet: {
      language: "sql",
      title: "Transactional Aggregation Query",
      code: `SELECT 
    delivery_weather,
    road_density_index,
    AVG(delivery_duration_min) AS avg_delivery_time,
    COUNT(order_id) AS total_orders
FROM deliveries_45k
GROUP BY delivery_weather, road_density_index
ORDER BY avg_delivery_time DESC;`,
    },
  },
  {
    id: "cloud",
    title: "Station 06 // Cloud, Deployment & CI/CD",
    category: "Cloud",
    tagline: "Serverless edge networks, realtime databases, and automated deploy pipelines",
    technologies: ["Vercel Edge", "Firebase Firestore", "Git / GitHub", "Zod", "Resend API"],
    practicalUsage:
      "Configured global edge caching on Vercel with serverless API route handlers, realtime Firestore cache synchronization for user state, and zero-downtime deploy cycles.",
    relatedProjectIds: ["harmonix-music", "wellora-fitness"],
    codeSnippet: {
      language: "typescript",
      title: "Zod Schema Contact Payload Validation",
      code: `import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Name required"),
  email: z.string().email("Valid email required"),
  message: z.string().min(10, "Message too short"),
  honeypot: z.string().max(0, "Bot detected"),
});`,
    },
  },
];

interface WorkshopModalProps {
  isOpen: boolean;
  initialStation?: string;
  onClose: () => void;
  onSelectProject: (p: Project) => void;
}

export function WorkshopModal({
  isOpen,
  initialStation = "programming",
  onClose,
  onSelectProject,
}: WorkshopModalProps) {
  const [selectedStationId, setSelectedStationId] = useState(initialStation || "programming");

  if (!isOpen) return null;

  const currentStation =
    WORKSTATIONS.find((w) => w.id === selectedStationId) || WORKSTATIONS[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#020409]/90 backdrop-blur-xl animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] rounded-3xl border border-cyan-500/30 bg-[#040e16] shadow-[0_0_50px_rgba(6,182,212,0.3)] overflow-hidden flex flex-col divide-y divide-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 bg-[#040e16]/95 backdrop-blur-md border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
              DISTRICT 03 // ENGINEERING WORKSHOP
            </span>
            <div className="hidden sm:block text-xs font-mono text-white/40">
              TECHNICAL WORKSTATIONS & CODE IMPLEMENTATIONS
            </div>
          </div>

          <button
            onClick={() => {
              soundFx.playClick();
              onClose();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 hover:border-cyan-400 text-xs font-mono text-white/70 hover:text-white transition-all bg-white/[0.03]"
          >
            <Compass className="w-3.5 h-3.5 text-cyan-400" />
            <span>Back to City</span>
            <X className="w-3.5 h-3.5 ml-1" />
          </button>
        </div>

        {/* Station Selector Bar */}
        <div className="flex items-center gap-2 px-6 py-3 bg-[#03090e] border-b border-white/10 overflow-x-auto">
          {WORKSTATIONS.map((w) => {
            const isActive = selectedStationId === w.id;
            return (
              <button
                key={w.id}
                onClick={() => {
                  soundFx.playClick();
                  setSelectedStationId(w.id);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono whitespace-nowrap transition-all ${
                  isActive
                    ? "bg-cyan-500 text-black font-bold shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                }`}
              >
                {w.category}
              </button>
            );
          })}
        </div>

        {/* Station Workspace Body */}
        <div className="p-6 sm:p-8 space-y-8 overflow-y-auto font-sans">
          {/* Station Title & Tagline */}
          <div className="space-y-2">
            <div className="text-xs font-mono text-cyan-400 tracking-wider">
              WORKSTATION DETAILS // {currentStation.category.toUpperCase()}
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
              {currentStation.title}
            </h3>
            <p className="text-sm sm:text-base text-white/70 leading-relaxed font-sans">
              {currentStation.tagline}
            </p>
          </div>

          {/* Technologies Chips */}
          <div className="space-y-2">
            <div className="text-[10px] font-mono text-white/40 uppercase tracking-wider">
              Core Technologies & Frameworks:
            </div>
            <div className="flex flex-wrap gap-2">
              {currentStation.technologies.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded-xl text-xs font-mono bg-cyan-950/40 border border-cyan-500/30 text-cyan-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Practical Real-World Usage */}
          <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] space-y-3">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              Verified Practical Usage & Impact:
            </h4>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
              {currentStation.practicalUsage}
            </p>
          </div>

          {/* Real Code Implementation Example */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-white/60">
                Verified Code Implementation // {currentStation.codeSnippet.title}
              </span>
              <span className="text-cyan-400 font-bold uppercase">
                {currentStation.codeSnippet.language}
              </span>
            </div>
            <div className="p-5 rounded-2xl border border-white/10 bg-[#020509] overflow-x-auto font-mono text-xs text-white/90 leading-relaxed">
              <pre>{currentStation.codeSnippet.code}</pre>
            </div>
          </div>

          {/* Related Real Projects */}
          <div className="space-y-3">
            <div className="text-[10px] font-mono text-white/40 uppercase tracking-wider">
              Connected Shipped Builds:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentStation.relatedProjectIds.map((pid) => {
                const proj = PROJECTS_DATA.find((p) => p.id === pid);
                if (!proj) return null;
                return (
                  <button
                    key={pid}
                    onClick={() => {
                      onClose();
                      onSelectProject(proj);
                    }}
                    className="p-4 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] hover:border-cyan-400 text-left transition-all group flex items-center justify-between"
                  >
                    <div>
                      <div className="text-xs font-bold text-white group-hover:text-cyan-300">
                        {proj.title}
                      </div>
                      <div className="text-[10px] font-mono text-white/50">{proj.category} • {proj.badge}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-white/30 group-hover:text-cyan-400 transition-colors" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
