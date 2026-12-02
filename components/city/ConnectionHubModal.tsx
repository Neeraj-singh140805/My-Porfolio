"use client";

import React, { useState, useEffect } from "react";
import {
  X,
  Radio,
  Send,
  Mail,
  Github,
  Linkedin,
  Code2,
  Clock,
  MapPin,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  FileText,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { soundFx } from "@/lib/sounds";
import confetti from "canvas-confetti";

interface ConnectionHubModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ConnectionHubModal({ isOpen, onClose }: ConnectionHubModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    honeypot: "",
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverFeedback, setServerFeedback] = useState("");
  const [currentTime, setCurrentTime] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Live World Clock (IST • UTC+5:30)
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

  if (!isOpen) return null;

  const handleCopyEmail = () => {
    soundFx.playClick();
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleDraftFromAI = () => {
    soundFx.playPulse();
    setFormData((prev) => ({
      ...prev,
      message:
        "Hi Neeraj,\n\nI explored your AI City portfolio, including your 45K+ Zomato data science study and your 159+ LeetCode DSA milestone. We have an engineering opportunity that aligns with your machine learning and full-stack background. Let's schedule a conversation!",
    }));
  };

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!formData.name.trim()) errs.name = "Full name is required.";
    if (!formData.email.trim() || !formData.email.includes("@")) {
      errs.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = "Message must be at least 10 characters.";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    soundFx.playClick();
    setSubmitting(true);
    setServerFeedback("");

    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("neural-fire"));
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        setSubmitted(true);
        setServerFeedback(data.message || "Transmission dispatched successfully!");
        soundFx.playBoot();
        try {
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ["#f59e0b", "#fbbf24", "#38bdf8", "#34d399"],
          });
        } catch {}
      } else {
        setServerFeedback(data.error || "Failed to dispatch transmission.");
      }
    } catch {
      setServerFeedback("Network issue. Please reach out directly via email.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-3xl bg-[#0d0904]/95 border border-amber-500/30 shadow-[0_0_80px_rgba(245,158,11,0.25)] overflow-hidden text-white font-sans">
        {/* Header Bar */}
        <div className="p-4 sm:p-6 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-amber-950/40 via-[#0d0904] to-orange-950/20">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <Radio className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                <span className="text-[10px] font-mono text-amber-400 tracking-wider font-semibold uppercase">
                  District 05 // Connection Hub Comms Station
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-display text-white">
                Transmit Inquiry
              </h2>
            </div>
          </div>

          <button
            onClick={() => {
              soundFx.playClick();
              onClose();
            }}
            className="p-2.5 rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10 transition-colors"
            title="Close Comms Station (Esc)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
          {/* Top Frequency & Status Banner */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-950/30 via-black/40 to-black/20 border border-amber-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs font-mono text-amber-300 font-bold flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400" />
                <span>LIVE IST FREQUENCY: {currentTime || "CALCULATING..."}</span>
              </div>
              <p className="text-xs text-white/60">
                {PERSONAL_INFO.timezone} • {PERSONAL_INFO.location}
              </p>
            </div>

            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs font-mono font-semibold self-start sm:self-center">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span>{PERSONAL_INFO.status}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Transmission Form (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold font-display text-white">
                    Direct Inquiry Form
                  </h3>
                  <p className="text-xs text-white/60">
                    Validated SSL dispatch to Neeraj Singh's primary inbox.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleDraftFromAI}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-mono hover:bg-amber-500/25 transition-all"
                  title="Auto-fill with tailored recruiter template"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Draft with AI</span>
                </button>
              </div>

              {submitted ? (
                <div className="p-6 rounded-2xl bg-emerald-950/30 border border-emerald-500/40 text-center space-y-3 animate-in zoom-in-95 duration-200">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-400 text-emerald-300 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-bold text-white">
                    Transmission Dispatched
                  </h4>
                  <p className="text-xs text-emerald-200/80 leading-relaxed max-w-sm mx-auto">
                    {serverFeedback || "Thank you for reaching out. I typically reply within 12–24 hours."}
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", email: "", message: "", honeypot: "" });
                    }}
                    className="text-xs font-mono text-emerald-400 hover:underline pt-2 inline-block"
                  >
                    Send Another Transmission →
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  {/* Honeypot for spam bots */}
                  <input
                    type="text"
                    name="honeypot"
                    value={formData.honeypot}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, honeypot: e.target.value }))
                    }
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  {/* Name Input */}
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-white/60 block">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Satya Nadella / Technical Recruiter"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, name: e.target.value }))
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 focus:border-amber-400 focus:outline-none text-white text-xs placeholder:text-white/20 transition-colors"
                    />
                    {errors.name && (
                      <p className="text-[11px] font-mono text-rose-400">{errors.name}</p>
                    )}
                  </div>

                  {/* Email Input */}
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-white/60 block">
                      Your Email Address *
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. recruiter@company.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, email: e.target.value }))
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 focus:border-amber-400 focus:outline-none text-white text-xs placeholder:text-white/20 transition-colors"
                    />
                    {errors.email && (
                      <p className="text-[11px] font-mono text-rose-400">{errors.email}</p>
                    )}
                  </div>

                  {/* Message Input */}
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-white/60 block">
                      Transmission Payload / Opportunity Details *
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Describe the opportunity, engineering stack, or problem statement..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, message: e.target.value }))
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 focus:border-amber-400 focus:outline-none text-white text-xs placeholder:text-white/20 transition-colors resize-none"
                    />
                    {errors.message && (
                      <p className="text-[11px] font-mono text-rose-400">{errors.message}</p>
                    )}
                  </div>

                  {serverFeedback && (
                    <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-mono">
                      {serverFeedback}
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 rounded-xl font-mono text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 text-black shadow-[0_0_30px_rgba(245,158,11,0.4)] hover:brightness-110 active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        <span>Transmitting Packets...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Transmission</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Right Column: Direct Channels & Verified Coordinates (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <h3 className="text-lg font-bold font-display text-white">
                Direct Channels
              </h3>

              {/* Email Copy Card */}
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
                <div className="text-[10px] font-mono text-white/40 uppercase tracking-wider">
                  Primary Email:
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono text-amber-300 break-all">
                    {PERSONAL_INFO.email}
                  </span>
                  <button
                    onClick={handleCopyEmail}
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-all flex-shrink-0"
                    title="Copy Email Address"
                  >
                    {copiedEmail ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
                {copiedEmail && (
                  <p className="text-[10px] font-mono text-emerald-400">
                    Copied to clipboard!
                  </p>
                )}
              </div>

              {/* Profiles Grid */}
              <div className="grid grid-cols-1 gap-2">
                <a
                  href={PERSONAL_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/[0.02] border border-white/10 hover:border-amber-400/40 text-xs flex items-center justify-between group transition-all"
                >
                  <div className="flex items-center gap-2.5">
                    <Github className="w-4 h-4 text-white/60 group-hover:text-amber-400" />
                    <span className="font-semibold text-white group-hover:text-amber-300">
                      GitHub
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-white/30 group-hover:text-amber-400" />
                </a>

                <a
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/[0.02] border border-white/10 hover:border-amber-400/40 text-xs flex items-center justify-between group transition-all"
                >
                  <div className="flex items-center gap-2.5">
                    <Linkedin className="w-4 h-4 text-white/60 group-hover:text-amber-400" />
                    <span className="font-semibold text-white group-hover:text-amber-300">
                      LinkedIn
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-white/30 group-hover:text-amber-400" />
                </a>

                <a
                  href={PERSONAL_INFO.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/[0.02] border border-white/10 hover:border-amber-400/40 text-xs flex items-center justify-between group transition-all"
                >
                  <div className="flex items-center gap-2.5">
                    <Code2 className="w-4 h-4 text-white/60 group-hover:text-amber-400" />
                    <span className="font-semibold text-white group-hover:text-amber-300">
                      LeetCode (159+ Solved)
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-white/30 group-hover:text-amber-400" />
                </a>

                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs flex items-center justify-between group hover:bg-amber-500/20 transition-all"
                >
                  <div className="flex items-center gap-2.5">
                    <FileText className="w-4 h-4 text-amber-400" />
                    <span className="font-semibold text-amber-200">
                      Curriculum Vitae (PDF)
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-amber-400" />
                </a>
              </div>

              {/* Security & Verification Callout */}
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                <div className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>TRANSMISSION ENCRYPTION</span>
                </div>
                <p className="text-[11px] text-white/50 leading-relaxed font-sans">
                  Direct HTTP API endpoint backed by server-side transport security and spam honeypot filters.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
