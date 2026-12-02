"use client";

import React, { useState, useEffect, useRef } from "react";
import { Search, Sparkles, FolderGit2, FileText, ExternalLink, Terminal, Moon, Sun, Monitor, X, Zap } from "lucide-react";
import { soundFx } from "@/lib/sounds";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAiChat: () => void;
  onOpenTerminal: () => void;
  onStartRecruiterTour?: () => void;
}

interface CommandItem {
  id: string;
  category: "Navigation" | "AI Assistant" | "Projects" | "Actions" | "Theme";
  title: string;
  subtitle?: string;
  icon: React.ReactNode;
  action: () => void;
}

export function CommandPalette({ isOpen, onClose, onOpenAiChat, onOpenTerminal, onStartRecruiterTour }: CommandPaletteProps) {
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setSearch("");
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Global shortcut Cmd+K or Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        soundFx.playClick();
        if (isOpen) onClose();
        else onOpenAiChat ? onOpenAiChat() : null; // or open palette
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, onOpenAiChat]);

  const navigateTo = (id: string) => {
    onClose();
    soundFx.playClick();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const commands: CommandItem[] = [
    {
      id: "recruiter-tour",
      category: "Actions",
      title: "30-Second Recruiter Tour",
      subtitle: "Fast walkthrough of top 3 data & AI systems",
      icon: <Zap className="w-4 h-4 text-amber-400" />,
      action: () => {
        onClose();
        if (onStartRecruiterTour) onStartRecruiterTour();
      },
    },
    {
      id: "ai-chat",
      category: "AI Assistant",
      title: "Ask Neeraj.AI (RAG Assistant)",
      subtitle: "Ask about machine learning projects, skills, and background",
      icon: <Sparkles className="w-4 h-4 text-[#E1E4E8]" />,
      action: () => {
        onClose();
        onOpenAiChat();
      },
    },
    {
      id: "terminal",
      category: "Actions",
      title: "Open Interactive Terminal (~/sh)",
      subtitle: "Run CLI commands and Easter eggs",
      icon: <Terminal className="w-4 h-4 text-violet-400" />,
      action: () => {
        onClose();
        onOpenTerminal();
      },
    },
    {
      id: "nav-about",
      category: "Navigation",
      title: "Jump to About & Skills Bento",
      icon: <Monitor className="w-4 h-4 text-[#E1E4E8]" />,
      action: () => navigateTo("about"),
    },
    {
      id: "nav-projects",
      category: "Navigation",
      title: "Jump to Projects & Case Studies",
      icon: <FolderGit2 className="w-4 h-4 text-[#E1E4E8]" />,
      action: () => navigateTo("projects"),
    },
    {
      id: "nav-lab",
      category: "Navigation",
      title: "Jump to AI Lab & Playgrounds",
      icon: <Sparkles className="w-4 h-4 text-purple-400" />,
      action: () => navigateTo("ai-lab"),
    },
    {
      id: "nav-journey",
      category: "Navigation",
      title: "Jump to Journey Timeline",
      icon: <Monitor className="w-4 h-4 text-emerald-400" />,
      action: () => navigateTo("journey"),
    },
    {
      id: "nav-contact",
      category: "Navigation",
      title: "Jump to Contact Form",
      icon: <FileText className="w-4 h-4 text-amber-400" />,
      action: () => navigateTo("contact"),
    },
    {
      id: "resume-dl",
      category: "Actions",
      title: "Download Resume (PDF)",
      subtitle: "Neeraj Singh's verified CV",
      icon: <FileText className="w-4 h-4 text-emerald-400" />,
      action: () => {
        onClose();
        window.open("/resume.pdf", "_blank");
      },
    },
    {
      id: "github-link",
      category: "Actions",
      title: "Open GitHub Profile",
      subtitle: "github.com/Neeraj-singh140805",
      icon: <ExternalLink className="w-4 h-4 text-white/60" />,
      action: () => {
        onClose();
        window.open("https://github.com/Neeraj-singh140805", "_blank");
      },
    },
    {
      id: "leetcode-link",
      category: "Actions",
      title: "Open LeetCode Profile",
      subtitle: "leetcode.com/u/NeerajSingh1/ (159+ solved)",
      icon: <ExternalLink className="w-4 h-4 text-amber-500" />,
      action: () => {
        onClose();
        window.open("https://leetcode.com/u/NeerajSingh1/", "_blank");
      },
    },
  ];

  const filtered = commands.filter((cmd) => {
    const q = search.toLowerCase();
    return cmd.title.toLowerCase().includes(q) || (cmd.subtitle && cmd.subtitle.toLowerCase().includes(q));
  });

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filtered.length || 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % (filtered.length || 1));
    } else if (e.key === "Enter" && filtered[selectedIndex]) {
      e.preventDefault();
      filtered[selectedIndex].action();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-150">
      <div
        className="relative w-full max-w-xl rounded-2xl border border-white/10 bg-[#090B14] shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
          <Search className="w-4 h-4 text-white/40" />
          <input
            ref={inputRef}
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Type a command, project, or question..."
            className="w-full bg-transparent text-sm text-white placeholder-white/40 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-md text-white/40 hover:text-white hover:bg-white/5 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2 divide-y divide-white/[0.03]">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs text-white/40 font-mono">
              No matching commands found.
            </div>
          ) : (
            filtered.map((item, index) => {
              const isSelected = index === selectedIndex;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    soundFx.playClick();
                    item.action();
                  }}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-all ${
                    isSelected ? "bg-[#17191D] text-cyan-200 border border-[#454A50]/70" : "text-white/80 hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 rounded-lg bg-white/[0.05] border border-white/10">
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-xs font-medium text-white">{item.title}</div>
                      {item.subtitle && (
                        <div className="text-[11px] text-white/40 font-mono">{item.subtitle}</div>
                      )}
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-white/30 uppercase tracking-wider">
                    {item.category}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Palette Footer */}
        <div className="px-4 py-2 border-t border-white/10 bg-white/[0.02] flex items-center justify-between text-[11px] font-mono text-white/40">
          <div className="flex items-center gap-2">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>Esc Close</span>
          </div>
          <div className="text-[#E1E4E8]">Neeraj.AI Index</div>
        </div>
      </div>
    </div>
  );
}
