import { motion } from "framer-motion";
import { Github, Linkedin, Code, Download, Mail, ArrowRight, Sparkles, Terminal } from "lucide-react";
import { TiltCard } from "../TiltCard";
import { Hero3DScene } from "../Hero3DScene";

export const Home = () => {
  const textVariants = {
    hidden: { opacity: 0, y: 20, filter: "blur(8px)" },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.1,
        duration: 0.7,
        ease: [0.25, 1, 0.5, 1],
      },
    }),
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative px-6 md:px-12 pt-24 pb-12 overflow-hidden"
    >
      {/* Subtle background ambient lighting */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-cyan-500/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="flex flex-col lg:flex-row items-center justify-between gap-10 max-w-7xl mx-auto w-full relative z-10">
        
        {/* Left Column: Hero Text & CTAs */}
        <div className="lg:w-7/12 flex flex-col justify-center">
          <motion.div initial="hidden" animate="visible" className="flex flex-col">
            
            {/* Status Badge */}
            <motion.div custom={1} variants={textVariants} className="mb-4 inline-flex items-center">
              <span className="inline-flex items-center gap-2 text-cyan-400 font-mono tracking-widest text-xs uppercase px-3.5 py-1.5 border border-cyan-500/30 rounded-full bg-cyan-950/30 backdrop-blur-md shadow-[0_0_15px_rgba(6,182,212,0.15)]">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping inline-block" />
                <span>AI & FULL-STACK SYSTEMS</span>
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              custom={2}
              variants={textVariants}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold mb-3 tracking-tight leading-[1.1]"
            >
              Hi, I'm{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-cyan-400 text-glow">
                Neeraj Singh
              </span>
            </motion.h1>

            {/* Role / Subtitle */}
            <motion.div custom={3} variants={textVariants} className="mb-4">
              <p className="text-base sm:text-lg md:text-xl font-semibold text-cyan-400 font-mono tracking-tight flex flex-wrap items-center gap-x-2">
                <span>AI & Computer Science Student</span>
                <span className="text-gray-600 hidden sm:inline">•</span>
                <span className="text-white">Full-Stack Developer</span>
                <span className="text-gray-600 hidden sm:inline">•</span>
                <span className="text-indigo-300">Data Analytics</span>
              </p>
            </motion.div>

            {/* Description */}
            <motion.p
              custom={4}
              variants={textVariants}
              className="text-gray-300 text-sm sm:text-base md:text-lg mb-6 leading-relaxed font-light max-w-2xl"
            >
              Passionate about engineering intelligent digital architectures, scalable web applications, and data-driven solutions. Experienced in building with React, Next.js, Python, Machine Learning models, and modern cloud technologies.
            </motion.p>

            {/* 3 Call-To-Action Buttons */}
            <motion.div custom={5} variants={textVariants} className="flex flex-wrap gap-3.5 mb-6">
              {/* CTA 1: View Projects */}
              <a
                href="#projects"
                className="group relative inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm md:text-base shadow-[0_0_25px_rgba(6,182,212,0.35)] transition-all duration-300 hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>View Projects</span>
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </a>

              {/* CTA 2: Download Resume */}
              <a
                href="/resume.pdf"
                download="Neeraj_Singh_Resume.pdf"
                className="group relative inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-cyan-500/40 bg-cyan-950/20 text-cyan-200 font-semibold text-sm md:text-base backdrop-blur-md transition-all duration-300 hover:bg-cyan-500/15 hover:border-cyan-400 hover:text-white hover:scale-[1.02] active:scale-[0.98]"
              >
                <Download size={17} className="transition-transform group-hover:-translate-y-0.5" />
                <span>Download Resume</span>
              </a>

              {/* CTA 3: Contact Me */}
              <a
                href="#contact"
                className="group relative inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/20 bg-white/5 text-gray-200 font-semibold text-sm md:text-base backdrop-blur-md transition-all duration-300 hover:bg-white/10 hover:border-white/40 hover:text-white hover:scale-[1.02] active:scale-[0.98]"
              >
                <Mail size={17} className="transition-transform group-hover:scale-110" />
                <span>Contact Me</span>
              </a>
            </motion.div>

            {/* Social Links & Indicators */}
            <motion.div custom={6} variants={textVariants} className="flex flex-wrap items-center gap-5 pt-2 border-t border-white/10">
              <span className="text-gray-400 font-mono text-xs uppercase tracking-widest flex items-center gap-1.5">
                <Terminal size={13} className="text-cyan-400" />
                Connect:
              </span>
              <a
                href="https://github.com/Neeraj-singh140805"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="text-gray-400 hover:text-white transition-all duration-300 hover:scale-110"
              >
                <Github size={19} />
              </a>
              <a
                href="https://www.linkedin.com/in/neeraj-singh-496205315/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="text-gray-400 hover:text-cyan-400 transition-all duration-300 hover:scale-110"
              >
                <Linkedin size={19} />
              </a>
              <a
                href="https://leetcode.com/u/NeerajSingh1/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-amber-400 transition-all duration-300 font-mono text-xs tracking-wider border border-white/10 px-2 py-0.5 rounded-md hover:border-amber-400/50"
              >
                [ LEETCODE ]
              </a>
            </motion.div>

          </motion.div>
        </div>

        {/* Right Column: Interactive 3D Scene + Holographic Avatar */}
        <div className="lg:w-5/12 flex flex-col items-center justify-center relative w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.92, filter: "blur(12px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.25, 1, 0.5, 1] }}
            className="relative w-full max-w-[460px] flex flex-col items-center"
          >
            {/* 3D Interactive Centerpiece Canvas */}
            <div className="relative w-full h-[320px] sm:h-[350px] rounded-3xl border border-cyan-500/20 bg-gradient-to-b from-blue-950/20 via-black/40 to-cyan-950/20 backdrop-blur-xl overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.15)] group">
              
              {/* Subtle top HUD status bar */}
              <div className="absolute top-3 left-4 right-4 z-20 flex items-center justify-between pointer-events-none text-[11px] font-mono text-cyan-400/80">
                <span className="flex items-center gap-1.5">
                  <Sparkles size={12} className="text-cyan-400 animate-spin" style={{ animationDuration: "8s" }} />
                  <span>3D NEURAL CORE // INTERACTIVE</span>
                </span>
                <span className="text-gray-500 text-[10px]">WEBGL_R3F</span>
              </div>

              {/* Live Three.js Canvas */}
              <Hero3DScene />

              {/* Bottom interaction hint */}
              <div className="absolute bottom-2.5 left-0 right-0 z-20 text-center pointer-events-none text-[11px] font-mono text-gray-400/70">
                Drag / Hover to rotate neural nodes
              </div>
            </div>

            {/* Holographic Avatar Card (Anchored seamlessly below the 3D core) */}
            <div className="w-full mt-3">
              <TiltCard className="w-full">
                <div className="relative flex items-center gap-3.5 p-3 rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Photo circle */}
                  <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-cyan-400/60 shadow-[0_0_15px_rgba(6,182,212,0.4)] shrink-0">
                    <img
                      src="WhatsApp Image 2025-12-26 at 12.20.24 copy.jpeg"
                      alt="Neeraj Singh"
                      className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        e.target.src = "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=2088&auto=format&fit=crop";
                      }}
                    />
                  </div>

                  {/* Profile highlights */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h2 className="text-sm font-bold text-white tracking-wide truncate">Neeraj Singh</h2>
                      <span className="flex items-center gap-1 text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-500/30">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        AVAILABLE
                      </span>
                    </div>
                    <p className="text-xs text-cyan-300 font-mono mt-0.5">CS & AI @ Bennett University</p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="text-[10px] bg-white/5 border border-white/10 px-2 py-0.5 rounded text-gray-300">Full-Stack</span>
                      <span className="text-[10px] bg-white/5 border border-white/10 px-2 py-0.5 rounded text-gray-300">AI / ML</span>
                      <span className="text-[10px] bg-white/5 border border-white/10 px-2 py-0.5 rounded text-gray-300">Analytics</span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>

          </motion.div>
        </div>

      </div>
    </section>
  );
};
