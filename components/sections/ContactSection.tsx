"use client";

import React, { useState, useEffect } from "react";
import { Mail, Github, Linkedin, Send, Clock, MapPin, Sparkles, CheckCircle2, AlertCircle } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { soundFx } from "@/lib/sounds";
import confetti from "canvas-confetti";

export function ContactSection() {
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
        "Hi Neeraj,\n\nI reviewed your AI engineering portfolio, your 45K+ Zomato data study, and your 159+ LeetCode DSA milestone. We have an opportunity on our engineering team that aligns closely with your ML and full-stack background. Let's set up a conversation!",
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
            particleCount: 80,
            spread: 60,
            origin: { y: 0.7 },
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
    <section id="contact" className="py-24 px-4 sm:px-6 relative z-10">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border border-white/10 bg-white/[0.03] text-white/70">
            <Mail className="w-3.5 h-3.5 text-cyan-400" />
            <span>06 // INITIATE TRANSMISSION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Connect & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">Collaborate</span>
          </h2>
          <p className="text-sm text-white/60 max-w-xl mx-auto">
            Available for internships, collaborative research, and high-impact AI Engineering roles.
          </p>
        </div>

        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Pitch, Availability & Live Clock (5 cols) */}
          <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#090B14]/80 backdrop-blur-xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Active Candidate Status</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Let&apos;s build intelligent systems together.
              </h3>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                Whether you have an internship opening, an ML project challenge, or want to discuss machine learning architectures, I welcome your message.
              </p>
            </div>

            {/* Live World Clock & Location */}
            <div className="p-4 rounded-xl border border-white/10 bg-white/[0.02] space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-white/60">
                <span className="flex items-center gap-1.5 text-white/80">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                  {PERSONAL_INFO.location}
                </span>
                <span className="text-cyan-300">{currentTime || "Loading..."}</span>
              </div>
              <div className="text-[11px] font-mono text-white/40">
                {PERSONAL_INFO.timezone}
              </div>
            </div>

            {/* Socials & Direct Links */}
            <div className="space-y-2.5 pt-2">
              <a
                href={PERSONAL_INFO.socials.email}
                className="flex items-center justify-between p-3 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] hover:border-cyan-400/40 text-white transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-cyan-950/40 text-cyan-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-white/40">Direct Inbox</div>
                    <div className="text-xs font-semibold text-white group-hover:text-cyan-300">{PERSONAL_INFO.email}</div>
                  </div>
                </div>
              </a>

              <a
                href={PERSONAL_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] hover:border-cyan-400/40 text-white transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-white/5 text-white/80">
                    <Github className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-white/40">GitHub</div>
                    <div className="text-xs font-semibold text-white group-hover:text-cyan-300">Neeraj-singh140805</div>
                  </div>
                </div>
              </a>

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
                    <div className="text-xs font-mono text-white/40">LinkedIn</div>
                    <div className="text-xs font-semibold text-white group-hover:text-blue-300">Neeraj Singh</div>
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Validated Contact Form (7 cols) */}
          <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#090B14]/80 backdrop-blur-xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white">Direct Message Channel</h3>
                <p className="text-xs text-white/50">
                  Transmits through serverless API with anti-spam honeypot.
                </p>
              </div>

              {/* AI Draft Button */}
              <button
                type="button"
                onClick={handleDraftFromAI}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 transition-all hover:scale-105"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ask AI to draft message</span>
              </button>
            </div>

            {submitted ? (
              <div className="py-12 text-center space-y-4 animate-in fade-in">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold text-white">Transmission Successful</h4>
                <p className="text-sm text-white/70 max-w-md mx-auto">
                  {serverFeedback || "Your message has been safely received. Neeraj will respond promptly."}
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: "", email: "", message: "", honeypot: "" });
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-mono border border-white/10 hover:bg-white/5 text-white/70 hover:text-white transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Honeypot hidden input */}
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
                      placeholder="e.g. Alex Rivera"
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-white/[0.03] border text-xs sm:text-sm text-white placeholder-white/30 focus:outline-none transition-all ${
                        errors.name ? "border-rose-500" : "border-white/10 focus:border-cyan-400/50"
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
                      placeholder="e.g. alex@company.com"
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-white/[0.03] border text-xs sm:text-sm text-white placeholder-white/30 focus:outline-none transition-all ${
                        errors.email ? "border-rose-500" : "border-white/10 focus:border-cyan-400/50"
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
                    placeholder="Tell me about your team, project, or role..."
                    className={`w-full p-3.5 rounded-xl bg-white/[0.03] border text-xs sm:text-sm text-white placeholder-white/30 focus:outline-none transition-all ${
                      errors.message ? "border-rose-500" : "border-white/10 focus:border-cyan-400/50"
                    }`}
                  />
                  {errors.message && <p className="text-[11px] text-rose-400 font-mono">{errors.message}</p>}
                </div>

                {serverFeedback && (
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs font-mono text-amber-300">
                    {serverFeedback}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded-xl font-semibold text-xs sm:text-sm text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:from-cyan-400 hover:to-violet-500 transition-all duration-300 shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <span>Transmitting Payload...</span>
                  ) : (
                    <>
                      <span>Transmit Message</span>
                      <Send className="w-4 h-4" />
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
