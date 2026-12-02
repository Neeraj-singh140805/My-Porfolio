"use client";

import React from "react";
import { Award, Compass, ExternalLink, FileBadge2, Trophy } from "lucide-react";
import { Certificate, CERTIFICATES_DATA } from "@/data/portfolioData";

export type AchievementGalleryFilter =
  | "all"
  | "certification"
  | "hackathon"
  | "extracurricular";

interface AchievementsGalleryViewProps {
  selectedCategory: AchievementGalleryFilter;
  onSelectCategory: (cat: AchievementGalleryFilter) => void;
  onButtonClickSound?: () => void;
}

function CredentialAction({
  item,
  onButtonClickSound,
}: {
  item: Certificate;
  onButtonClickSound?: () => void;
}) {
  if (item.verificationUrl) {
    return (
      <div className="pt-2">
        <a
          href={item.verificationUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => onButtonClickSound?.()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#E1E4E8] to-[#FFFFFF] text-[#050505] font-mono text-[12px] font-bold uppercase tracking-wider hover:brightness-105 transition-all"
        >
          <span>VERIFY CREDENTIAL</span>
          <ExternalLink className="w-3.5 h-3.5 text-[#050505]" />
        </a>
      </div>
    );
  }

  if (item.credentialNote) {
    return (
      <div className="pt-2">
        <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#050505]/80 border border-[#454A50]/70 font-mono text-[12px] text-[#AEB4BC]">
          {item.credentialNote}
        </span>
      </div>
    );
  }

  return null;
}

export function AchievementsGalleryView({
  selectedCategory,
  onSelectCategory,
  onButtonClickSound,
}: AchievementsGalleryViewProps) {
  const certifications = CERTIFICATES_DATA.filter(
    (c) => c.category === "certification"
  );
  const awards = CERTIFICATES_DATA.filter((c) => c.category === "hackathon");
  const centerpieceAward = awards.find(
    (a) => a.id === "hacktoberfest-2026-vajra"
  );
  const otherAwards = awards.filter(
    (a) => a.id !== "hacktoberfest-2026-vajra"
  );
  const extracurriculars = CERTIFICATES_DATA.filter(
    (c) => c.category === "extracurricular"
  );
  const milestones = CERTIFICATES_DATA.filter(
    (c) => c.category === "milestone"
  );

  const showCertifications =
    selectedCategory === "all" || selectedCategory === "certification";
  const showAwards =
    selectedCategory === "all" || selectedCategory === "hackathon";
  const showExtracurriculars =
    selectedCategory === "all" || selectedCategory === "extracurricular";

  return (
    <div className="space-y-12">
      {/* Exhibition Wing Selector Bar */}
      <div className="space-y-3 border-t border-[#454A50]/50 pt-6">
        <div className="text-[12px] font-mono text-[#AEB4BC] uppercase tracking-[0.2em]">
          EXHIBITION WINGS // CURATED ARCHIVE
        </div>
        <div
          role="tablist"
          aria-label="Achievement Exhibition Wings"
          className="flex flex-wrap gap-2.5"
        >
          {[
            { id: "all" as const, label: "ALL EXHIBITS" },
            { id: "certification" as const, label: "01 // CERTIFICATIONS (4)" },
            {
              id: "hackathon" as const,
              label: `02 // ACHIEVEMENTS & AWARDS (${awards.length})`,
            },
            {
              id: "extracurricular" as const,
              label: `03 // EXTRACURRICULAR (${extracurriculars.length})`,
            },
          ].map((tab) => {
            const isSelected = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  onButtonClickSound?.();
                  onSelectCategory(tab.id);
                }}
                className={`px-4 py-2 rounded-full text-[12px] sm:text-[13px] font-mono uppercase tracking-wider transition-colors duration-200 motion-reduce:transition-none border ${
                  isSelected
                    ? "bg-[#E1E4E8] text-[#050505] border-[#FFFFFF] font-bold shadow-[0_6px_18px_rgba(225,228,232,0.16)]"
                    : "bg-[#17191D] text-[#AEB4BC] hover:text-white border-[#454A50]/65 hover:border-[#AEB4BC]/70"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ========================================================= */}
      {/* WING 01 — CERTIFICATIONS                                  */}
      {/* ========================================================= */}
      {showCertifications && (
        <section aria-label="Certifications" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#454A50]/50 pb-4">
            <div className="space-y-1">
              <span className="text-[12px] font-mono uppercase tracking-[0.22em] text-[#AEB4BC] flex items-center gap-2">
                <FileBadge2 className="w-4 h-4 text-[#E1E4E8]" />
                <span>01 // ACCREDITED CREDENTIALS</span>
              </span>
              <h3 className="text-[22px] sm:text-[26px] font-bold font-sans text-[#FFFFFF] tracking-tight">
                Certifications
              </h3>
            </div>
            <span className="text-[12px] font-mono text-[#AEB4BC]">
              4 Curated Exhibits
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.map((cert, idx) => (
              <article
                key={cert.id}
                className="rounded-2xl bg-[#17191D]/75 border border-[#454A50]/65 hover:border-[#E1E4E8]/55 transition-colors duration-200 motion-reduce:transition-none p-6 sm:p-7 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#AEB4BC]">
                      EXHIBIT 0{idx + 1} • CREDENTIAL
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#050505]/85 border border-[#454A50]/80 text-[11px] font-mono text-[#E1E4E8] shrink-0">
                      {cert.date}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-[20px] sm:text-[22px] font-bold font-sans text-[#FFFFFF] leading-snug tracking-tight">
                      {cert.title}
                    </h4>
                    <div className="text-[13px] sm:text-[14px] font-mono text-[#AEB4BC]">
                      Issuer: {cert.issuer}
                    </div>
                  </div>

                  <div className="h-px w-full bg-gradient-to-r from-[#454A50]/85 via-[#454A50]/35 to-transparent" />

                  {cert.description && (
                    <p className="text-[15px] sm:text-[16px] text-[#E1E4E8] font-sans font-light leading-[1.65]">
                      {cert.description}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-lg bg-[#050505]/85 border border-[#454A50]/65 text-[12px] font-mono text-[#AEB4BC]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <CredentialAction
                  item={cert}
                  onButtonClickSound={onButtonClickSound}
                />
              </article>
            ))}
          </div>
        </section>
      )}

      {/* ========================================================= */}
      {/* WING 02 — ACHIEVEMENTS & AWARDS (PROMINENT CENTERPIECE)   */}
      {/* ========================================================= */}
      {showAwards && (
        <section aria-label="Achievements and Awards" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#454A50]/50 pb-4">
            <div className="space-y-1">
              <span className="text-[12px] font-mono uppercase tracking-[0.22em] text-[#AEB4BC] flex items-center gap-2">
                <Trophy className="w-4 h-4 text-[#FFFFFF]" />
                <span>02 // HONORS &amp; COMPETITIVE DISTINCTIONS</span>
              </span>
              <h3 className="text-[22px] sm:text-[26px] font-bold font-sans text-[#FFFFFF] tracking-tight">
                Achievements &amp; Awards
              </h3>
            </div>
          </div>

          {/* Centerpiece Award Presentation: 3rd Place — Hacktoberfest 2026 Hack Day */}
          {centerpieceAward && (
            <article className="relative rounded-3xl border border-[#E1E4E8]/55 bg-gradient-to-br from-[#17191D] via-[#0B0C0E] to-[#050505] p-6 sm:p-9 space-y-6 shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
                <div className="space-y-3 max-w-3xl">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E1E4E8] text-[#050505] font-mono text-[11px] font-bold uppercase tracking-[0.2em]">
                    <Trophy className="w-3.5 h-3.5" />
                    <span>FEATURED AWARD CENTERPIECE</span>
                  </div>

                  <h4 className="text-[26px] sm:text-[34px] font-black font-sans text-[#FFFFFF] leading-[1.1] tracking-tight">
                    {centerpieceAward.title}
                  </h4>

                  {centerpieceAward.projectName && (
                    <div className="text-[14px] sm:text-[16px] font-mono text-[#E1E4E8]">
                      Project: {centerpieceAward.projectName}
                    </div>
                  )}
                </div>

                <div className="px-4 py-2.5 rounded-2xl bg-[#050505]/85 border border-[#E1E4E8]/40 text-left lg:text-right shrink-0">
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#AEB4BC]">
                    ACHIEVEMENT
                  </div>
                  <div className="text-[18px] sm:text-[20px] font-mono font-bold text-[#FFFFFF]">
                    {centerpieceAward.achievementRank || "Third Place"}
                  </div>
                </div>
              </div>

              <div className="h-px w-full bg-gradient-to-r from-[#E1E4E8]/45 via-[#454A50]/45 to-transparent" />

              {centerpieceAward.description && (
                <p className="text-[16px] sm:text-[18px] text-[#E1E4E8] font-sans font-light leading-[1.68] max-w-4xl">
                  {centerpieceAward.description}
                </p>
              )}

              {/* Structured Award Plaques */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                <div className="p-4 rounded-xl bg-[#050505]/85 border border-[#454A50]/75 space-y-1">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#AEB4BC]">
                    Achievement
                  </div>
                  <div className="text-[16px] sm:text-[17px] font-mono font-bold text-[#FFFFFF]">
                    {centerpieceAward.achievementRank}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#050505]/85 border border-[#454A50]/75 space-y-1">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#AEB4BC]">
                    Team
                  </div>
                  <div className="text-[16px] sm:text-[17px] font-mono font-bold text-[#FFFFFF]">
                    Team {centerpieceAward.teamName}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#050505]/85 border border-[#454A50]/75 space-y-1">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#AEB4BC]">
                    Prize Recognition
                  </div>
                  <div className="text-[16px] sm:text-[17px] font-mono font-bold text-[#FFFFFF]">
                    {centerpieceAward.prizeLabel}
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* Other Verified Competition Entries */}
          {otherAwards.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {otherAwards.map((award) => (
                <article
                  key={award.id}
                  className="rounded-2xl bg-[#17191D]/70 border border-[#454A50]/65 hover:border-[#E1E4E8]/55 transition-colors duration-200 motion-reduce:transition-none p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#AEB4BC]">
                        HACKATHON ARCHIVE
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#050505]/85 border border-[#454A50]/80 text-[11px] font-mono text-[#E1E4E8] shrink-0">
                        {award.date}
                      </span>
                    </div>
                    <h4 className="text-[20px] font-bold font-sans text-[#FFFFFF] leading-snug">
                      {award.title}
                    </h4>
                    <div className="text-[13px] sm:text-[14px] font-mono text-[#AEB4BC]">
                      {award.issuer}
                    </div>
                    {award.description && (
                      <p className="text-[15px] sm:text-[16px] text-[#E1E4E8] font-sans font-light leading-[1.65]">
                        {award.description}
                      </p>
                    )}
                  </div>
                  <CredentialAction
                    item={award}
                    onButtonClickSound={onButtonClickSound}
                  />
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* ========================================================= */}
      {/* WING 03 — EXTRACURRICULAR ACTIVITIES & INITIATIVES        */}
      {/* ========================================================= */}
      {showExtracurriculars && (
        <section
          aria-label="Extracurricular Activities and Initiatives"
          className="space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#454A50]/50 pb-4">
            <div className="space-y-1">
              <span className="text-[12px] font-mono uppercase tracking-[0.22em] text-[#AEB4BC] flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#E1E4E8]" />
                <span>03 // INITIATIVES &amp; SHOWCASES</span>
              </span>
              <h3 className="text-[22px] sm:text-[26px] font-bold font-sans text-[#FFFFFF] tracking-tight">
                Extracurricular Activities &amp; Initiatives
              </h3>
            </div>
            <span className="text-[12px] font-mono text-[#AEB4BC]">
              {extracurriculars.length} Initiatives
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {extracurriculars.map((item, idx) => (
              <article
                key={item.id}
                className="rounded-2xl bg-[#17191D]/75 border border-[#454A50]/65 hover:border-[#E1E4E8]/55 transition-colors duration-200 motion-reduce:transition-none p-6 sm:p-7 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#AEB4BC]">
                      INITIATIVE 0{idx + 1}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#050505]/85 border border-[#454A50]/80 text-[11px] font-mono text-[#E1E4E8] shrink-0">
                      {item.date}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-[20px] sm:text-[22px] font-bold font-sans text-[#FFFFFF] leading-snug tracking-tight">
                      {item.title}
                    </h4>
                    <div className="text-[13px] sm:text-[14px] font-mono text-[#AEB4BC]">
                      {item.issuer}
                    </div>
                  </div>

                  <div className="h-px w-full bg-gradient-to-r from-[#454A50]/85 via-[#454A50]/35 to-transparent" />

                  {item.description && (
                    <p className="text-[15px] sm:text-[16px] text-[#E1E4E8] font-sans font-light leading-[1.65]">
                      {item.description}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-lg bg-[#050505]/85 border border-[#454A50]/65 text-[12px] font-mono text-[#AEB4BC]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <CredentialAction
                  item={item}
                  onButtonClickSound={onButtonClickSound}
                />
              </article>
            ))}
          </div>
        </section>
      )}

      {/* ========================================================= */}
      {/* VERIFIED TECHNICAL BENCHMARKS (PRESERVED ARCHIVE)         */}
      {/* ========================================================= */}
      {selectedCategory === "all" && milestones.length > 0 && (
        <section
          aria-label="Verified Technical Benchmarks"
          className="space-y-5 border-t border-[#454A50]/50 pt-8"
        >
          <div className="text-[12px] font-mono text-[#AEB4BC] uppercase tracking-[0.2em] flex items-center gap-2">
            <Award className="w-4 h-4 text-[#E1E4E8]" />
            <span>VERIFIED CODING &amp; ENGINEERING BENCHMARKS</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {milestones.map((m) => (
              <article
                key={m.id}
                className="rounded-2xl bg-[#17191D]/60 border border-[#454A50]/60 p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="text-[19px] sm:text-[21px] font-bold font-sans text-[#FFFFFF] leading-snug">
                      {m.title}
                    </h4>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#050505]/85 border border-[#454A50]/75 text-[11px] font-mono text-[#AEB4BC] shrink-0">
                      {m.date}
                    </span>
                  </div>
                  {m.description && (
                    <p className="text-[15px] text-[#E1E4E8] font-sans font-light leading-relaxed">
                      {m.description}
                    </p>
                  )}
                </div>

                {m.verificationUrl && (
                  <div>
                    <a
                      href={m.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => onButtonClickSound?.()}
                      className="inline-flex items-center gap-2 text-[13px] font-mono text-[#FFFFFF] hover:underline"
                    >
                      <span>Inspect Profile / Record</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#AEB4BC]" />
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
