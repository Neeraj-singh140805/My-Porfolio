"use client";

import React, { useState, useEffect, useRef } from "react";
import { Terminal as TerminalIcon, X, Maximize2, Minimize2 } from "lucide-react";
import { PERSONAL_INFO, PROJECTS_DATA, SKILLS_DATA, CERTIFICATES_DATA } from "@/data/portfolioData";
import { soundFx } from "@/lib/sounds";

interface TerminalEasterEggProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandHistoryItem {
  id: string;
  command: string;
  output: React.ReactNode;
}

export function TerminalEasterEgg({ isOpen, onClose }: TerminalEasterEggProps) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<CommandHistoryItem[]>([
    {
      id: "init-0",
      command: "welcome",
      output: (
        <div className="text-white/80 text-xs font-mono space-y-1">
          <p className="text-[#E1E4E8] font-bold">NeerajOS v2.4.0 (x86_64-neural-darwin)</p>
          <p className="text-white/60">Type <span className="text-amber-400 font-bold">help</span> to view available system commands or <span className="text-amber-400 font-bold">hire-me</span>.</p>
        </div>
      ),
    },
  ]);
  const [isExpanded, setIsExpanded] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Trigger terminal with ` or / key when not focused in input/textarea
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement;
      const isInput =
        activeEl?.tagName === "INPUT" ||
        activeEl?.tagName === "TEXTAREA" ||
        activeEl?.getAttribute("contenteditable") === "true";

      if ((e.key === "`" || e.key === "/") && !isInput && !isOpen) {
        e.preventDefault();
        soundFx.playClick();
        onClose ? null : null;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [isOpen, history]);

  const handleCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim().toLowerCase();
    soundFx.playClick();

    let outputNode: React.ReactNode = null;

    switch (trimmed) {
      case "help":
        outputNode = (
          <div className="space-y-1 text-xs text-white/70">
            <p className="text-[#FFFFFF] font-bold">Available Commands:</p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 pt-1">
              <div><span className="text-amber-400">help</span>: Show command directory</div>
              <div><span className="text-amber-400">city</span>: The AI City overview</div>
              <div><span className="text-amber-400">projects</span>: District 01 project towers</div>
              <div><span className="text-amber-400">ai-lab</span>: District 02 AI research</div>
              <div><span className="text-amber-400">skills</span>: District 03 workshops</div>
              <div><span className="text-amber-400">journey</span>: District 04 origin tower</div>
              <div><span className="text-amber-400">about</span>: Background & education</div>
              <div><span className="text-amber-400">stats</span>: Metrics & DSA problem count</div>
              <div><span className="text-amber-400">certificates</span>: Verified awards</div>
              <div><span className="text-amber-400">resume</span>: Download PDF resume</div>
              <div><span className="text-amber-400">contact</span>: District 05 connection hub</div>
              <div><span className="text-amber-400">hire-me</span>: Executive summary</div>
              <div><span className="text-amber-400">matrix</span>: Enter neural matrix stream</div>
              <div><span className="text-amber-400">clear</span>: Clear terminal buffer</div>
              <div><span className="text-amber-400">exit</span>: Close terminal window</div>
            </div>
          </div>
        );
        break;

      case "about":
        outputNode = (
          <div className="space-y-1 text-xs text-white/80">
            <p><span className="text-[#E1E4E8] font-bold">Name:</span> {PERSONAL_INFO.name}</p>
            <p><span className="text-[#E1E4E8] font-bold">Title:</span> {PERSONAL_INFO.headline}</p>
            <p><span className="text-[#E1E4E8] font-bold">Education:</span> {PERSONAL_INFO.degree} @ {PERSONAL_INFO.university} ({PERSONAL_INFO.graduationYears})</p>
            <p className="text-white/60 pt-1">{PERSONAL_INFO.bio}</p>
          </div>
        );
        break;

      case "skills":
        outputNode = (
          <div className="space-y-1 text-xs text-white/80">
            <p className="text-[#E1E4E8] font-bold">Neural Skill Constellation:</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
              {SKILLS_DATA.map((s) => (
                <div key={s.id} className="p-1.5 rounded bg-white/5 border border-white/5 text-[11px]">
                  <span className="text-white font-medium">{s.name}</span>{" "}
                  <span className="text-[#E1E4E8] font-mono">[{s.category}]</span>
                </div>
              ))}
            </div>
          </div>
        );
        break;

      case "projects":
        outputNode = (
          <div className="space-y-2 text-xs text-white/80">
            <p className="text-[#E1E4E8] font-bold">Key Engineered Projects:</p>
            {PROJECTS_DATA.slice(0, 4).map((p) => (
              <div key={p.id} className="border-l-2 border-cyan-500/50 pl-2">
                <div className="font-bold text-white">{p.title}</div>
                <div className="text-white/60 text-[11px]">{p.tagline}</div>
                <div className="text-[#E1E4E8] text-[10px] font-mono mt-0.5">Stack: {p.tech.join(" • ")}</div>
              </div>
            ))}
          </div>
        );
        break;

      case "stats":
        outputNode = (
          <div className="grid grid-cols-2 gap-2 text-xs">
            {PERSONAL_INFO.stats.map((st) => (
              <div key={st.label} className="p-2 rounded bg-white/5 border border-white/10">
                <div className="text-[#FFFFFF] font-mono text-base font-bold">{st.value}{st.suffix}</div>
                <div className="text-white/50 text-[11px]">{st.label}</div>
              </div>
            ))}
          </div>
        );
        break;

      case "certificates":
        outputNode = (
          <div className="space-y-1.5 text-xs text-white/80">
            {CERTIFICATES_DATA.map((c) => (
              <div key={c.id} className="flex justify-between items-center text-[11px]">
                <span>{c.title} — <span className="text-white/50">{c.issuer}</span></span>
                <a href={c.verificationUrl} target="_blank" rel="noopener noreferrer" className="text-[#E1E4E8] hover:underline">
                  [verify]
                </a>
              </div>
            ))}
          </div>
        );
        break;

      case "resume":
        window.open("/resume.pdf", "_blank");
        outputNode = <p className="text-emerald-400 text-xs">Opening resume.pdf in new tab...</p>;
        break;

      case "contact":
        outputNode = (
          <div className="space-y-1 text-xs text-white/80">
            <p>Email: <a href="mailto:neeraj140805@gmail.com" className="text-[#E1E4E8] hover:underline">neeraj140805@gmail.com</a></p>
            <p>GitHub: <a href="https://github.com/Neeraj-singh140805" target="_blank" rel="noopener noreferrer" className="text-[#E1E4E8] hover:underline">github.com/Neeraj-singh140805</a></p>
            <p>LinkedIn: <a href="https://www.linkedin.com/in/neeraj-singh-496205315/" target="_blank" rel="noopener noreferrer" className="text-[#E1E4E8] hover:underline">linkedin.com/in/neeraj-singh-496205315/</a></p>
            <p>LeetCode: <a href="https://leetcode.com/u/NeerajSingh1/" target="_blank" rel="noopener noreferrer" className="text-[#E1E4E8] hover:underline">leetcode.com/u/NeerajSingh1/</a></p>
          </div>
        );
        break;

      case "hire":
      case "hire-me":
        if (typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent("neural-fire"));
          import("canvas-confetti").then((m) => {
            m.default({ particleCount: 75, spread: 60, origin: { y: 0.6 } });
          }).catch(() => {});
        }
        outputNode = (
          <div className="space-y-2 text-xs text-white/90 p-3 rounded-xl bg-amber-950/30 border border-amber-500/40">
            <p className="text-amber-300 font-bold flex items-center gap-2">
              <span>⚡ Candidate Profile Confirmed</span>
            </p>
            <p>1. Disciplined Problem Solver: 159+ DSA challenges solved on LeetCode.</p>
            <p>2. Shipped Real Systems: Audio streaming with cloud sync (Harmonix), health tracking (Wellora), 45K+ delivery data models (Zomato), 5,000+ planetary records (NASA).</p>
            <p>3. Passionate & Driven: 483+ logged hours, IIT Roorkee Cognizance 2026 certification, Newton School of Technology B.Tech CS & AI.</p>
            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={() => {
                  onClose();
                  const target = document.getElementById("chapter-08");
                  if (target) target.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-3 py-1.5 rounded-lg bg-amber-400 text-black font-bold font-mono text-xs hover:bg-amber-300 transition-colors"
              >
                Jump to Contact Transmission Channel &rarr;
              </button>
            </div>
          </div>
        );
        break;

      case "city":
        onClose();
        if (typeof window !== "undefined") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        outputNode = <p className="text-[#E1E4E8] text-xs">Navigating to The AI City Overview...</p>;
        break;

      case "ai-lab":
        onClose();
        if (typeof window !== "undefined") {
          document.getElementById("chapter-05")?.scrollIntoView({ behavior: "smooth" });
        }
        outputNode = <p className="text-purple-400 text-xs">Flying camera to District 02: AI Research Center...</p>;
        break;

      case "journey":
        onClose();
        if (typeof window !== "undefined") {
          document.getElementById("chapter-06")?.scrollIntoView({ behavior: "smooth" });
        }
        outputNode = <p className="text-[#E1E4E8] text-xs">Flying camera to District 04: Origin Tower...</p>;
        break;

      case "clear":
        setHistory([]);
        return;

      case "exit":
        onClose();
        return;

      case "matrix":
        outputNode = (
          <div className="text-emerald-400 font-mono text-xs leading-none animate-pulse">
            01001110 01100101 01100101 01110010 01100001 01101010<br />
            01010011 01101001 01101110 01100111 01101000<br />
            [NEURAL WEIGHTS CONVERGED] - Accuracy Loss = 0.0014
          </div>
        );
        break;

      default:
        outputNode = (
          <p className="text-rose-400 text-xs">
            command not found: {trimmed}. Type <span className="text-amber-400">help</span> for assistance.
          </p>
        );
    }

    setHistory((prev) => [
      ...prev,
      {
        id: `cmd-${Date.now()}`,
        command: cmdStr,
        output: outputNode,
      },
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    handleCommand(input);
    setInput("");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-150">
      <div
        className={`relative w-full rounded-2xl border border-white/10 bg-[#06080F] shadow-2xl flex flex-col transition-all duration-300 font-mono ${
          isExpanded ? "max-w-5xl h-[85vh]" : "max-w-2xl h-[520px]"
        }`}
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/[0.02]">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <button onClick={onClose} className="w-3 h-3 rounded-full bg-rose-500/80 hover:bg-rose-500 transition-colors" />
              <button onClick={() => setHistory([])} className="w-3 h-3 rounded-full bg-amber-500/80 hover:bg-amber-500 transition-colors" />
              <button onClick={() => setIsExpanded(!isExpanded)} className="w-3 h-3 rounded-full bg-emerald-500/80 hover:bg-emerald-500 transition-colors" />
            </div>
            <div className="flex items-center gap-1.5 ml-3 text-xs text-white/50">
              <TerminalIcon className="w-3.5 h-3.5 text-[#E1E4E8]" />
              <span>neeraj@neural-lab: ~</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1 rounded text-white/40 hover:text-white"
            >
              {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
            <button onClick={onClose} className="p-1 rounded text-white/40 hover:text-white">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Terminal History Output */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 font-mono text-xs">
          {history.map((item) => (
            <div key={item.id} className="space-y-1">
              <div className="flex items-center gap-2 text-[#E1E4E8]">
                <span className="text-white/40">neeraj@lab:~$</span>
                <span className="text-white">{item.command}</span>
              </div>
              <div className="pl-4">{item.output}</div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Command Input Form */}
        <form onSubmit={handleSubmit} className="flex items-center gap-2 px-4 py-3 border-t border-white/10 bg-white/[0.01]">
          <span className="text-[#E1E4E8] text-xs font-mono">neeraj@lab:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="type 'help', 'skills', or 'hire-me'..."
            className="flex-1 bg-transparent text-xs font-mono text-white placeholder-white/30 focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
}
