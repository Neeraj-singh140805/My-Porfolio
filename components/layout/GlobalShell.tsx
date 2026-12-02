"use client";

import React, { useState, useEffect } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { CustomCursor } from "@/components/common/CustomCursor";
import { CommandPalette } from "@/components/common/CommandPalette";
import { TerminalEasterEgg } from "@/components/common/TerminalEasterEgg";
import { RecruiterTourModal } from "@/components/common/RecruiterTourModal";
import { AskMyAI } from "@/components/sections/AskMyAI";
import { useCity } from "@/lib/cityContext";
import { Sparkles, Terminal } from "lucide-react";

interface GlobalShellProps {
  children: React.ReactNode;
  hideFooter?: boolean;
}

export function GlobalShell({ children, hideFooter = false }: GlobalShellProps) {
  const { recruiterMode, closeRecruiterExpress } = useCity();
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [recruiterTourOpen, setRecruiterTourOpen] = useState(false);

  // Global Keyboard shortcuts: Cmd+K for command palette, ` or / for terminal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement;
      const isInput =
        activeEl?.tagName === "INPUT" ||
        activeEl?.tagName === "TEXTAREA" ||
        activeEl?.getAttribute("contenteditable") === "true";

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      } else if ((e.key === "`" || e.key === "/") && !isInput && !commandPaletteOpen && !aiModalOpen) {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [commandPaletteOpen, aiModalOpen]);

  return (
    <div className="relative min-h-screen flex flex-col justify-between selection:bg-[#E1E4E8]/30 selection:text-[#FFFFFF] bg-[#050505] text-[#FFFFFF]">
      {/* Precision Micro Cursor */}
      <CustomCursor />

      {/* Global Top Minimal Forge Navbar */}
      <Navbar
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      {/* Main Page Slot */}
      <main className="flex-1 w-full pt-16 sm:pt-20">{children}</main>

      {/* Global Footer */}
      {!hideFooter && <Footer />}

      {/* Floating Action Triggers */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-auto">
        {/* Ask AI Floating Trigger */}
        <button
          onClick={() => setAiModalOpen(true)}
          className="flex items-center gap-2 px-3.5 py-2 rounded bg-[#17191D] hover:bg-[#454A50]/40 text-[#FFFFFF] text-xs font-mono font-medium border border-[#454A50] hover:border-[#E1E4E8]/60 shadow-xl transition-all"
          title="Ask Neeraj.AI (Cmd+K)"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#E1E4E8]" />
          <span className="hidden sm:inline">Ask AI</span>
        </button>

        {/* Terminal Launcher Button */}
        <button
          onClick={() => setTerminalOpen(true)}
          className="p-2.5 rounded bg-[#17191D] border border-[#454A50] text-[#AEB4BC] hover:text-[#FFFFFF] hover:border-[#E1E4E8]/60 shadow-xl transition-all"
          title="Open CLI Terminal (Press ` or /)"
        >
          <Terminal className="w-4 h-4" />
        </button>
      </div>

      {/* AI Chat Modal */}
      {aiModalOpen && (
        <AskMyAI isModal={true} onCloseModal={() => setAiModalOpen(false)} />
      )}

      {/* Command Palette */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onOpenAiChat={() => setAiModalOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
        onStartRecruiterTour={() => setRecruiterTourOpen(true)}
      />

      {/* Terminal Easter Egg */}
      <TerminalEasterEgg
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />

      {/* Recruiter Tour Modal */}
      <RecruiterTourModal
        isOpen={recruiterTourOpen || recruiterMode}
        onClose={() => {
          setRecruiterTourOpen(false);
          closeRecruiterExpress();
        }}
      />
    </div>
  );
}
