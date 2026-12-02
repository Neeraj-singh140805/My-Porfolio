# Neeraj Singh — Cinematic AI Engineer Portfolio

A world-class, Awwwards-level interactive portfolio and AI product experience engineered with **Next.js 14 App Router, TypeScript, React Three Fiber (Three.js), GSAP + ScrollTrigger, Lenis Smooth Scroll, and Vercel AI SDK**.

> **"FROM A SINGLE NEURON TO AN INTELLIGENT NETWORK"**  
> An evolving narrative following Neeraj Singh's growth as an AI Engineer — progressing from raw curiosity to mathematical foundations, real-world data science, machine learning models, and full-stack software systems.

---

## ⚡ Key Highlights & Signature Features

1. **Persistent 3D Neural World (`PersistentWorld.tsx` & `CinematicNeuralWorld.tsx`)**:
   - Single continuous WebGL canvas rendered behind the entire page — avoiding expensive canvas re-creations.
   - Dynamic 6-stage camera choreography synchronized with scroll progress (from a lone pulsing neuron to an expansive interconnected synapse galaxy, culminating in a warm golden convergence).
   - Cursor gravity, interactive synapse firing on project hover, performance-capped DPR `[1, 1.5]`, and automatic render pausing when the browser tab is hidden or backgrounded.

2. **Chapter Storytelling Architecture**:
   - **Chapter 00 // Initialization**: Cinematic terminal boot sequence with simulated weights loading and neural graph awakening.
   - **Chapter 01 // The Engineer**: Editorial typography, verified status pill, real portrait with orbital skill chips, and quick access to a 30-Second Recruiter Tour.
   - **Chapter 02 // The Spark**: Narrative personal journey paired with live viewport-triggered metrics (159+ LeetCode DSA, 17+ projects, 483+ hours coding, 2024–2028 B.Tech CS & AI at Newton School of Technology).
   - **Chapter 03 // The Toolkit**: Interactive SVG synapse constellation mapping 16 technical skills to real projects with real-time hover illumination.
   - **Chapter 04 // The Builds**: Pinned horizontal case-study track (desktop) and stacked cards (mobile) with deep-dive modals featuring native Recharts visualizations.
   - **Chapter 05 // The AI Lab**: Holographic control room featuring 4 working in-browser machine learning demos (Sentiment & Self-Attention, BPE Token Visualizer, MLP Loss Convergence, and Vector RAG Explorer).
   - **Chapter 06 // The Path**: Scroll-drawing SVG timeline tracing the engineering milestones from school foundation to AI specialization.
   - **Chapter 07 // Proof**: 3D Coverflow of verified certificates (IIT Roorkee Appnova Cognizance, Newton School AI Hackathon, Deloitte Australia Data Analytics Simulation, Internshala).
   - **Chapter 08 // Let's Build**: Warm gold convergence finale featuring a live IST clock (`UTC+5:30`), direct social channels, anti-spam honeypot contact form, and an "Ask AI to draft inquiry" auto-fill button.

3. **Neeraj.AI (RAG Knowledge Assistant)**:
   - Grounded retrieval-augmented generation engine operating over a curated JSON knowledge base (`data/knowledgeBase.ts`).
   - Zero-downtime offline fallback with real-time token streaming, keyword search, source citations, and automatic deep-scrolling to related chapters.
   - Seamless live cloud integration with `OPENAI_API_KEY` or `ANTHROPIC_API_KEY` when configured in `.env.local`.

4. **30-Second Recruiter Tour (`RecruiterTourModal.tsx`)**:
   - 4-slide executive carousel summarizing Zomato (45K+ records), NASA Exoplanets (5,000+ records), Harmonix, and Wellora with auto-play timers, pause/play, keyboard controls, and direct case study CTAs.

5. **Developer Micro-Interactions & Easter Eggs**:
   - **Command Palette (`Cmd+K`)**: Rapid keyboard search and jump navigation across all chapters, projects, and actions.
   - **Interactive Terminal Shell (`~` or `/`)**: Full UNIX-style CLI (`help`, `about`, `skills`, `projects`, `clear`, and `hire`).
   - **Celebratory Hire Trigger**: Running `hire` in the terminal or completing a contact submission unleashes multi-color confetti.
   - **Konami Code (`↑ ↑ ↓ ↓ ← → ← → B A`)**: Unlocks the Neural Hyperdrive easter egg with custom synthesized Web Audio sounds.

---

## 🛠️ Tech Stack & Libraries

