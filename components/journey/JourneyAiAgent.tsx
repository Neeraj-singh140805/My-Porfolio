"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Bot,
  Send,
  X,
  Sparkles,
  Compass,
  ArrowRight,
  Terminal,
  ShieldCheck,
  Cpu,
} from "lucide-react";
import { useJourney } from "./JourneyContext";
import { SCENE_ANCHORS } from "./cameraPaths";
import { SceneId } from "./types";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  citations?: Array<{ title: string; sectionId: string }>;
  targetSceneId?: SceneId;
  timestamp: string;
}

export function JourneyAiAgent() {
  const {
    isAiAgentOpen,
    closeAiAgent,
    activeSceneId,
    jumpToScene,
    playAudioClick,
  } = useJourney();

  const currentAnchor =
    SCENE_ANCHORS.find((a) => a.id === activeSceneId) || SCENE_ANCHORS[0];

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init-welcome",
      role: "assistant",
      content: `Greetings! I am Neeraj.AI, your neural copilot navigating this continuous 3D digital universe. 

You are currently inside Chamber 0${currentAnchor.id} // ${currentAnchor.name}. 

I am grounded in Neeraj Singh's verified engineering records (B.Tech CS & AI at Newton School of Technology, 159+ solved DSA benchmarks, and production-grade software architectures). Ask me anything about the environments, his machine learning research, or software systems.`,
      citations: [
        { title: "Academic Background", sectionId: "origin" },
        { title: "Production Projects", sectionId: "creations" },
      ],
      timestamp: "System Online",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto scroll messages to bottom
  useEffect(() => {
    if (isAiAgentOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      inputRef.current?.focus();
    }
  }, [messages, loading, isAiAgentOpen]);

  if (!isAiAgentOpen) return null;

  // Chamber-aware suggestion prompts
  const suggestedPrompts = [
    `Explain Chamber 0${activeSceneId}: ${currentAnchor.shortName}`,
    "What are Neeraj's strongest engineering projects?",
    "Tell me about his 159+ LeetCode DSA benchmark",
    "How does the 3D spline camera & Three.js world work?",
    "Fly me to Scene 08 // The Secret Core",
  ];

  // Helper to detect if a prompt or response refers to a specific scene
  const detectSceneTarget = (text: string): SceneId | undefined => {
    const lower = text.toLowerCase();
    if (lower.includes("secret core") || lower.includes("singularity") || lower.includes("contact") || lower.includes("hire") || lower.includes("scene 8") || lower.includes("chamber 8") || lower.includes("chamber 08")) return 8;
    if (lower.includes("achievement") || lower.includes("certificate") || lower.includes("award") || lower.includes("hackathon") || lower.includes("hacktoberfest") || lower.includes("vajra") || lower.includes("cognizance") || lower.includes("gallery") || lower.includes("scene 7") || lower.includes("chamber 7") || lower.includes("chamber 07")) return 7;
    if (lower.includes("engineering") || lower.includes("architecture") || lower.includes("chassis") || lower.includes("pistons") || lower.includes("scene 6") || lower.includes("chamber 6") || lower.includes("chamber 06")) return 6;
    if (lower.includes("intelligence") || lower.includes("neural") || lower.includes("brain") || lower.includes("transformer") || lower.includes("rag") || lower.includes("scene 5") || lower.includes("chamber 5") || lower.includes("chamber 05")) return 5;
    if (lower.includes("creation") || lower.includes("project") || lower.includes("zomato") || lower.includes("nasa") || lower.includes("harmonix") || lower.includes("wellora") || lower.includes("scene 4") || lower.includes("chamber 4") || lower.includes("chamber 04")) return 4;
    if (lower.includes("origin") || lower.includes("newton") || lower.includes("staircase") || lower.includes("academic") || lower.includes("dsa") || lower.includes("scene 3") || lower.includes("chamber 3") || lower.includes("chamber 03")) return 3;
    if (lower.includes("passage") || lower.includes("tunnel") || lower.includes("runway") || lower.includes("scene 2") || lower.includes("chamber 2") || lower.includes("chamber 02")) return 2;
    if (lower.includes("invitation") || lower.includes("portal") || lower.includes("monolith") || lower.includes("about") || lower.includes("who is") || lower.includes("home") || lower.includes("scene 1") || lower.includes("chamber 1") || lower.includes("chamber 01")) return 1;
    return undefined;
  };

  const handleSendMessage = async (textToSend: string) => {
    const text = textToSend.trim();
    if (!text || loading) return;

    playAudioClick();
    setInput("");

    const userMsgId = `user-${Date.now()}`;
    const newMessages: Message[] = [
      ...messages,
      {
        id: userMsgId,
        role: "user",
        content: text,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ];

    setMessages(newMessages);
    setLoading(true);

    const detectedTarget = detectSceneTarget(text);

    try {
      // Connect to RAG chat API
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            ...newMessages.map((m) => ({ role: m.role, content: m.content })),
            {
              role: "system",
              content: `Visitor is currently in Chamber 0${currentAnchor.id} // ${currentAnchor.name} (${currentAnchor.tagline}). Keep responses sharp, technical, and helpful.`,
            },
          ],
        }),
      });

      let assistantContent = "";
      let citations: Array<{ title: string; sectionId: string }> = [];

      const rawCitations = res.headers.get("X-Citations");
      if (rawCitations) {
        try {
          citations = JSON.parse(decodeURIComponent(rawCitations));
        } catch {
          // Ignore
        }
      }

      if (res.body) {
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let done = false;

        while (!done) {
          const { value, done: doneReading } = await reader.read();
          done = doneReading;
          if (value) {
            assistantContent += decoder.decode(value, { stream: true });
          }
        }
      } else {
        const data = await res.json();
        assistantContent = data.answer || data.content || "Neural transmission complete.";
      }

      // Check if response suggests a chamber jump
      const responseTarget = detectedTarget || detectSceneTarget(assistantContent);

      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          role: "assistant",
          content: assistantContent.trim(),
          citations,
          targetSceneId: responseTarget,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } catch {
      // Offline fallback
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          role: "assistant",
          content: `Neeraj Singh is a Software Developer & AI Engineer pursuing B.Tech in CS & AI at Newton School of Technology (2024–2028). He has architected production systems including Zomato Congestion Analytics (45K+ delivery logs), NASA Exoplanet Discovery Study (5K+ records), Harmonix Web Audio DSP, and Wellora MERN Platform, with 159+ solved DSA problems.`,
          targetSceneId: detectedTarget,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 pointer-events-auto flex items-center justify-center p-4 sm:p-6 bg-[#050505]/80 backdrop-blur-md animate-fadeIn select-none">
      <div className="relative w-full max-w-2xl h-[85vh] max-h-[720px] flex flex-col rounded-2xl bg-[#050505]/98 border border-[#454A50] shadow-[0_24px_80px_rgba(0,0,0,0.9)] overflow-hidden">
        {/* ========================================================= */}
        {/* 01. COPILOT HEADER                                        */}
        {/* ========================================================= */}
        <header className="flex items-center justify-between px-5 py-3.5 border-b border-[#454A50]/60 bg-[#17191D]/70">
          <div className="flex items-center gap-3">
            <div className="relative p-2 rounded-xl bg-[#17191D] border border-[#AEB4BC]/50 text-[#FFFFFF]">
              <Bot className="w-5 h-5 animate-pulse" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#FFFFFF] shadow-[0_0_8px_rgba(255,255,255,0.6)]" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-mono font-bold text-white tracking-wider">
                  NEERAJ.AI // NEURAL COPILOT
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-[#17191D] border border-[#454A50] text-[9px] font-mono text-[#E1E4E8]">
                  RAG SYNCED
                </span>
              </div>
              <p className="text-[10px] font-mono text-[#AEB4BC]">
                LOCATION: CHAMBER 0{currentAnchor.id} • {currentAnchor.shortName}
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              playAudioClick();
              closeAiAgent();
            }}
            className="p-2 rounded-full hover:bg-white/10 text-[#AEB4BC] hover:text-white transition-colors"
            title="Close Terminal (Esc)"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        {/* ========================================================= */}
        {/* 02. MESSAGES STREAM                                       */}
        {/* ========================================================= */}
        <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 space-y-4 font-sans text-sm">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.role === "user" ? "items-end" : "items-start"
              }`}
            >
              <div className="flex items-center gap-1.5 mb-1 px-1 text-[10px] font-mono text-[#AEB4BC]">
                {msg.role === "assistant" ? (
                  <>
                    <Cpu className="w-3 h-3 text-[#E1E4E8]" />
                    <span className="text-[#FFFFFF]">NEERAJ.AI</span>
                  </>
                ) : (
                  <span>VISITOR TRANSMISSION</span>
                )}
                <span>• {msg.timestamp}</span>
              </div>

              <div
                className={`p-4 rounded-2xl max-w-[88%] leading-relaxed whitespace-pre-line ${
                  msg.role === "user"
                    ? "bg-[#E1E4E8] text-[#050505] font-medium shadow-[0_6px_20px_rgba(225,228,232,0.16)] rounded-tr-sm"
                    : "bg-[#17191D]/85 border border-[#454A50]/70 text-[#E1E4E8] font-light rounded-tl-sm backdrop-blur-md"
                }`}
              >
                {msg.content}

                {/* Citations badges */}
                {msg.citations && msg.citations.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 mt-3 pt-2.5 border-t border-[#454A50]/60 text-[10px] font-mono text-[#E1E4E8]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#FFFFFF]" />
                    <span>GROUNDED IN:</span>
                    {msg.citations.map((c, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded bg-[#050505] border border-[#454A50] text-[#E1E4E8]"
                      >
                        [{c.title}]
                      </span>
                    ))}
                  </div>
                )}

                {/* 1-Click Interactive Chamber Flight Telemetry Action */}
                {msg.targetSceneId && (
                  <div className="mt-3 pt-2.5 border-t border-[#454A50]/60">
                    <button
                      onClick={() => {
                        playAudioClick();
                        jumpToScene(msg.targetSceneId!);
                      }}
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#050505] hover:bg-[#454A50]/40 border border-[#AEB4BC]/60 text-[#FFFFFF] text-xs font-mono tracking-wider transition-all active:scale-95"
                    >
                      <Compass className="w-3.5 h-3.5 animate-spin text-[#E1E4E8]" />
                      <span>
                        INITIATE WARP TO CHAMBER 0{msg.targetSceneId}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#17191D] border border-[#454A50] text-xs font-mono text-[#E1E4E8] w-fit">
              <Sparkles className="w-4 h-4 animate-spin text-[#FFFFFF]" />
              <span>RETRIEVING NEURAL KNOWLEDGE &amp; SYNTHESIZING RESPONSE...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* ========================================================= */}
        {/* 03. SUGGESTED PROMPT CHIPS                                */}
        {/* ========================================================= */}
        <div className="px-4 py-2 border-t border-[#454A50]/40 bg-[#17191D]/40 overflow-x-auto no-scrollbar flex items-center gap-2">
          {suggestedPrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(prompt)}
              className="px-3 py-1 rounded-full bg-[#17191D] hover:bg-[#454A50]/45 border border-[#454A50]/70 hover:border-[#E1E4E8]/70 text-[#AEB4BC] hover:text-white text-[11px] font-mono whitespace-nowrap transition-all"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* ========================================================= */}
        {/* 04. INPUT COMPOSER                                        */}
        {/* ========================================================= */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(input);
          }}
          className="flex items-center gap-2 p-3 sm:p-4 border-t border-[#454A50]/60 bg-[#17191D]"
        >
          <div className="relative flex-1">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Ask Neeraj.AI about Chamber 0${currentAnchor.id}, projects, or systems...`}
              className="w-full pl-4 pr-10 py-2.5 rounded-xl bg-[#050505] border border-[#454A50]/70 focus:border-[#E1E4E8] focus:outline-none text-white font-mono text-xs placeholder:text-[#AEB4BC]/70 transition-all"
            />
            <Terminal className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#AEB4BC] pointer-events-none" />
          </div>

          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="p-2.5 rounded-xl bg-gradient-to-r from-[#E1E4E8] to-[#FFFFFF] disabled:opacity-40 disabled:cursor-not-allowed text-[#050505] hover:brightness-105 active:scale-95 transition-all shadow-[0_4px_14px_rgba(225,228,232,0.2)]"
            title="Send Message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
