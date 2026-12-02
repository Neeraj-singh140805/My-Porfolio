"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { GlobalShell } from "@/components/layout/GlobalShell";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { EMAIL_REGEX, sendContactEmail } from "@/lib/emailjs";
import {
  Send,
  Mail,
  Github,
  Linkedin,
  Code2,
  Clock,
  CheckCircle2,
  Copy,
  Check,
  FileText,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    honeypot: "",
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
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

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!formData.name.trim()) errs.name = "Full name is required.";
    if (!formData.email.trim() || !EMAIL_REGEX.test(formData.email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    if (!formData.subject.trim()) errs.subject = "Subject is required.";
    if (!formData.message.trim()) {
      errs.message = "Message is required.";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (!validate()) return;

    if (formData.honeypot.trim().length > 0) {
      setStatus("success");
      setServerFeedback("MESSAGE SENT SUCCESSFULLY. I'll get back to you soon.");
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        honeypot: "",
      });
      return;
    }

    setSubmitting(true);
    setStatus("idle");
    setServerFeedback("");

    try {
      await sendContactEmail({
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      });

      setStatus("success");
      setServerFeedback("MESSAGE SENT SUCCESSFULLY. I'll get back to you soon.");
      setErrors({});
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        honeypot: "",
      });
    } catch {
      setStatus("error");
      setServerFeedback("MESSAGE COULD NOT BE SENT. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <GlobalShell>
      <div className="relative min-h-screen text-[#FFFFFF] px-6 sm:px-12 lg:px-20 py-12 max-w-7xl mx-auto space-y-16">
        {/* Subtle background mechanical aperture silhouette */}
        <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full border border-white/[0.04] pointer-events-none opacity-40 blur-[1px]" />
        <div className="absolute top-1/4 right-0 w-[30rem] h-[30rem] rounded-full border border-[#E1E4E8]/[0.05] pointer-events-none opacity-40" />

        {/* Editorial Heading: The Final Transmission */}
        <section className="space-y-4 max-w-4xl pt-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#17191D] border border-[#E1E4E8]/30 text-[10px] font-mono text-[#FFFFFF]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E1E4E8] animate-ping" />
            <span>THE FINAL TRANSMISSION // COMMUNICATION PORT</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-[#FFFFFF] font-sans uppercase leading-[0.9]">
            HAVE AN INTERESTING
            <br />
            PROBLEM TO SOLVE?
            <br />
            <span className="forge-chrome-text">LET&apos;S BUILD SOMETHING MEANINGFUL.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#AEB4BC] leading-relaxed font-sans max-w-2xl font-light">
            Ready to bring engineering velocity, algorithmic problem-solving, and machine learning architectures to ambitious teams.
          </p>

          {/* Availability Status Ribbon */}
          <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-mono">
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#17191D] border border-[#E1E4E8]/30 text-[#FFFFFF]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E1E4E8] animate-pulse" />
              <span>STATUS: OPEN TO SDE &amp; AI INTERNSHIPS</span>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#17191D] border border-white/10 text-[#AEB4BC]">
              <Clock className="w-3.5 h-3.5 text-[#E1E4E8]" />
              <span>LIVE IST: {currentTime || "CALCULATING..."}</span>
            </div>
          </div>
        </section>

        {/* Transmission Terminal Interface */}
        <section className="forge-metal-panel rounded-2xl p-6 sm:p-10 space-y-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Direct Form (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="border-b border-white/10 pb-4">
                <div className="text-xs font-mono text-[#E1E4E8] uppercase tracking-widest">
                  DIRECT DISPATCH CONSOLE
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#FFFFFF] mt-0.5 font-sans">
                  Transmit Engineering Inquiry
                </h2>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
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

                {/* Name & Email Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label
                      htmlFor="contact-page-name"
                      className="text-xs font-mono text-[#AEB4BC] block"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-page-name"
                      name="name"
                      type="text"
                      required
                      disabled={submitting}
                      placeholder="e.g. Engineering Lead / Technical Recruiter"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, name: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded bg-[#050505] border border-white/10 hover:border-white/25 focus:border-[#E1E4E8] focus:outline-none disabled:opacity-60 text-[#FFFFFF] text-xs placeholder:text-[#AEB4BC]/35 transition-colors"
                    />
                    {errors.name && (
                      <p className="text-[11px] font-mono text-[#E1E4E8]">{errors.name}</p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor="contact-page-email"
                      className="text-xs font-mono text-[#AEB4BC] block"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-page-email"
                      name="email"
                      type="email"
                      required
                      disabled={submitting}
                      placeholder="e.g. recruiter@company.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, email: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded bg-[#050505] border border-white/10 hover:border-white/25 focus:border-[#E1E4E8] focus:outline-none disabled:opacity-60 text-[#FFFFFF] text-xs placeholder:text-[#AEB4BC]/35 transition-colors"
                    />
                    {errors.email && (
                      <p className="text-[11px] font-mono text-[#E1E4E8]">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Subject Input */}
                <div className="space-y-1">
                  <label
                    htmlFor="contact-page-subject"
                    className="text-xs font-mono text-[#AEB4BC] block"
                  >
                    Subject *
                  </label>
                  <input
                    id="contact-page-subject"
                    name="subject"
                    type="text"
                    required
                    disabled={submitting}
                    placeholder="e.g. Software Development / AI Engineering Opportunity"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, subject: e.target.value }))
                    }
                    className="w-full px-4 py-3 rounded bg-[#050505] border border-white/10 hover:border-white/25 focus:border-[#E1E4E8] focus:outline-none disabled:opacity-60 text-[#FFFFFF] text-xs placeholder:text-[#AEB4BC]/35 transition-colors"
                  />
                  {errors.subject && (
                    <p className="text-[11px] font-mono text-[#E1E4E8]">{errors.subject}</p>
                  )}
                </div>

                {/* Message Input */}
                <div className="space-y-1">
                  <label
                    htmlFor="contact-page-message"
                    className="text-xs font-mono text-[#AEB4BC] block"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-page-message"
                    name="message"
                    required
                    rows={5}
                    disabled={submitting}
                    placeholder="Describe the engineering project, internship role, or inquiry..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, message: e.target.value }))
                    }
                    className="w-full px-4 py-3 rounded bg-[#050505] border border-white/10 hover:border-white/25 focus:border-[#E1E4E8] focus:outline-none disabled:opacity-60 text-[#FFFFFF] text-xs placeholder:text-[#AEB4BC]/35 transition-colors resize-none"
                  />
                  {errors.message && (
                    <p className="text-[11px] font-mono text-[#E1E4E8]">{errors.message}</p>
                  )}
                </div>

                {status === "success" && serverFeedback && (
                  <div
                    role="status"
                    className="p-3.5 rounded bg-[#17191D] border border-[#E1E4E8]/55 text-[#FFFFFF] text-xs font-mono flex items-center gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#E1E4E8] shrink-0" />
                    <span>{serverFeedback}</span>
                  </div>
                )}

                {status === "error" && serverFeedback && (
                  <div
                    role="alert"
                    className="p-3.5 rounded bg-[#17191D] border border-[#AEB4BC]/55 text-[#E1E4E8] text-xs font-mono"
                  >
                    {serverFeedback}
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded font-mono text-xs font-bold uppercase tracking-widest bg-gradient-to-r from-[#E1E4E8] to-[#FFFFFF] text-[#050505] shadow-[0_0_25px_rgba(225,228,232,0.28)] hover:brightness-105 active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-[#050505] border-t-transparent rounded-full animate-spin" />
                      <span>SENDING MESSAGE...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Transmission</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Right Column: Verified Direct Channels (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="text-xs font-mono text-[#E1E4E8] uppercase tracking-widest">
                  VERIFIED DIRECT CHANNELS
                </div>
                <h3 className="text-xl font-bold text-[#FFFFFF] mt-0.5 font-sans">
                  Direct Contact &amp; Profiles
                </h3>
              </div>

              {/* Email Copy Card */}
              <div className="p-5 rounded bg-[#050505] border border-white/10 space-y-2">
                <div className="text-[10px] font-mono text-[#AEB4BC] uppercase tracking-wider">
                  Primary Email Inbox:
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono text-[#FFFFFF] break-all font-semibold">
                    {PERSONAL_INFO.email}
                  </span>
                  <button
                    onClick={handleCopyEmail}
                    className="p-2 rounded bg-white/5 hover:bg-white/10 border border-white/10 text-[#E1E4E8] hover:text-white transition-all flex-shrink-0"
                    title="Copy Email Address"
                  >
                    {copiedEmail ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {copiedEmail && (
                  <p className="text-[10px] font-mono text-emerald-400">
                    Copied to clipboard!
                  </p>
                )}
              </div>

              {/* Direct Profile Grid */}
              <div className="grid grid-cols-1 gap-2.5">
                <a
                  href={PERSONAL_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded bg-[#050505] border border-white/10 hover:border-[#E1E4E8]/50 text-xs flex items-center justify-between group transition-all"
                >
                  <div className="flex items-center gap-2.5">
                    <Github className="w-4 h-4 text-[#AEB4BC] group-hover:text-[#FFFFFF]" />
                    <span className="font-semibold text-[#FFFFFF] group-hover:text-[#FFFFFF]">
                      GitHub (@Neeraj-singh140805)
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-white/30 group-hover:text-[#FFFFFF]" />
                </a>

                <a
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded bg-[#050505] border border-white/10 hover:border-[#E1E4E8]/50 text-xs flex items-center justify-between group transition-all"
                >
                  <div className="flex items-center gap-2.5">
                    <Linkedin className="w-4 h-4 text-[#AEB4BC] group-hover:text-[#FFFFFF]" />
                    <span className="font-semibold text-[#FFFFFF] group-hover:text-[#FFFFFF]">
                      LinkedIn (/in/neeraj-singh-496205315)
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-white/30 group-hover:text-[#FFFFFF]" />
                </a>

                <a
                  href={PERSONAL_INFO.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded bg-[#050505] border border-white/10 hover:border-[#E1E4E8]/50 text-xs flex items-center justify-between group transition-all"
                >
                  <div className="flex items-center gap-2.5">
                    <Code2 className="w-4 h-4 text-[#AEB4BC] group-hover:text-[#FFFFFF]" />
                    <span className="font-semibold text-[#FFFFFF] group-hover:text-[#FFFFFF]">
                      LeetCode (159+ Solved)
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-white/30 group-hover:text-[#FFFFFF]" />
                </a>

                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded bg-[#17191D] border border-[#E1E4E8]/30 text-xs flex items-center justify-between group hover:border-[#E1E4E8] transition-all"
                >
                  <div className="flex items-center gap-2.5">
                    <FileText className="w-4 h-4 text-[#FFFFFF]" />
                    <span className="font-semibold text-[#FFFFFF]">
                      Download Official Resume (PDF)
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#FFFFFF]" />
                </a>
              </div>

              {/* Security & Verification Callout */}
              <div className="p-4 rounded bg-white/[0.02] border border-white/5 space-y-1">
                <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#FFFFFF] font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#E1E4E8]" />
                  <span>SSL ENCRYPTED DISPATCH</span>
                </div>
                <p className="text-[11px] text-[#AEB4BC] leading-relaxed font-sans font-light">
                  Direct serverless dispatch endpoint with server-side Zod validation and anti-spam trap.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </GlobalShell>
  );
}
