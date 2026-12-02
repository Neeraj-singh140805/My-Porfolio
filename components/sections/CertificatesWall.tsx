"use client";

import React, { useState } from "react";
import { Award, ExternalLink, CheckCircle, ShieldCheck, X } from "lucide-react";
import { CERTIFICATES_DATA, Certificate } from "@/data/portfolioData";
import { soundFx } from "@/lib/sounds";

export function CertificatesWall() {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  return (
    <section id="certificates" className="py-24 px-4 sm:px-6 relative z-10">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border border-white/10 bg-white/[0.03] text-white/70">
            <Award className="w-3.5 h-3.5 text-cyan-400" />
            <span>05 // CREDENTIALS & AWARDS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Verified <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">Certificates Wall</span>
          </h2>
          <p className="text-sm text-white/60 max-w-xl mx-auto">
            Honors, hackathons, and corporate industry simulations backed by verified credentials.
          </p>
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATES_DATA.map((cert) => (
            <div
              key={cert.id}
              className="group rounded-2xl border border-white/10 bg-[#090B14]/80 backdrop-blur-xl p-6 flex flex-col justify-between space-y-6 hover:border-cyan-500/40 hover:bg-[#0c0f1c] transition-all duration-300 shadow-xl relative overflow-hidden"
            >
              {/* Top Row: Issuer & Badge Code */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-cyan-950/40 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white line-clamp-1">{cert.issuer}</div>
                      <div className="text-[10px] font-mono text-white/40">{cert.date}</div>
                    </div>
                  </div>

                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                    <CheckCircle className="w-2.5 h-2.5" /> Verified
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {cert.title}
                  </h3>
                  {cert.highlight && (
                    <p className="text-xs text-cyan-400/80 font-mono">
                      {cert.highlight}
                    </p>
                  )}
                </div>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/[0.03] border border-white/5 text-white/70"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-[10px] font-mono text-white/30">
                  ID: {cert.badgeCode}
                </span>

                <a
                  href={cert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundFx.playClick()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 transition-all hover:scale-105"
                >
                  <span>Verify Credential</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
