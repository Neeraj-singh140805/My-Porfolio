"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  FileDown,
  Command,
  ArrowUpRight,
} from "lucide-react";

interface NavbarProps {
  onOpenCommandPalette?: () => void;
  onOpenTerminal?: () => void;
}

export function Navbar({ onOpenCommandPalette, onOpenTerminal }: NavbarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/projects", label: "WORK" },
    { href: "/ai-ml", label: "AI/ML" },
    { href: "/software-eng", label: "SYSTEMS" },
    { href: "/about", label: "ABOUT" },
    { href: "/tech-stack", label: "STACK" },
    { href: "/contact", label: "CONTACT" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-10 py-4 pointer-events-none transition-all duration-300">
        <div
          className={`max-w-7xl mx-auto flex items-center justify-between pointer-events-auto transition-all duration-300 px-5 py-3 rounded-xl ${
            scrolled
              ? "bg-[#17191D]/92 backdrop-blur-xl border border-[#454A50] shadow-[0_12px_40px_rgba(0,0,0,0.88)]"
              : "bg-[#050505]/50 backdrop-blur-sm border border-[#454A50]/50"
          }`}
        >
          {/* Brand Monogram [NS] */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus:outline-none"
            onClick={() => setMobileMenuOpen(false)}
          >
            <div className="font-mono text-sm font-black tracking-widest text-[#FFFFFF] flex items-center gap-2">
              <span className="text-[#AEB4BC]">[</span>
              <span>NS</span>
              <span className="text-[#AEB4BC]">]</span>
              <span className="text-[10px] text-[#AEB4BC] font-light hidden sm:inline tracking-wider">
                FORGE // 01
              </span>
            </div>

            {/* Unobtrusive Availability Indicator */}
            <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#17191D] border border-[#454A50] text-[10px] font-mono text-[#E1E4E8]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFFFFF] animate-pulse" />
              <span>OPEN TO INTERNSHIPS</span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href === "/software-eng" && pathname === "/software-engineering");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs font-mono tracking-widest transition-colors relative py-1 ${
                    isActive
                      ? "text-[#FFFFFF] font-bold"
                      : "text-[#AEB4BC] hover:text-[#FFFFFF]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#E1E4E8] shadow-[0_0_8px_rgba(225,228,232,0.5)]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Tools */}
          <div className="flex items-center gap-3">
            {/* Command Palette Trigger */}
            {onOpenCommandPalette && (
              <button
                onClick={onOpenCommandPalette}
                className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded bg-[#17191D] hover:bg-[#454A50]/40 border border-[#454A50] text-[#AEB4BC] hover:text-[#FFFFFF] text-[10px] font-mono transition-all"
                title="Open Command Palette (⌘K)"
              >
                <Command className="w-3 h-3 text-[#E1E4E8]" />
                <span>⌘K</span>
              </button>
            )}

            {/* Direct Resume Action */}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#17191D] hover:bg-[#454A50]/40 border border-[#454A50] hover:border-[#E1E4E8]/60 text-[#FFFFFF] text-xs font-mono transition-all"
            >
              <FileDown className="w-3.5 h-3.5 text-[#E1E4E8]" />
              <span>Resume</span>
            </a>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 rounded bg-[#17191D] border border-[#454A50] text-white"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#050505]/98 backdrop-blur-2xl md:hidden flex flex-col pt-24 px-8 pb-10 justify-between">
          <div className="space-y-4">
            <div className="text-[11px] font-mono text-[#E1E4E8] tracking-widest uppercase">
              INDEX // MECHANICAL NAVIGATION
            </div>
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href === "/software-eng" && pathname === "/software-engineering");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between py-3 border-b border-[#454A50]/50 text-sm font-mono tracking-wider ${
                    isActive ? "text-[#FFFFFF] font-bold" : "text-[#AEB4BC]"
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#E1E4E8]" />
                </Link>
              );
            })}
          </div>

          <div className="space-y-3 pt-6 border-t border-[#454A50]/50">
            <div className="text-xs font-mono text-[#AEB4BC]">
              B.Tech CS &amp; AI • Newton School of Tech
            </div>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 rounded bg-[#17191D] border border-[#454A50] text-[#FFFFFF] font-mono text-xs font-semibold"
            >
              <FileDown className="w-4 h-4 text-[#E1E4E8]" />
              <span>Download Official Resume (PDF)</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
