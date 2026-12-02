import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Github, Cpu, Layers, Sparkles, CheckCircle2, TrendingUp } from "lucide-react";

export const CaseStudyModal = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const { caseStudy } = project;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 md:p-10">
        
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-xl transition-all"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-slate-900/95 border border-cyan-500/30 rounded-3xl shadow-[0_0_60px_rgba(6,182,212,0.25)] overflow-hidden flex flex-col z-10"
        >
          {/* Top glowing edge */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500" />

          {/* Modal Header */}
          <div className="p-6 md:p-8 border-b border-white/10 flex items-start justify-between gap-4 bg-slate-950/40">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300">
                  CASE STUDY // {project.category.toUpperCase()}
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                {project.title}
              </h2>
              <p className="text-sm md:text-base text-gray-400 font-light mt-1">
                {project.subtitle}
              </p>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Close Case Study"
              className="p-2.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/15 text-gray-400 hover:text-white transition-all hover:scale-110 shrink-0"
            >
              <X size={20} />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="overflow-y-auto p-6 md:p-8 space-y-8 custom-scrollbar">
            
            {/* Banner Image */}
            <div className="relative w-full h-60 sm:h-80 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
            </div>

            {/* Metrics Grid */}
            {caseStudy?.metrics && (
              <div className="grid grid-cols-3 gap-4">
                {caseStudy.metrics.map((metric, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl border border-cyan-500/20 bg-cyan-950/20 text-center backdrop-blur-sm"
                  >
                    <div className="text-xl md:text-2xl font-extrabold text-cyan-300 font-mono">
                      {metric.value}
                    </div>
                    <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider font-mono">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Overview */}
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-3">
                <Sparkles size={18} className="text-cyan-400" />
                Project Overview
              </h3>
              <p className="text-gray-300 text-base leading-relaxed font-light">
                {caseStudy?.overview || project.description}
              </p>
            </div>

            {/* The Challenge */}
            {caseStudy?.challenge && (
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-3">
                  <Cpu size={18} className="text-purple-400" />
                  Engineering Challenge
                </h3>
                <p className="text-gray-300 text-base leading-relaxed font-light">
                  {caseStudy.challenge}
                </p>
              </div>
            )}

            {/* Architecture */}
            {caseStudy?.architecture && (
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-3">
                  <Layers size={18} className="text-blue-400" />
                  System Architecture & Tech Stack
                </h3>
                <p className="text-gray-300 text-base leading-relaxed font-light mb-4">
                  {caseStudy.architecture}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-cyan-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Key Features */}
            {caseStudy?.keyFeatures && (
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
                  <CheckCircle2 size={18} className="text-emerald-400" />
                  Key Features & Solutions
                </h3>
                <ul className="space-y-2.5">
                  {caseStudy.keyFeatures.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-gray-300 text-sm md:text-base">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

          </div>

          {/* Modal Footer CTAs */}
          <div className="p-6 border-t border-white/10 bg-slate-950/60 flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-gray-500 font-mono">
              Press ESC or click outside to dismiss
            </div>

            <div className="flex items-center gap-3">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl border border-white/15 bg-white/5 text-gray-200 font-medium text-sm hover:bg-white/15 transition-all flex items-center gap-2"
                >
                  <Github size={16} />
                  <span>Source Code</span>
                </a>
              )}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-sm shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:scale-105 transition-all flex items-center gap-2"
                >
                  <span>Launch Live</span>
                  <ExternalLink size={16} />
                </a>
              )}
            </div>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
