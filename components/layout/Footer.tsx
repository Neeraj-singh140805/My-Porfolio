"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { PERSONAL_INFO } from "@/data/portfolioData";
import {
  Github,
  Linkedin,
  Code2,
  FileText,
  Mail,
  ArrowUp,
  Clock,
} from "lucide-react";

export function Footer() {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const istTime = now.toLocaleTimeString("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });
      setCurrentTime(istTime);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-[#454A50]/60 bg-[#050505] text-[#FFFFFF] pt-16 pb-12 overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 relative z-10 space-y-12">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand & Identity (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E1E4E8] shadow-[0_0_10px_rgba(225,228,232,0.5)]" />
              <span className="font-mono text-sm font-bold tracking-widest text-[#FFFFFF]">
                {PERSONAL_INFO.name.toUpperCase()} // THE FORGE
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#AEB4BC] leading-relaxed max-w-md font-sans font-light">
              Software Developer &amp; AI Engineer studying Computer Science &amp; Artificial Intelligence at Newton School of Technology, Rishihood University (2024–2028). Engineering resilient software systems and deep learning workflows.
            </p>

            {/* Live IST Clock & Status */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-sm text-[11px] font-mono bg-[#17191D] border border-[#454A50] text-[#E1E4E8]">
                <Clock className="w-3.5 h-3.5 text-[#AEB4BC]" />
                <span>IST: {currentTime || "SYNCING..."}</span>
              </div>

              <div className="flex items-center gap-1.5 px-3 py-1 rounded-sm text-[11px] font-mono bg-[#17191D] border border-[#454A50] text-[#FFFFFF]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FFFFFF] animate-pulse" />
                <span>OPEN TO INTERNSHIPS</span>
              </div>
            </div>
          </div>

          {/* Navigation Index (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-[10px] font-mono uppercase tracking-widest text-[#AEB4BC]">
              FORGE INDEX
            </div>
            <ul className="space-y-2 text-xs font-mono">
              <li>
                <Link
                  href="/projects"
                  className="text-[#AEB4BC] hover:text-[#FFFFFF] transition-colors"
                >
                  // 01. WORK (Production Archive)
                </Link>
              </li>
              <li>
                <Link
                  href="/ai-ml"
                  className="text-[#AEB4BC] hover:text-[#FFFFFF] transition-colors"
                >
                  // 02. AI/ML (Intelligence Core)
                </Link>
              </li>
              <li>
                <Link
                  href="/software-eng"
                  className="text-[#AEB4BC] hover:text-[#FFFFFF] transition-colors"
                >
                  // 03. SYSTEMS (Architecture Chamber)
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-[#AEB4BC] hover:text-[#FFFFFF] transition-colors"
                >
                  // 04. ABOUT (Personal Journey)
                </Link>
              </li>
              <li>
                <Link
                  href="/tech-stack"
                  className="text-[#AEB4BC] hover:text-[#FFFFFF] transition-colors"
                >
                  // 05. STACK (Engineering Toolset)
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[#AEB4BC] hover:text-[#FFFFFF] transition-colors"
                >
                  // 06. CONTACT (Transmission Port)
                </Link>
              </li>
            </ul>
          </div>

          {/* Channels & Social (4 cols) */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-[10px] font-mono uppercase tracking-widest text-[#AEB4BC]">
              VERIFIED CHANNELS
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <a
                href={PERSONAL_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 p-2.5 rounded bg-[#17191D] border border-[#454A50]/60 hover:border-[#E1E4E8]/70 hover:text-[#FFFFFF] transition-all"
              >
                <Github className="w-3.5 h-3.5 text-[#AEB4BC]" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 p-2.5 rounded bg-[#17191D] border border-[#454A50]/60 hover:border-[#E1E4E8]/70 hover:text-[#FFFFFF] transition-all"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#AEB4BC]" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PERSONAL_INFO.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 p-2.5 rounded bg-[#17191D] border border-[#454A50]/60 hover:border-[#E1E4E8]/70 hover:text-[#FFFFFF] transition-all"
              >
                <Code2 className="w-3.5 h-3.5 text-[#AEB4BC]" />
                <span>LeetCode (159+)</span>
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 p-2.5 rounded bg-[#17191D] border border-[#454A50]/60 hover:border-[#E1E4E8]/70 hover:text-[#FFFFFF] transition-all"
              >
                <FileText className="w-3.5 h-3.5 text-[#AEB4BC]" />
                <span>Resume (PDF)</span>
              </a>
            </div>

            <div className="pt-2">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-2 text-xs font-mono text-[#E1E4E8] hover:text-white hover:underline"
              >
                <Mail className="w-3.5 h-3.5 text-[#AEB4BC]" />
                <span>{PERSONAL_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#454A50]/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#AEB4BC]">
          <div>
            © {new Date().getFullYear()} Neeraj Singh. The Forge — An Immersive Mechanical World. Built with Next.js 14, Three.js &amp; Tailwind CSS.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#17191D] hover:bg-[#454A50]/40 border border-[#454A50] text-[#E1E4E8] hover:text-[#FFFFFF] transition-all text-[11px]"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3 h-3 text-[#E1E4E8]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
