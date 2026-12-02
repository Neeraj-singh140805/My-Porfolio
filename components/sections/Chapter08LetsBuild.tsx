"use client";

import React, { useState, useEffect } from "react";
import {
  Mail,
  Github,
  Linkedin,
  Send,
  MapPin,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  FileText,
  Terminal,
  Activity,
  ArrowUpRight,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { soundFx } from "@/lib/sounds";
import confetti from "canvas-confetti";

export function Chapter08LetsBuild() {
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

  const handleDraftFromAI = () => {
    soundFx.playPulse();
    setFormData((prev) => ({
      ...prev,
      message:
        "Hi Neeraj,\n\nI explored your AI engineering portfolio, your 45K+ Zomato data science study, and your 159+ LeetCode DSA milestone. We have an engineering opportunity that aligns with your machine learning and full-stack background. Let's connect!",
    }));
  };

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!formData.name.trim()) errs.name = "Name is required.";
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
        setServerFeedback(data.message || "Message dispatched successfully!");
        soundFx.playBoot();
        try {
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.65 },
            colors: ["#38bdf8", "#fbbf24", "#818cf8", "#34d399"],
          });
        } catch {}
      } else {
        setServerFeedback(data.error || "Failed to dispatch message.");
      }
    } catch {
      setServerFeedback("Network connection issue. Please email directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="chapter-08"
      className="relative min-h-screen py-28 px-4 sm:px-8 z-10 flex flex-col justify-center overflow-hidden"
    >
      {/* Warm Gold Ambient Glow Finale */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-r from-amber-500/10 via-yellow-500/10 to-orange-500/10 blur-[170px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full space-y-12 relative z-10">
        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono border border-amber-500/30 bg-amber-950/20 text-amber-300">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
            <span>CHAPTER 08 // CONVERGENCE FINALE</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-display">
            Let&apos;s build something{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500">
              intelligent.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-white/70 max-w-xl mx-auto font-sans">
            Have an interesting problem? Let&apos;s turn it into something real.
          </p>
        </div>

        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Information, Live Clock, Activity & Socials (5 cols) */}
          <div className="lg:col-span-5 rounded-3xl border border-amber-500/20 bg-[#090C16]/90 backdrop-blur-2xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="space-y-3 border-b border-white/10 pb-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Available for Internships & AI Roles</span>
              </div>
              <h3 className="text-xl font-bold text-white">
                Ready to deploy immediate engineering impact.
              </h3>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
                Undergraduate in Computer Science & Artificial Intelligence at{" "}
                <span className="text-cyan-300">Newton School of Technology</span> (2024–2028).
              </p>
            </div>

            {/* Live Location & World Clock */}
            <div className="p-4 rounded-2xl border border-white/10 bg-white/[0.02] space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="flex items-center gap-1.5 text-white/80">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  {PERSONAL_INFO.location}
                </span>
                <span className="text-amber-300 font-semibold">{currentTime || "Loading..."}</span>
              </div>
              <div className="text-[11px] font-mono text-white/40">
                {PERSONAL_INFO.timezone}
              </div>
            </div>

            {/* Verified Developer Activity & Profiles */}
            <div className="space-y-2.5">
              <div className="text-[10px] font-mono text-white/40 uppercase tracking-wider">
                Direct Channels & Profiles:
              </div>

              {/* Email */}
              <a
                href={PERSONAL_INFO.socials.email}
                className="flex items-center justify-between p-3 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] hover:border-amber-400/40 text-white transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-amber-950/40 text-amber-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-white/40">Direct Inbox</div>
                    <div className="text-xs font-semibold text-white group-hover:text-amber-300">
                      {PERSONAL_INFO.email}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-amber-400 transition-colors" />
              </a>

              {/* GitHub */}
              <a
                href={PERSONAL_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] hover:border-cyan-400/40 text-white transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-cyan-950/40 text-cyan-400">
                    <Github className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-white/40">GitHub</div>
                    <div className="text-xs font-semibold text-white group-hover:text-cyan-300">
                      Neeraj-singh140805
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-cyan-400 transition-colors" />
              </a>

              {/* LinkedIn */}
              <a
                href={PERSONAL_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] hover:border-blue-400/40 text-white transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-950/40 text-blue-400">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-white/40">LinkedIn</div>
                    <div className="text-xs font-semibold text-white group-hover:text-blue-300">
                      Neeraj Singh
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-blue-400 transition-colors" />
              </a>

              {/* LeetCode Activity Card */}
              <a
                href={PERSONAL_INFO.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] hover:border-amber-400/40 text-white transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-amber-950/40 text-amber-400">
                    <Terminal className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-white/40">LeetCode Solved</div>
                    <div className="text-xs font-semibold text-white group-hover:text-amber-300">
                      159+ Algorithmic Problems
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-amber-400 bg-amber-950/30 px-2 py-0.5 rounded border border-amber-500/30">
                  Verified
                </span>
              </a>

              {/* Resume */}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] hover:border-emerald-400/40 text-white transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-950/40 text-emerald-400">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-white/40">Curriculum Vitae</div>
                    <div className="text-xs font-semibold text-white group-hover:text-emerald-300">
                      Download Resume (PDF)
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-emerald-400 transition-colors" />
              </a>
            </div>
          </div>

          {/* Right Column: Validated Contact Form with Honeypot (7 cols) */}
          <div className="lg:col-span-7 rounded-3xl border border-amber-500/20 bg-[#090C16]/90 backdrop-blur-2xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white">Direct Transmission Channel</h3>
                <p className="text-xs text-white/50 font-mono">
                  Transmits through serverless API with anti-spam honeypot protection.
                </p>
              </div>

              {/* AI Message Draft Button */}
              <button
                type="button"
                onClick={handleDraftFromAI}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 transition-all hover:scale-105"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ask AI to draft inquiry</span>
              </button>
            </div>

            {submitted ? (
              <div className="py-12 text-center space-y-4 animate-in fade-in">
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(52,211,153,0.3)]">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4 className="text-2xl font-bold text-white font-display">Transmission Delivered</h4>
                <p className="text-sm text-white/70 max-w-md mx-auto leading-relaxed font-sans">
                  {serverFeedback || "Your message has been safely received. Neeraj will respond promptly."}
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: "", email: "", message: "", honeypot: "" });
                  }}
                  className="px-5 py-2.5 rounded-xl text-xs font-mono border border-white/10 hover:bg-white/5 text-white/70 hover:text-white transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 font-sans">
                {/* Honeypot spam trap */}
                <input
                  type="text"
                  name="honeypot"
                  value={formData.honeypot}
                  onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-white/70">Full Name *</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Maya Lin"
                      className={`w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border text-xs sm:text-sm text-white placeholder-white/30 focus:outline-none transition-all ${
                        errors.name ? "border-rose-500" : "border-white/10 focus:border-amber-400/50"
                      }`}
                    />
                    {errors.name && <p className="text-[11px] text-rose-400 font-mono">{errors.name}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-white/70">Email Address *</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. maya@company.com"
                      className={`w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border text-xs sm:text-sm text-white placeholder-white/30 focus:outline-none transition-all ${
                        errors.email ? "border-rose-500" : "border-white/10 focus:border-amber-400/50"
                      }`}
                    />
                    {errors.email && <p className="text-[11px] text-rose-400 font-mono">{errors.email}</p>}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-white/70">Message *</label>
                  <textarea
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your team, challenge, or internship role..."
                    className={`w-full p-4 rounded-xl bg-white/[0.03] border text-xs sm:text-sm text-white placeholder-white/30 focus:outline-none transition-all ${
                      errors.message ? "border-rose-500" : "border-white/10 focus:border-amber-400/50"
                    }`}
                  />
                  {errors.message && <p className="text-[11px] text-rose-400 font-mono">{errors.message}</p>}
                </div>

                {serverFeedback && (
                  <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs font-mono text-amber-300">
                    {serverFeedback}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-xl font-semibold text-xs sm:text-sm text-black bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 transition-all duration-300 shadow-[0_0_25px_rgba(251,191,36,0.4)] hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <span>Transmitting Payload...</span>
                  ) : (
                    <>
                      <span>Transmit Message</span>
                      <Send className="w-4 h-4 text-black" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