- **Framework**: [Next.js 14.2+](https://nextjs.org/) (App Router, React Server Components & Client Components)
- **Language**: TypeScript (strict mode, fully typed interfaces)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with custom dark neural-lab theme and glassmorphic utility classes
- **3D Graphics**: [Three.js](https://threejs.org/) + [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber) + [@react-three/drei](https://github.com/pmndrs/drei)
- **Motion & Scroll**: [Framer Motion](https://www.framer.com/motion/), [GSAP](https://greensock.com/gsap/) + ScrollTrigger, [Lenis](https://github.com/darkroomengineering/lenis) smooth scrolling
- **Data Visualizations**: [Recharts](https://recharts.org/) (native client rendering for empirical case studies)
- **AI & RAG**: [Vercel AI SDK](https://sdk.vercel.ai/) with local semantic retriever fallback
- **Form Validation**: [Zod](https://zod.dev/) + [Resend](https://resend.com/) API integration
- **Audio & FX**: Web Audio API sound synthesizer, `canvas-confetti`

---

## 📂 Project Architecture

```
my-portfolio/
├── app/
│   ├── api/
│   │   ├── chat/route.ts            # Vercel AI SDK route + Grounded RAG + Local streaming fallback
│   │   └── contact/route.ts         # Zod validated form submission + Honeypot + Resend
│   ├── globals.css                  # Neural-lab design tokens, scrollbars, focus-visible styles
│   ├── layout.tsx                   # SEO Metadata, Viewport, OpenGraph, JSON-LD Schema
│   ├── page.tsx                     # Master assembly of Chapters 00 through 08
│   ├── robots.ts                    # Dynamic robots.txt
│   └── sitemap.ts                   # Dynamic XML sitemap
├── components/
│   ├── 3d/
│   │   ├── CinematicNeuralWorld.tsx # 6-stage procedural neural network & camera choreography
│   │   ├── PersistentWorld.tsx      # Persistent R3F canvas wrapper with WebGL detection
│   │   └── FallbackBackground.tsx   # Lightweight 2D canvas for mobile & reduced motion
│   ├── common/
│   │   ├── CommandPalette.tsx       # Cmd+K quick navigation modal
│   │   ├── CustomCursor.tsx         # Trailing glow cursor
│   │   ├── Navbar.tsx               # Floating pill navbar with reading progress & mode toggle
│   │   ├── RecruiterTourModal.tsx   # 30-second automated executive recruiter tour
│   │   ├── SmoothScrollProvider.tsx # Lenis smooth scroll synchronized with GSAP ticker
│   │   ├── SoundToggle.tsx          # Web Audio UI sound mute/unmute toggle
│   │   ├── TerminalEasterEgg.tsx    # Interactive terminal shell (` or / key)
│   │   └── ThemeToggle.tsx          # Theme switcher
│   └── sections/
│       ├── Chapter00Initialization.tsx # Single neuron awakening boot sequence
│       ├── Chapter01TheEngineer.tsx    # Hero section with editorial typography & orbit chips
│       ├── Chapter02TheSpark.tsx       # Narrative story & animated verified statistics
│       ├── Chapter03TheToolkit.tsx     # 2D/3D SVG interactive skill constellation
│       ├── Chapter04TheBuilds.tsx      # Pinned horizontal case study track & modal launcher
│       ├── Chapter05TheAILab.tsx       # 4 live in-browser machine learning playgrounds
│       ├── Chapter06ThePath.tsx        # Scroll-drawing SVG milestone chronology
│       ├── Chapter07Proof.tsx          # 3D credentials coverflow with verification links
│       ├── Chapter08LetsBuild.tsx      # Warm gold contact finale, live clock, AI inquiry drafter
│       ├── AskMyAI.tsx                 # Embedded RAG assistant with section auto-scrolling
│       ├── CaseStudyModal.tsx          # Deep-dive case study dialog with native Recharts
│       └── Footer.tsx                  # Clean footer with live deployment timestamp
├── data/
│   ├── portfolioData.ts             # Single source of truth for bio, stats, projects & certificates
│   ├── knowledgeBase.ts             # Verified knowledge documents for RAG retrieval
│   └── labDemos.ts                  # Configurations & presets for AI Lab playgrounds
└── lib/
    ├── chapterContext.tsx           # Global state tracking chapter index, scrollProgress & story mode
    ├── ragEngine.ts                 # TF-IDF semantic retrieval and citation engine
    ├── sounds.ts                    # Web Audio API synthesized sound generator
    └── utils.ts                     # Tailwind class merging utility
```

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js** v18.0.0 or higher (tested on Node v20 & v25)
- **npm**, **pnpm**, or **yarn**

### 2. Installation
```bash
git clone https://github.com/Neeraj-singh140805/my-portfolio.git
cd my-portfolio
npm install
```

### 3. Environment Variables (Optional)
The application includes a **zero-dependency offline RAG engine and demo contact receiver**, so it runs immediately without external API keys.

To enable live OpenAI/Anthropic responses and live email forwarding via Resend:
```bash
cp .env.example .env.local
```
Edit `.env.local`:
```env
# Optional: Live Cloud AI Model
OPENAI_API_KEY=sk-...
# or ANTHROPIC_API_KEY=sk-ant-...

# Optional: Live Contact Email Delivery
RESEND_API_KEY=re_...
CONTACT_RECEIVER_EMAIL=your-email@example.com
```

### 4. Running Locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Production Build
```bash
npm run build
npm run start
```

---

## 📊 Verified Data & Content Integrity

In strict accordance with professional engineering ethics:
- **No Invented Metrics**: All statistics are sourced from verifiable achievements:
  - **159+ DSA Problems** on [LeetCode](https://leetcode.com/u/NeerajSingh1/)
  - **45,000+ Records** analyzed in Zomato Delivery Data Science study
  - **5,000+ Records** evaluated in NASA Exoplanet Discovery research
  - **B.Tech CS & AI (2024–2028)** at Newton School of Technology, Rishihood University
- **Marked Placeholders**: Where models or datasets await empirical benchmarks, explicit tags are retained (e.g., `"TODO: add predictive regression R² score and model latency"`).
- **Verified Credentials**: Real certificate images hosted and verifiable for IIT Roorkee Appnova Cognizance 2026, Newton School AI Hackathon, Deloitte Australia Data Analytics Simulation, and Internshala.

---

## 🚢 Deploying to Vercel

1. Push your repository to GitHub:
   ```bash
   git add .
   git commit -m "feat: complete cinematic AI engineer portfolio"
   git push origin main
   ```
2. Import the repository into [Vercel](https://vercel.com/new).
3. (Optional) Set `OPENAI_API_KEY` and `RESEND_API_KEY` under Environment Variables.
4. Click **Deploy**. Vercel will build and deploy the Next.js App Router application with automatic global edge caching.

---

## 📄 License

MIT © [Neeraj Singh](https://github.com/Neeraj-singh140805)
