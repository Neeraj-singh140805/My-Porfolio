"use client";

import React, { useState, useEffect } from "react";
import { Award, ExternalLink, ShieldCheck, CheckCircle, ChevronLeft, ChevronRight, X, ArrowDown } from "lucide-react";
import { CERTIFICATES_DATA, Certificate } from "@/data/portfolioData";
import { soundFx } from "@/lib/sounds";
import { useChapter } from "@/lib/chapterContext";

export function Chapter07Proof() {
  const { goToChapter } = useChapter();
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalCert, setModalCert] = useState<Certificate | null>(null);

  const certificates = CERTIFICATES_DATA;

  const handleNext = () => {
    soundFx.playClick();
    setActiveIndex((prev) => (prev + 1) % certificates.length);
  };

  const handlePrev = () => {
    soundFx.playClick();
    setActiveIndex((prev) => (prev - 1 + certificates.length) % certificates.length);
  };

  // Keyboard navigation for coverflow
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (modalCert) return;
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % certificates.length);
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev - 1 + certificates.length) % certificates.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [certificates.length, modalCert]);

  return (
    <section
      id="chapter-07"
      className="relative min-h-screen py-28 px-4 sm:px-8 z-10 flex flex-col justify-center overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full space-y-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-white/10 pb-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono border border-cyan-500/30 bg-cyan-950/20 text-cyan-300">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              <span>CHAPTER 07 // PROOF</span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white font-display">
              Verified <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">Credentials Wall</span>
            </h2>
            <p className="text-sm text-white/50 max-w-xl font-mono">
              Accredited honors from IIT Roorkee, Newton School of Technology, and Deloitte Australia.
            </p>
          </div>

          {/* Carousel Arrows */}
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              className="p-2.5 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] text-white/80 hover:text-white transition-all"
              title="Previous Certificate (ArrowLeft)"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="p-2.5 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] text-white/80 hover:text-white transition-all"
              title="Next Certificate (ArrowRight)"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 3D Coverflow Container (Desktop) */}
        <div className="hidden sm:flex relative items-center justify-center min-h-[420px] [perspective:1200px] py-6">
          {certificates.map((cert, idx) => {
            const offset = (idx - activeIndex + certificates.length) % certificates.length;
            // Calculate relative distance (-2, -1, 0, 1, 2)
            let diff = offset;
            if (diff > certificates.length / 2) diff -= certificates.length;

            const isCenter = diff === 0;
            const isVisible = Math.abs(diff) <= 2;

            if (!isVisible) return null;

            const translateX = diff * 260;
            const translateZ = isCenter ? 80 : -Math.abs(diff) * 120;
            const rotateY = diff * -25;
            const opacity = isCenter ? 1 : 0.45;
            const scale = isCenter ? 1.05 : 0.88;

            return (
              <div
                key={cert.id}
                onClick={() => {
                  if (isCenter) {
                    soundFx.playClick();
                    setModalCert(cert);
                  } else {
                    soundFx.playClick();
                    setActiveIndex(idx);
                  }
                }}
                style={{
                  transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex: isCenter ? 30 : 20 - Math.abs(diff),
                }}
                className={`absolute w-80 rounded-2xl border transition-all duration-500 ease-out cursor-pointer p-6 flex flex-col justify-between shadow-2xl backdrop-blur-xl ${
                  isCenter
                    ? "border-cyan-400/80 bg-[#0c1020] shadow-[0_0_30px_rgba(6,182,212,0.25)]"
                    : "border-white/10 bg-[#080B14]/80 hover:border-white/30"
                }`}
              >
                {/* Header */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl bg-cyan-950/40 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                      <CheckCircle className="w-2.5 h-2.5" /> Verified
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs font-mono text-cyan-400/80">{cert.issuer}</div>
                    <h3 className="text-lg font-bold text-white line-clamp-2">{cert.title}</h3>
                    <div className="text-[11px] font-mono text-white/40">{cert.date}</div>
                  </div>

                  {cert.highlight && (
                    <p className="text-xs text-white/70 font-sans line-clamp-2">
                      {cert.highlight}
                    </p>
                  )}
                </div>

                {/* Footer */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                  <span className="text-white/40 text-[10px]">{cert.badgeCode}</span>
                  <span className="text-cyan-400 font-semibold flex items-center gap-1">
                    Inspect <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Swipe View */}
        <div className="sm:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              onClick={() => {
                soundFx.playClick();
                setModalCert(cert);
              }}
              className="snap-center flex-shrink-0 w-[85vw] rounded-2xl border border-white/10 bg-[#090B14]/90 backdrop-blur-xl p-5 space-y-4 shadow-xl"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-cyan-400">{cert.issuer}</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  Verified
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white">{cert.title}</h3>
                <div className="text-xs font-mono text-white/40 mt-0.5">{cert.date}</div>
              </div>

              {cert.highlight && (
                <p className="text-xs text-white/70 font-sans">{cert.highlight}</p>
              )}

              <button className="w-full py-2 rounded-lg text-xs font-mono bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 flex items-center justify-center gap-1">
                <span>View Full Credential</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Certificate Inspection Modal */}
        {modalCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
            <div
              className="relative w-full max-w-lg rounded-2xl border border-cyan-400/40 bg-[#090C18] p-6 sm:p-8 space-y-6 shadow-2xl font-sans"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-cyan-400" />
                  <span className="text-xs font-mono text-cyan-300 uppercase tracking-wider">
                    Official Credential Record
                  </span>
                </div>
                <button
                  onClick={() => setModalCert(null)}
                  className="p-1 rounded-lg text-white/50 hover:text-white hover:bg-white/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-mono text-cyan-400 font-bold">{modalCert.issuer}</div>
                <h3 className="text-2xl font-bold text-white font-display">{modalCert.title}</h3>
                <div className="text-xs font-mono text-white/50">Issued: {modalCert.date}</div>
              </div>

              {modalCert.highlight && (
                <div className="p-3.5 rounded-xl border border-white/10 bg-white/[0.02] text-xs text-white/80 leading-relaxed">
                  {modalCert.highlight}
                </div>
              )}

              <div className="space-y-2">
                <div className="text-xs font-mono text-white/40 uppercase tracking-wider">
                  Verified Skills Demonstrated:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {modalCert.skills.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/[0.04] border border-white/10 text-white/80"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs font-mono text-white/40">ID: {modalCert.badgeCode}</span>
                <a
                  href={modalCert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                >
                  <span>Verify on Issuer Host</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Down Indicator to Chapter 08 */}
        <div className="flex justify-center pt-4">
          <button
            onClick={() => {
              soundFx.playClick();
              goToChapter("chapter-08");
            }}
            className="flex flex-col items-center gap-1 text-white/30 hover:text-white/70 transition-colors group cursor-pointer"
            aria-label="Scroll to Chapter 08"
          >
            <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase group-hover:text-cyan-300">
              08 Let&apos;s Build
            </span>
            <ArrowDown className="w-4 h-4 text-cyan-400 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
}
