"use client";

import React, { useState, useRef, useEffect } from "react";
import { Sparkles, Send, Bot, User, Info, ArrowUpRight, HelpCircle, X, ShieldAlert, Cpu } from "lucide-react";
import { soundFx } from "@/lib/sounds";

interface Citation {
  title: string;
  sectionId: string;
}

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  citations?: Citation[];
  timestamp: string;
}

const SUGGESTED_PROMPTS = [
  "Show me your strongest project",
  "Take me to the AI Research Center",
  "Where can I explore your RAG implementation?",
  "Show me your engineering journey",
  "What is your core tech stack?",
];

interface AskMyAIProps {
  isModal?: boolean;
  onCloseModal?: () => void;
}

export function AskMyAI({ isModal = false, onCloseModal }: AskMyAIProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome-ai",
      role: "assistant",
      content:
        "Hello! I am Neeraj.AI, an interactive retrieval-augmented intelligence grounded exclusively in Neeraj Singh's verified engineering records (B.Tech CS & AI at Newton School of Technology). Ask me about his machine learning projects, 159+ solved DSA problems, full-stack systems, or why he is a strong fit for your team.",
      citations: [
        { title: "About Neeraj", sectionId: "about" },
        { title: "Projects Overview", sectionId: "projects" },
      ],
      timestamp: "Just now",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showArchPopover, setShowArchPopover] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleCitationClick = (sectionId: string) => {
    soundFx.playClick();
    if (isModal && onCloseModal) {
      onCloseModal();
    }
    const map: { [key: string]: string } = {
      hero: "chapter-01",
      about: "chapter-02",
      skills: "chapter-03",
      projects: "chapter-04",
      "ai-lab": "chapter-05",
      journey: "chapter-06",
      certificates: "chapter-07",
      contact: "chapter-08",
    };
    const targetId = map[sectionId] || sectionId;
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSendMessage = async (textToSend: string) => {
    const text = textToSend.trim();
    if (!text || loading) return;

    soundFx.playClick();
    setInput("");

    // Context-aware chapter auto-scroll if requested
    const lower = text.toLowerCase();
    if (lower.includes("zomato") || lower.includes("project") || lower.includes("build") || lower.includes("case study")) {
      setTimeout(() => {
        const el = document.getElementById("chapter-04");
        if (el && !isModal) el.scrollIntoView({ behavior: "smooth" });
      }, 800);
    } else if (lower.includes("contact") || lower.includes("hire") || lower.includes("email") || lower.includes("reach")) {
      setTimeout(() => {
        const el = document.getElementById("chapter-08");
        if (el && !isModal) el.scrollIntoView({ behavior: "smooth" });
      }, 800);
    } else if (lower.includes("skill") || lower.includes("python") || lower.includes("tech") || lower.includes("workshop")) {
      setTimeout(() => {
        const el = document.getElementById("chapter-03");
        if (el && !isModal) el.scrollIntoView({ behavior: "smooth" });
      }, 800);
    } else if (lower.includes("research") || lower.includes("rag") || lower.includes("lab") || lower.includes("model")) {
      setTimeout(() => {
        const el = document.getElementById("chapter-05");
        if (el && !isModal) el.scrollIntoView({ behavior: "smooth" });
      }, 800);
    } else if (lower.includes("journey") || lower.includes("path") || lower.includes("origin") || lower.includes("history")) {
      setTimeout(() => {
        const el = document.getElementById("chapter-06");
        if (el && !isModal) el.scrollIntoView({ behavior: "smooth" });
      }, 800);
    }

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    const botMsgId = `bot-${Date.now()}`;
    const initialBotMsg: Message = {
      id: botMsgId,
      role: "assistant",
      content: "",
      citations: [],
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, initialBotMsg]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error("Chat request failed");
      }

      // Check for citations in response header
      let responseCitations: Citation[] = [];
      const citationsHeader = response.headers.get("X-Citations");
      if (citationsHeader) {
        try {
          responseCitations = JSON.parse(decodeURIComponent(citationsHeader));
        } catch {}
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (reader) {
        let accumulatedText = "";
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          accumulatedText += chunk;

          setMessages((prev) =>
            prev.map((m) =>
              m.id === botMsgId
                ? {
                    ...m,
                    content: accumulatedText,
                    citations: responseCitations.length > 0 ? responseCitations : m.citations,
                  }
                : m
            )
          );
        }
      }
    } catch (err) {
      console.error(err);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === botMsgId
            ? {
                ...m,
                content:
                  "I experienced an issue processing that query. Please make sure your network is active, or explore Neeraj's Projects and About sections directly!",
              }
            : m
        )
      );
    } finally {
      setLoading(false);
    }
  };

  const contentUI = (
    <div className="relative w-full rounded-2xl border border-white/10 bg-[#090B14]/90 backdrop-blur-2xl shadow-2xl flex flex-col overflow-hidden">
      {/* Top Bar with Architecture Popover Trigger */}
      <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-white/10 bg-white/[0.02]">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-gradient-to-br from-[#E1E4E8]/15 to-[#454A50]/20 border border-[#454A50]">
            <Sparkles className="w-4 h-4 text-[#E1E4E8]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-white tracking-wide">Neeraj.AI</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#17191D] text-[#FFFFFF] border border-[#454A50]/70">
                RAG Grounded
              </span>
            </div>
            <p className="text-[10px] text-white/40 font-mono">
              Vector Context Search + Guardrailed LLM Synthesis
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Architecture Popover Button */}
          <button
            onClick={() => {
              soundFx.playClick();
              setShowArchPopover(!showArchPopover);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono text-white/60 hover:text-[#FFFFFF] border border-white/10 hover:border-[#454A50] bg-white/[0.02] transition-colors"
          >
            <Cpu className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">How this works</span>
          </button>

          {isModal && onCloseModal && (
            <button
              onClick={onCloseModal}
              className="p-1.5 text-white/40 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* "How This Works" Architecture Overlay */}
      {showArchPopover && (
        <div className="p-4 bg-[#17191D]/90 border-b border-[#454A50] text-xs font-mono text-white/80 space-y-2 animate-in fade-in">
          <div className="flex items-center justify-between">
            <span className="font-bold text-[#FFFFFF] flex items-center gap-1.5">
              <Info className="w-4 h-4" /> Architecture Blueprint
            </span>
            <button onClick={() => setShowArchPopover(false)} className="text-white/40 hover:text-white">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-[11px] text-white/70 leading-relaxed font-sans">
            1. <strong>Knowledge Base</strong>: Verified JSON documents containing Neeraj&apos;s real university records, projects, LeetCode stats, and certificates.
            <br />
            2. <strong>Vector & Keyword Retrieval</strong>: Query tokens match document weights and extract top-3 verified context chunks.
            <br />
            3. <strong>Strict Guardrail</strong>: The model is instructed to answer strictly based on provided facts. If information is absent, it refuses to hallucinate and suggests contacting Neeraj directly.
          </p>
        </div>
      )}

      {/* Messages Stream */}
      <div className="flex-1 min-h-[320px] max-h-[460px] overflow-y-auto p-4 sm:p-6 space-y-4 font-sans text-xs sm:text-sm">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.role === "assistant" && (
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#E1E4E8] to-[#454A50] p-[1.5px] flex-shrink-0 mt-0.5">
                <div className="w-full h-full rounded-full bg-[#090B14] flex items-center justify-center">
                  <Bot className="w-4 h-4 text-[#E1E4E8]" />
                </div>
              </div>
            )}

            <div
              className={`max-w-[85%] sm:max-w-[78%] rounded-2xl p-3.5 sm:p-4 leading-relaxed ${
                msg.role === "user"
                  ? "bg-gradient-to-r from-[#E1E4E8] to-[#FFFFFF] text-[#050505] text-white shadow-[0_0_15px_rgba(225,228,232,0.25)] rounded-br-none"
                  : "bg-white/[0.04] border border-white/10 text-white/90 shadow-lg rounded-tl-none"
              }`}
            >
              <div className="whitespace-pre-wrap">{msg.content}</div>

              {/* Citations links */}
              {msg.citations && msg.citations.length > 0 && (
                <div className="mt-3 pt-2.5 border-t border-white/10 flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-mono text-white/40 uppercase tracking-wider">
                    Source Citations:
                  </span>
                  {msg.citations.map((c, i) => (
                    <button
                      key={i}
                      onClick={() => handleCitationClick(c.sectionId)}
                      className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded bg-[#17191D] hover:bg-[#E1E4E8]/20 text-[#FFFFFF] border border-[#454A50] transition-all hover:scale-105"
                    >
                      <span>{c.title}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-1 text-[10px] text-white/30 text-right font-mono">
                {msg.timestamp}
              </div>
            </div>

            {msg.role === "user" && (
              <div className="w-7 h-7 rounded-full bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <User className="w-4 h-4 text-white/80" />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex gap-3 items-center text-xs text-white/50 font-mono">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#E1E4E8] to-[#454A50] p-[1.5px] flex-shrink-0 animate-pulse">
              <div className="w-full h-full rounded-full bg-[#090B14] flex items-center justify-center">
                <Bot className="w-4 h-4 text-[#E1E4E8]" />
              </div>
            </div>
            <div className="flex items-center gap-1.5 bg-white/[0.04] border border-white/10 px-3 py-2 rounded-xl">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E1E4E8] animate-bounce" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#AEB4BC] animate-bounce [animation-delay:0.2s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-bounce [animation-delay:0.4s]" />
              <span className="ml-1 text-[11px] text-[#FFFFFF]">Scanning knowledge vectors...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Prompt Chips */}
      <div className="px-4 py-2 bg-white/[0.01] border-t border-white/5 flex items-center gap-2 overflow-x-auto no-scrollbar">
        <span className="text-[10px] font-mono text-white/40 whitespace-nowrap">Suggested:</span>
        {SUGGESTED_PROMPTS.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(prompt)}
            className="text-[11px] font-medium text-white/70 hover:text-white px-2.5 py-1 rounded-full bg-white/[0.04] hover:bg-[#E1E4E8]/20 border border-white/10 hover:border-[#E1E4E8]/50 whitespace-nowrap transition-all"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* User Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(input);
        }}
        className="p-3 sm:p-4 border-t border-white/10 bg-white/[0.02] flex items-center gap-2"
      >
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about Neeraj's AI skills, Zomato 45K study, or why to hire..."
          disabled={loading}
          className="flex-1 bg-white/[0.04] border border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#E1E4E8]/70 focus:bg-white/[0.06] transition-all disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="p-2.5 rounded-xl bg-gradient-to-r from-[#E1E4E8] to-[#FFFFFF] hover:brightness-105 text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-[0_0_12px_rgba(225,228,232,0.3)] hover:scale-105 active:scale-95"
          aria-label="Send message"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );

  if (isModal) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
        <div className="w-full max-w-2xl">{contentUI}</div>
      </div>
    );
  }

  return (
    <section id="ask-ai" className="py-20 px-4 sm:px-6 relative z-10">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Section Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border border-[#454A50] bg-[#17191D] text-[#FFFFFF]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Signature Feature</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Ask My AI (<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#E1E4E8] to-[#AEB4BC]">Neeraj.AI</span>)
          </h2>
          <p className="text-sm text-white/60 max-w-xl mx-auto">
            Experience retrieval-augmented generation grounded in my verified engineering background. Responses stream in real-time with clickable source citations.
          </p>
        </div>

        {contentUI}
      </div>
    </section>
  );
}
