export interface ProjectMetric {
  label: string;
  value: string;
}

export interface CaseStudy {
  overview: string;
  problem: string;
  approach: string;
  architectureDiagram?: {
    nodes: Array<{ id: string; label: string; type: "client" | "server" | "database" | "model" | "pipeline" }>;
    connections: Array<{ from: string; to: string; label?: string }>;
  };
  keyLearnings: string[];
  metrics: ProjectMetric[];
  benchmarkPlaceholder?: string;
}

export type ProjectDiscipline = "software-development" | "data-analytics";

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: "AI-ML" | "Data" | "Full-Stack";
  discipline: ProjectDiscipline;
  badge: string;
  statusLabel?: string;
  isLatest?: boolean;
  isExperiment?: boolean;
  description: string;
  image?: string;
  tech: string[];
  skillsAssociated: string[];
  liveUrl?: string;
  githubUrl?: string;
  tableauUrl?: string;
  featured: boolean;
  caseStudy: CaseStudy;
  hasInteractiveChart?: boolean;
}

export interface SkillItem {
  id: string;
  name: string;
  category: "AI-ML" | "Data" | "Full-Stack" | "Core";
  description: string;
  howUsed: string;
  relatedSkillIds: string[];
  relatedProjectIds: string[];
  coords: [number, number]; // [x%, y%] on constellation canvas
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  verificationUrl?: string;
  credentialNote?: string;
  badgeCode: string;
  skills: string[];
  highlight?: string;
  achievementRank?: string;
  teamName?: string;
  prizeLabel?: string;
  projectName?: string;
  category: "certification" | "hackathon" | "extracurricular" | "milestone";
  description?: string;
}

export interface JourneyMilestone {
  year: string;
  title: string;
  organization: string;
  category: "education" | "hackathon" | "certificate" | "milestone";
  description: string;
  achievements: string[];
  active?: boolean;
}

export const PERSONAL_INFO = {
  name: "Neeraj Singh",
  headline: "AI Engineer | Machine Learning | Full-Stack | Data Analytics",
  rotatingHeadlines: [
    "learn and adapt from high-dimensional data",
    "reason with large language models and agents",
    "predict real-world operational bottlenecks",
    "ship scalable, end-to-end AI applications",
  ],
  bio: "AI Engineer and Computer Science undergraduate specializing in Machine Learning, predictive data systems, and high-performance full-stack architectures. Driven by building intelligent systems that move beyond proof-of-concepts into resilient, human-centered products.",
  shortBio: "AI Engineer studying Computer Science & Artificial Intelligence at Newton School of Technology, Rishihood University (2024–2028). Building intelligent web systems, deep learning workflows, and data intelligence pipelines.",
  degree: "B.Tech in Computer Science & Artificial Intelligence",
  university: "Newton School of Technology, Rishihood University",
  graduationYears: "2024 – 2028",
  status: "Open to Internships / AI Engineering Roles",
  location: "Sonipat / Delhi NCR, India",
  timezone: "Asia/Kolkata (IST • UTC+5:30)",
  email: "neeraj140805@gmail.com",
  socials: {
    github: "https://github.com/Neeraj-singh140805",
    linkedin: "https://www.linkedin.com/in/neeraj-singh-496205315/",
    leetcode: "https://leetcode.com/u/NeerajSingh1/",
    email: "mailto:neeraj140805@gmail.com",
  },
  stats: [
    { label: "DSA Problems Solved", value: 159, suffix: "+" },
    { label: "Projects Engineered", value: 17, suffix: "+" },
    { label: "Hours Coding & Modeling", value: 483, suffix: "+" },
    { label: "Academic Span", value: "2024-2028", suffix: "" },
  ],
  currentlyLearning: [
    { name: "Agentic Workflows (LangGraph & ADK)", status: "Active experimentation" },
    { name: "Fine-tuning Small LLMs with LoRA", status: "Hands-on projects" },
    { name: "Vector Databases & Hybrid RAG", status: "Production patterns" },
    { name: "PyTorch Deep Learning Architectures", status: "Coursework & research" },
  ],
};

export const SKILLS_DATA: SkillItem[] = [
  // AI & Machine Learning
  {
    id: "python",
    name: "Python",
    category: "AI-ML",
    description: "Core programming language for numerical analysis, machine learning pipelines, and backend scripting.",
    howUsed: "Engineered feature extraction scripts, statistical aggregations, and data pipelines using NumPy, Pandas, and Scikit-learn.",
    relatedSkillIds: ["machine-learning", "deep-learning", "nlp-tokenization"],
    relatedProjectIds: ["zomato-analytics", "exoplanet-discovery", "ai-sentiment-lab"],
    coords: [24, 32],
  },
  {
    id: "machine-learning",
    name: "Machine Learning",
    category: "AI-ML",
    description: "Supervised & unsupervised learning, classification, regression modeling, and empirical evaluation.",
    howUsed: "Developed predictive regression models on delivery delays and evaluated classifier metrics across observational astronomical datasets.",
    relatedSkillIds: ["python", "deep-learning", "data-analytics"],
    relatedProjectIds: ["zomato-analytics", "ai-sentiment-lab"],
    coords: [42, 22],
  },
  {
    id: "deep-learning",
    name: "Deep Learning & PyTorch",
    category: "AI-ML",
    description: "Multi-layer perceptrons, backpropagation dynamics, and loss function convergence.",
    howUsed: "Simulated cross-entropy loss convergence across multi-layer perceptron architectures and studied latent representations.",
    relatedSkillIds: ["machine-learning", "llms-rag", "embeddings"],
    relatedProjectIds: ["ai-sentiment-lab"],
    coords: [58, 20],
  },
  {
    id: "llms-rag",
    name: "LLMs & RAG Architectures",
    category: "AI-ML",
    description: "Retrieval-Augmented Generation, grounded citation synthesis, and context-window optimization.",
    howUsed: "Architected Neeraj.AI with semantic chunk retrieval and strict grounding guardrails to eradicate hallucination.",
    relatedSkillIds: ["embeddings", "python", "deep-learning"],
    relatedProjectIds: ["ai-rag-pdf"],
    coords: [74, 28],
  },
  {
    id: "embeddings",
    name: "Vector Embeddings & Search",
    category: "AI-ML",
    description: "High-dimensional vector representations, cosine distance thresholding, and semantic indexing.",
    howUsed: "Built vector search workflows matching incoming natural language queries against technical documentation chunks.",
    relatedSkillIds: ["llms-rag", "nlp-tokenization"],
    relatedProjectIds: ["ai-rag-pdf"],
    coords: [82, 45],
  },
  {
    id: "nlp-tokenization",
    name: "NLP & Tokenization",
    category: "AI-ML",
    description: "Subword Byte-Pair Encoding (BPE), vocabulary mapping, and sentiment attention scoring.",
    howUsed: "Designed in-browser token visualizer and emotional valence attention map displaying real-time confidence scores.",
    relatedSkillIds: ["python", "embeddings"],
    relatedProjectIds: ["ai-sentiment-lab"],
    coords: [36, 42],
  },

  // Data Intelligence
  {
    id: "tableau",
    name: "Tableau Multi-Dashboards",
    category: "Data",
    description: "Enterprise business intelligence, multi-tab executive dashboards, calculated fields, and parameter actions.",
    howUsed: "Crafted interactive dispatch optimization dashboards for 45K+ Zomato records and 5K+ NASA planetary observations.",
    relatedSkillIds: ["data-analytics", "excel-advanced"],
    relatedProjectIds: ["zomato-analytics", "exoplanet-discovery"],
    coords: [20, 65],
  },
  {
    id: "data-analytics",
    name: "Exploratory Data Analysis (EDA)",
    category: "Data",
    description: "Hypothesis testing, observational bias detection, data cleansing, and KPI reporting.",
    howUsed: "Identified Hot-Jupiter detection bias in early radial velocity telescopes and modeled congestion bottlenecks.",
    relatedSkillIds: ["tableau", "excel-advanced", "python"],
    relatedProjectIds: ["zomato-analytics", "exoplanet-discovery"],
    coords: [38, 62],
  },
  {
    id: "excel-advanced",
    name: "Advanced Excel & Power Query",
    category: "Data",
    description: "Complex ETL transformations, nested lookups, automated pivot summarization, and data auditing.",
    howUsed: "Processed heterogeneous operational logs, normalized astronomical measurement units, and prepared sanitized schemas.",
    relatedSkillIds: ["tableau", "data-analytics"],
    relatedProjectIds: ["zomato-analytics"],
    coords: [28, 80],
  },

  // Full-Stack Systems
  {
    id: "react-nextjs",
    name: "React & Next.js (App Router)",
    category: "Full-Stack",
    description: "Server components, reactive client state, dynamic streaming, and hardware-accelerated interfaces.",
    howUsed: "Built production web applications including Harmonix, Wellora, and this cinematic portfolio.",
    relatedSkillIds: ["node-express", "tailwind-css"],
    relatedProjectIds: ["harmonix-music", "wellora-fitness"],
    coords: [60, 68],
  },
  {
    id: "node-express",
    name: "Node.js & Express REST APIs",
    category: "Full-Stack",
    description: "RESTful routing, asynchronous controllers, JWT authentication, and middleware pipelines.",
    howUsed: "Constructed workout logging and streak tracking APIs for Wellora with sub-95ms response latency.",
    relatedSkillIds: ["mongodb", "react-nextjs"],
    relatedProjectIds: ["wellora-fitness"],
    coords: [76, 62],
  },
  {
    id: "mongodb",
    name: "MongoDB & Document Stores",
    category: "Full-Stack",
    description: "Mongoose schema modeling, document indexing, aggregation pipelines, and atomic updates.",
    howUsed: "Engineered database schemas for fitness streaks and exercise session records with index optimization.",
    relatedSkillIds: ["node-express"],
    relatedProjectIds: ["wellora-fitness"],
    coords: [88, 72],
  },
  {
    id: "firebase",
    name: "Firebase Cloud Services",
    category: "Full-Stack",
    description: "Realtime Firestore synchronization, security rules, and client-side offline persistence.",
    howUsed: "Synchronized user liked playlists and real-time audio queues in Harmonix with zero buffering friction.",
    relatedSkillIds: ["react-nextjs"],
    relatedProjectIds: ["harmonix-music"],
    coords: [50, 82],
  },
  {
    id: "tailwind-css",
    name: "Tailwind CSS & Design Systems",
    category: "Full-Stack",
    description: "Design tokens, dark 'neural-lab' color palettes, responsive layouts, and micro-interactions.",
    howUsed: "Engineered responsive glassmorphic interfaces, tactile magnetic interactions, and editorial typographic systems.",
    relatedSkillIds: ["react-nextjs"],
    relatedProjectIds: ["harmonix-music", "wellora-fitness"],
    coords: [68, 85],
  },

  // Core Engineering
  {
    id: "dsa",
    name: "DSA (Data Structures & Algorithms)",
    category: "Core",
    description: "Algorithmic problem-solving, asymptotic analysis, trees, graphs, and dynamic programming.",
    howUsed: "Solved 159+ LeetCode algorithmic challenges, cultivating deep intuition for computational optimization.",
    relatedSkillIds: ["python"],
    relatedProjectIds: [],
    coords: [14, 46],
  },
];

export const PROJECTS_DATA: Project[] = [
  // =========================================================
  // CATEGORY 01 — SOFTWARE DEVELOPMENT
  // =========================================================
  {
    id: "swar-music-collaboration",
    title: "SWAR — AI-Powered Music Collaboration Platform",
    tagline: "AI-powered music collaboration platform engineered as a full-stack software product",
    category: "Full-Stack",
    discipline: "software-development",
    badge: "Latest Software Product",
    statusLabel: "Live Demo",
    isLatest: true,
    description:
      "AI-powered music collaboration platform designed as a full-stack software product to bring collaborative workflows and AI-assisted creation together.",
    tech: ["Full-Stack Architecture", "AI Workflows", "Music Collaboration"],
    skillsAssociated: ["React & Next.js", "Node.js & Express", "Machine Learning"],
    liveUrl: "https://swar-gilt.vercel.app/",
    githubUrl: "https://github.com/Neeraj-singh140805/Swar",
    featured: true,
    caseStudy: {
      overview:
        "SWAR is my latest full-stack software engineering product: an AI-powered music collaboration platform built to unify collaborative music creation and AI-assisted workflows inside a cohesive product architecture.",
      problem:
        "Music creators and collaborators frequently work across fragmented tools for ideation, iterative audio sharing, and coordinated collaboration.",
      approach:
        "Designing and engineering a unified full-stack software product integrating AI-powered workflows into a structured collaborative music environment.",
      keyLearnings: [
        "Architecting a full-stack product foundation tailored for collaborative music workflows",
        "Designing AI-assisted collaboration capabilities without adding workflow friction",
        "Structuring modular product components ahead of staged public deployment",
      ],
      metrics: [
        { label: "Spotlight", value: "Latest Project" },
        { label: "Product Stage", value: "In Development" },
        { label: "Domain", value: "Full-Stack AI" },
      ],
    },
  },
  {
    id: "harmonix-music",
    title: "Harmonix — Responsive Music & Audio Platform",
    tagline: "Modern web audio player with real-time state sync, responsive playlist queues, and Firebase cloud persistence",
    category: "Full-Stack",
    discipline: "software-development",
    badge: "Full-Stack Web",
    statusLabel: "Deployed",
    description: "Engineered a full-featured audio streaming web application featuring custom playback controls, dynamic audio queues, synchronized scrubbing, and cloud-synced user playlists.",
    image: "/projects/harmonix.png",
    tech: ["React", "Context API", "Tailwind CSS", "Firebase", "Web Audio API"],
    skillsAssociated: ["React & Next.js", "Tailwind CSS", "Firebase"],
    liveUrl: "https://harmonix-psi.vercel.app/",
    githubUrl: "https://github.com/Neeraj-singh140805/Harmonix",
    featured: true,
    caseStudy: {
      overview: "Harmonix was built to solve the frustration of choppy web audio controls, audio state desynchronization during route transitions, and sluggish playlist manipulation on mobile browsers.",
      problem: "Building a snappy client-side audio player that sustains 60 FPS scrubber animations without causing audio buffer underruns or unneeded React re-renders.",
      approach: "Decoupled audio controller logic into a custom Web Audio API hook, stored persistent playback state in React Context API, and integrated Firebase Firestore for lightning-fast user track favorites.",
      architectureDiagram: {
        nodes: [
          { id: "ui", label: "React Glassmorphic UI (Tailwind)", type: "client" },
          { id: "audio", label: "HTML5 / Web Audio Controller Hook", type: "client" },
          { id: "state", label: "Global Context State Manager", type: "server" },
          { id: "cloud", label: "Firebase Realtime DB & Auth", type: "database" },
        ],
        connections: [
          { from: "ui", to: "state", label: "User Action" },
          { from: "state", to: "audio", label: "Buffer Dispatch" },
          { from: "state", to: "cloud", label: "Sync Playlist" },
        ],
      },
      keyLearnings: [
        "Separating render state from audio buffer clocks avoids micro-stutters during scrubber scrubbing",
        "Firebase Firestore optimistic local cache provides immediate feedback when favoriting tracks",
        "Responsive glassmorphic design requires hardware-accelerated CSS properties to maintain 60 FPS",
      ],
      metrics: [
        { label: "Playback Latency", value: "< 120ms" },
        { label: "Lighthouse Performance", value: "96 / 100" },
        { label: "Frame Rate", value: "60 FPS" },
      ],
      benchmarkPlaceholder: "TODO: add audio streaming bitrate optimization benchmark",
    },
  },
  {
    id: "wellora-fitness",
    title: "Wellora — Full-Stack Fitness & Habit Tracker",
    tagline: "End-to-end workout logging, streak analytics, and secure JWT-authenticated health management",
    category: "Full-Stack",
    discipline: "software-development",
    badge: "Full-Stack MERN",
    statusLabel: "Deployed",
    description: "Designed and engineered a full-stack health companion application helping users track structured workouts, maintain daily habit streaks, and visualize body metrics over time.",
    image: "/projects/wellora.png",
    tech: ["React", "Express.js", "MongoDB", "Node.js", "Tailwind CSS", "JWT"],
    skillsAssociated: ["React & Next.js", "Node.js & Express", "MongoDB", "Tailwind CSS"],
    liveUrl: "https://wellora-pi.vercel.app/",
    githubUrl: "https://github.com/Neeraj-singh140805/Wellora",
    featured: true,
    caseStudy: {
      overview: "Wellora delivers a lightweight, reliable habit and workout tracking suite designed to keep users accountable with instant data feedback loops and zero clutter.",
      problem: "Users often abandon fitness tracking when logging a set takes more than 10 seconds or when slow database calls cause friction in gyms with poor mobile coverage.",
      approach: "Engineered a high-performance Express/Node REST backend coupled with MongoDB schemas for workout logs, user profiles, and streak analytics, with secure bcrypt and JWT authentication.",
      architectureDiagram: {
        nodes: [
          { id: "react", label: "React Frontend & Habit Dashboard", type: "client" },
          { id: "express", label: "Node.js / Express REST API", type: "server" },
          { id: "auth", label: "JWT & Bcrypt Security Middleware", type: "server" },
          { id: "mongo", label: "MongoDB Atlas Document Store", type: "database" },
        ],
        connections: [
          { from: "react", to: "auth", label: "Bearer Token" },
          { from: "auth", to: "express", label: "Authorized" },
          { from: "express", to: "mongo", label: "Mongoose Query" },
        ],
      },
      keyLearnings: [
        "Indexing MongoDB user_id fields reduced workout log aggregation queries by ~65%",
        "Atomic update operations prevent race conditions when updating multi-day consecutive streaks",
        "JWT token expiration policies with clean logout states are crucial for health privacy",
      ],
      metrics: [
        { label: "API Response Time", value: "< 95ms" },
        { label: "Client Sync", value: "100% Realtime" },
        { label: "Security", value: "JWT + Bcrypt" },
      ],
      benchmarkPlaceholder: "TODO: add database query throughput benchmark under concurrent load",
    },
  },
  // Preserved Interactive AI Lab Experiments within Software Development
  {
    id: "ai-sentiment-lab",
    title: "AI Sentiment & Intent Classifier [Lab Demo]",
    tagline: "In-browser neural inference simulating real-time sentiment analysis, token scoring, and confidence intervals",
    category: "AI-ML",
    discipline: "software-development",
    badge: "Interactive Experiment",
    statusLabel: "Lab Demo",
    isExperiment: true,
    description: "An interactive in-browser NLP demo analyzing text sentiment, emotion weights, and sentiment polarity with real-time confidence scores and attention weight visualization.",
    image: "/projects/future_work.png",
    tech: ["Python / NLP Concepts", "TypeScript", "Linear Inference", "Token Scoring"],
    skillsAssociated: ["Machine Learning", "Python", "Data Science & NLP"],
    featured: false,
    caseStudy: {
      overview: "Created as an interactive demonstration of modern transformer classification pipelines, visualizing how tokens receive emotional valence weights and classification probabilities.",
      problem: "Text classification is often presented as a black box without intuitive visualization of how words influence output logits.",
      approach: "Implemented a live client-side heuristic tokenizer and attention-weight visualizer, with planned API hooks for fine-tuned DistilBERT / HuggingFace endpoints.",
      keyLearnings: [
        "Visualizing token attention maps drastically improves user trust in model reasoning",
        "Client-side inference fallbacks allow zero-downtime demos even when backend endpoints are sleeping",
      ],
      metrics: [
        { label: "Inference Latency (Browser)", value: "< 15ms" },
        { label: "Model Hook", value: "DistilBERT API Ready" },
      ],
      benchmarkPlaceholder: "TODO: add fine-tuned DistilBERT F1-score on custom customer feedback dataset",
    },
  },
  {
    id: "ai-rag-pdf",
    title: "RAG Document Assistant Pipeline [Lab Demo]",
    tagline: "Vector search & hybrid retrieval architecture for query answering over technical documentation",
    category: "AI-ML",
    discipline: "software-development",
    badge: "Interactive Experiment",
    statusLabel: "Lab Demo",
    isExperiment: true,
    description: "An architectural prototype demonstrating chunking strategies, vector embeddings, cosine similarity ranking, and grounded generation with citation tracing.",
    image: "/projects/future_work.png",
    tech: ["Vector Embeddings", "Cosine Similarity", "TypeScript", "RAG Architecture"],
    skillsAssociated: ["LLMs & RAG", "Python", "Machine Learning"],
    featured: false,
    caseStudy: {
      overview: "Technical blueprint and interactive simulation of an enterprise retrieval-augmented generation engine designed to eradicate hallucination through strict source grounding.",
      problem: "Standard generative LLMs hallucinate non-existent parameters when asked domain-specific queries without citation verification.",
      approach: "Designed a multi-stage retrieval pipeline: Recursive text chunking -> Semantic Embedding -> Cosine Similarity thresholding -> Context Augmented Prompting -> Output Citations.",
      keyLearnings: [
        "Small overlap chunking (15% stride) preserves semantic context across paragraph boundaries",
        "Cosine similarity threshold filtering eliminates false-positive context injection",
      ],
      metrics: [
        { label: "Retrieval Architecture", value: "Hybrid Vector + BM25" },
        { label: "Citation Traceability", value: "100% Grounded" },
      ],
      benchmarkPlaceholder: "TODO: add RAG recall@5 and answer faithfulness evaluation metrics",
    },
  },

  // =========================================================
  // CATEGORY 02 — DATA ANALYTICS
  // =========================================================
  {
    id: "zomato-analytics",
    title: "Zomato Delivery Operations & Congestion Analytics",
    tagline: "45K+ delivery records analyzed to diagnose weather, congestion, and multi-order bottlenecks",
    category: "Data",
    discipline: "data-analytics",
    badge: "Big Data & BI",
    description: "In-depth operational data science study analyzing 45,000+ real delivery logs. Pinpointed severe weather and road density bottlenecks that drive delivery times from ~26 minutes up to ~47 minutes, informing logistics dispatch optimization.",
    image: "/projects/zomato.png",
    tech: ["Tableau", "Excel", "Data Analytics", "Statistical Modeling", "KPI Dashboards"],
    skillsAssociated: ["Tableau", "Excel Advanced", "Data Analytics", "Python"],
    tableauUrl: "https://public.tableau.com/app/profile/neeraj.singh1868/viz/Capstone2Dashboard_17769517459070/Dashboard4?publish=yes",
    featured: true,
    hasInteractiveChart: true,
    caseStudy: {
      overview: "Urban on-demand delivery models live or die by 5-minute margins. This study dissected 45,000+ food delivery trips across metropolitan delivery hubs to mathematically evaluate the sensitivity of delivery SLAs to rain, fog, and peak congestion.",
      problem: "Logistics coordinators lacked a unified quantitative model to explain why standard 26-minute dispatch schedules collapsed to 45+ minutes during adverse weather and multi-delivery batching.",
      approach: "Engineered cleaned data pipelines from raw transactional logs in Excel, computed variance across traffic tiers (Low, Medium, High, Jam), and developed interactive Tableau dashboards with parameter-driven delivery time forecasting.",
      architectureDiagram: {
        nodes: [
          { id: "raw", label: "45K+ Delivery Records", type: "pipeline" },
          { id: "clean", label: "Feature Engineering & Anomaly Cleaning", type: "pipeline" },
          { id: "kpi", label: "Operational KPI Engine (~26m SLA, 4.63 Rating)", type: "server" },
          { id: "viz", label: "Tableau Multi-Variable Dashboard", type: "client" },
        ],
        connections: [
          { from: "raw", to: "clean", label: "ETL" },
          { from: "clean", to: "kpi", label: "Aggregation" },
          { from: "kpi", to: "viz", label: "Interactive Filter" },
        ],
      },
      keyLearnings: [
        "Adverse weather conditions (Stormy, Fog) increase delivery latency non-linearly by +35% to +48%",
        "Multi-order delivery batches experience exponential delay queues when road congestion index is High",
        "Customer rating correlates strongly (r = -0.68) with delivery latency surpassing 35 minutes",
      ],
      metrics: [
        { label: "Records Analyzed", value: "45,000+" },
        { label: "Baseline Delivery Time", value: "~26 min" },
        { label: "Customer Rating", value: "4.63 / 5" },
        { label: "Peak Delay Metric", value: "~47 min" },
      ],
      benchmarkPlaceholder: "TODO: add predictive regression R² score and model latency",
    },
  },
  {
    id: "exoplanet-discovery",
    title: "NASA Exoplanet Discovery & Observational Bias Study",
    tagline: "5,000+ NASA archive records analyzed to expose observational bias in planetary detection methods",
    category: "Data",
    discipline: "data-analytics",
    badge: "Scientific Data Science",
    description: "Rigorous statistical analysis of 5,000+ verified exoplanet records from the NASA Exoplanet Archive across 7 discovery methods. Proved observational bias in early radial velocity archives and verified Transit Method dominance post-2009.",
    image: "/projects/exoplanet.png",
    tech: ["Tableau", "Looker Studio", "Excel", "Data Cleaning", "Astronomy Archives"],
    skillsAssociated: ["Data Analytics", "Tableau", "Looker Studio", "Python"],
    githubUrl: "https://github.com/Neeraj-singh140805/SectionC_Group09_ExoPlanets",
    featured: true,
    hasInteractiveChart: true,
    caseStudy: {
      overview: "Exoplanetary science is inherently skewed by telescope instrument thresholds. This project conducted an exploratory data analysis of five decades of planetary discoveries to isolate genuine physical distributions from instrument detection bias.",
      problem: "Raw archives showed an overwhelming surplus of massive 'Hot Jupiters' close to stars, falsely implying our solar system is an anomaly rather than reflecting instrument sensitivity limitations.",
      approach: "Standardized heterogeneous astronomical units (Jupiter masses vs Earth masses, orbital periods), categorized detections by mission era (Kepler, K2, TESS), and charted planetary mass vs semi-major axis across 7 detection regimes.",
      architectureDiagram: {
        nodes: [
          { id: "nasa", label: "NASA Exoplanet Archive", type: "pipeline" },
          { id: "clean", label: "Data Cleaning & Unit Normalization", type: "pipeline" },
          { id: "bias", label: "Observational Bias & Sensitivity Matrix", type: "server" },
          { id: "report", label: "Looker Studio & Tableau Visualizations", type: "client" },
        ],
        connections: [
          { from: "nasa", to: "clean", label: "Archive Fetch" },
          { from: "clean", to: "bias", label: "Feature Matrix" },
          { from: "bias", to: "report", label: "Interactive Visuals" },
        ],
      },
      keyLearnings: [
        "Transit method accounts for >70% of all confirmed discoveries post-2009 space telescope deployments",
        "Radial velocity methods inherently over-index on massive planets with tight orbital periods",
        "Clean observational data pipelines require strict multi-unit conversion protocols for planetary mass",
      ],
      metrics: [
        { label: "NASA Records", value: "5,000+" },
        { label: "Detection Methods", value: "7 Methods" },
        { label: "Transit Share Post-2009", value: "> 70%" },
        { label: "Missions Studied", value: "Kepler, K2, TESS" },
      ],
      benchmarkPlaceholder: "TODO: add machine learning classifier accuracy for false-positive validation",
    },
  },
  {
    id: "future-of-work",
    title: "Future of Work 2030: AI, Jobs & Salary Analytics",
    tagline: "Tableau Multi-Dashboard Predictive Labor Market & Automation Impact Study",
    category: "Data",
    discipline: "data-analytics",
    badge: "Tableau BI & Workforce Study",
    description:
      "Designed an interactive multi-dashboard Tableau project analyzing the impact of AI adoption on industries, job growth, automation risk, salary trends, and future workforce skills.",
    image: "/projects/future_work.png",
    tech: ["Tableau", "Excel", "Data Analysis", "KPI Analytics", "Calculated Fields"],
    skillsAssociated: ["Tableau", "Excel Advanced", "Data Analytics"],
    tableauUrl:
      "https://public.tableau.com/app/profile/neeraj.singh1868/viz/TheFutureofWork2030AIJobsSalariesSkills/Dashboard?publish=yes",
    githubUrl: "https://github.com/Neeraj-singh140805",
    featured: true,
    caseStudy: {
      overview:
        "A research and business intelligence dashboard examining how artificial intelligence and machine learning automation will reshape job functions, compensation structures, and skill requirements through 2030.",
      problem:
        "Synthesizing large-scale socioeconomic and workforce datasets into digestible, interactive dashboards that provide immediate actionable insights for recruiters, educators, and policy planners.",
      approach:
        "Multi-tier Tableau visualization utilizing advanced calculated fields, parameter-driven forecasting models, dual-axis charts, and interconnected KPI summary cards.",
      keyLearnings: [
        "Automation Risk vs. Job Growth matrix across 15+ global industries",
        "Salary trajectory predictions and highest-paying emerging tech skill rankings",
        "Interactive geographic and sectoral filters for dynamic drill-downs",
        "Executive KPI summary highlighting high-growth automation-resilient careers",
      ],
      metrics: [
        { label: "Data Records Analyzed", value: "50,000+" },
        { label: "Industry Sectors", value: "18 Covered" },
        { label: "Predictive Window", value: "Through 2030" },
      ],
    },
  },
];

export const CERTIFICATES_DATA: Certificate[] = [
  // 1. CERTIFICATIONS
  {
    id: "google-data-analytics",
    title: "Google Data Analytics Professional Certificate",
    issuer: "Google / Coursera",
    date: "August 2026",
    verificationUrl:
      "https://www.coursera.org/account/accomplishments/specialization/certificate/0LLD6PAL6PI0",
    badgeCode: "GOOG-DATA-PRO",
    skills: [
      "Data Cleaning",
      "Data Analysis",
      "SQL",
      "Spreadsheets",
      "Tableau",
      "Python",
      "Data Visualization",
    ],
    highlight:
      "Completed the 9-course Google Data Analytics Professional Certificate including hands-on projects and capstone case study",
    category: "certification",
    description:
      "Completed the Google Data Analytics Professional Certificate (9 courses), covering data cleaning, data analysis, SQL, spreadsheets, Tableau, Python, and data visualization through hands-on projects and a capstone case study.",
  },
  {
    id: "deloitte-data-simulation",
    title: "Deloitte Australia Data Analytics Job Simulation",
    issuer: "Forage",
    date: "June 2026",
    verificationUrl:
      "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_6a2ed66be250e203ada3e368_1781456522694_completion_certificate.pdf",
    badgeCode: "DELOITTE-AU-DA",
    skills: ["Data Analysis", "Tableau", "Excel", "Business Insights"],
    highlight:
      "Completed practical tasks involving data analysis, Tableau dashboards, and Excel business insights",
    category: "certification",
    description:
      "Completed practical tasks involving data analysis, dashboard creation in Tableau, and business insights generation using Excel.",
  },
  {
    id: "internshala-web-dev",
    title: "Web Development",
    issuer: "Internshala",
    date: "June 2025",
    credentialNote: "Credential URL: Not yet provided.",
    badgeCode: "INT-WEBDEV-2025",
    skills: ["HTML", "CSS", "JavaScript", "Bootstrap", "MySQL", "PHP"],
    highlight: "Web Development certification covering frontend and backend fundamentals",
    category: "certification",
    description: "Covered HTML, CSS, JavaScript, Bootstrap, MySQL and PHP.",
  },
  {
    id: "internshala-python",
    title: "Programming with Python",
    issuer: "Internshala",
    date: "December 2024",
    credentialNote: "Credential URL: Not yet provided.",
    badgeCode: "INT-PY-2024",
    skills: ["Python Fundamentals", "Data Handling", "Automation"],
    highlight: "Python programming training focused on fundamentals, data handling, and automation",
    category: "certification",
    description: "Covered Python fundamentals, data handling and automation.",
  },

  // 2. ACHIEVEMENTS & AWARDS
  {
    id: "hacktoberfest-2026-vajra",
    title: "3rd Place — Hacktoberfest 2026 Hack Day",
    issuer: "Hacktoberfest 2026 Hack Day",
    date: "2026",
    achievementRank: "Third Place",
    teamName: "VAJRA",
    prizeLabel: "₹10,000 team cash prize",
    projectName: "VAJRA — Published Package vs. Source Code Integrity Analyzer",
    badgeCode: "HACKTOBER-3RD-VAJRA",
    skills: ["Package Integrity Analysis", "Source Verification", "Team VAJRA"],
    highlight:
      "Secured Third Place with Team VAJRA and awarded ₹10,000 team cash prize for VAJRA",
    category: "hackathon",
    description:
      "Secured third position with Team VAJRA for developing a tool focused on analyzing the integrity of published packages against their source code.",
  },
  {
    id: "ai-hackathon-nst",
    title: "AI Hackathon",
    issuer: "Newton School of Technology, Rishihood University",
    date: "30 April 2026",
    verificationUrl: "https://ibb.co/DH9VXbmy",
    badgeCode: "NST-AI-HACK-04",
    skills: ["Artificial Intelligence", "Model Prototyping", "Rapid Engineering"],
    highlight: "Participated and built an AI prototype under competitive sprint constraints",
    category: "hackathon",
    description:
      "Built an AI-driven prototype application addressing data workflow challenges during a timed competitive sprint.",
  },

  // 3. EXTRACURRICULAR ACTIVITIES & INITIATIVES
  {
    id: "appnova-cognizance-2026",
    title: "Appnova — Cognizance 2026, IIT Roorkee",
    issuer: "Cognizance 2026, IIT Roorkee",
    date: "March 2026",
    verificationUrl: "https://ibb.co/DgS2j1gN",
    badgeCode: "IITR-COG-2026",
    skills: ["Gamified Personal Finance", "Product Prototype", "Financial Literacy"],
    highlight:
      "Presented a gamified personal finance prototype at IIT Roorkee's annual technical festival",
    category: "extracurricular",
    description:
      "Presented a gamified personal finance prototype at IIT Roorkee's annual technical festival, showcasing innovative approaches to financial literacy through gamification.",
  },
  {
    id: "padh-ai-platform",
    title: "PADH-AI — Multi-Agent AI Education Platform",
    issuer: "Educational AI Initiative",
    date: "Initiative",
    badgeCode: "PADH-AI-MULTI-AGENT",
    skills: [
      "Multi-Agent AI",
      "Gagné's Nine Events of Instruction",
      "Personalized Learning",
    ],
    highlight:
      "Designed a multi-agent educational platform integrating Gagné's Nine Events of Instruction",
    category: "extracurricular",
    description:
      "Designed a multi-agent educational platform integrating Gagné's Nine Events of Instruction to deliver structured, personalized learning experiences.",
  },

  // 4. CODING & TECHNICAL MILESTONES
  {
    id: "leetcode-159-dsa",
    title: "159+ LeetCode Algorithmic Milestone",
    issuer: "LeetCode",
    date: "Continuous Benchmark",
    verificationUrl: "https://leetcode.com/u/NeerajSingh1/",
    badgeCode: "LC-159-BENCHMARK",
    skills: ["Data Structures", "Dynamic Programming", "Graph Theory", "Tree Traversals"],
    highlight: "159+ algorithmic challenges solved across data structures and algorithms",
    category: "milestone",
    description:
      "Systematic algorithmic practice across Dynamic Programming, Graph Traversals (Dijkstra, BFS/DFS), Binary Search Trees, and complexity optimization.",
  },
  {
    id: "engineering-hours-483",
    title: "483+ Verified Engineering Hours",
    issuer: "Software Development & Systems Research",
    date: "2024 – Present",
    verificationUrl: "https://github.com/Neeraj-singh140805",
    badgeCode: "DEV-483-HOURS",
    skills: ["Full-Stack Architecture", "Machine Learning", "System Optimization", "Git"],
    highlight: "483+ logged hours building web applications, analytics studies, and AI prototypes",
    category: "milestone",
    description:
      "Documented hands-on technical development across software and analytics projects including SWAR, Wellora, Harmonix, Zomato Analytics, and NASA Exoplanet Study.",
  },
];

export const JOURNEY_DATA: JourneyMilestone[] = [
  {
    year: "2024 – 2028 (Current)",
    title: "B.Tech in Computer Science & Artificial Intelligence",
    organization: "Newton School of Technology, Rishihood University",
    category: "education",
    description: "Deep dive into artificial intelligence fundamentals, linear algebra for ML, discrete mathematics, data structures & algorithms, and distributed computing architectures.",
    achievements: [
      "Solved 159+ algorithmic DSA challenges across LeetCode",
      "Specializing in Machine Learning, Deep Learning, and Autonomous AI systems",
      "Completed 483+ verified hours of programming and development",
    ],
    active: true,
  },
  {
    year: "2026",
    title: "IIT Roorkee Cognizance 2026 & AI Hackathons",
    organization: "IIT Roorkee / Newton School",
    category: "hackathon",
    description: "Built cutting-edge functional prototypes under tight time limits, competing with engineering talent across India.",
    achievements: [
      "Secured certification at Appnova — Cognizance 2026 (IIT Roorkee)",
      "Prototyped innovative AI systems during the NST AI Hackathon",
      "Sharpened rapid prototyping, team communication, and architecture delivery",
    ],
  },
  {
    year: "2026",
    title: "Enterprise Data Analytics Simulation",
    organization: "Deloitte Australia (Forage)",
    category: "certificate",
    description: "Analyzed commercial datasets, simulated forensic client auditing, and drafted executive business intelligence reports.",
    achievements: [
      "Engineered analytical dashboards mirroring Deloitte enterprise client standards",
      "Demonstrated data-driven hypothesis testing and executive summary delivery",
    ],
  },
  {
    year: "2025",
    title: "Full-Stack System Engineering (Harmonix & Wellora)",
    organization: "Production Web Projects",
    category: "milestone",
    description: "Engineered production-ready web platforms with modern reactive frameworks, cloud databases, and audio APIs.",
    achievements: [
      "Built Harmonix audio player with real-time Firebase syncing and Web Audio API",
      "Architected Wellora fitness tracker using Express, Node, MongoDB, and secure JWT auth",
      "Achieved 95+ Lighthouse performance scores across deployed applications",
    ],
  },
  {
    year: "2024",
    title: "Python Mastery & Scientific Data Exploration",
    organization: "NASA Archive & Zomato Studies",
    category: "education",
    description: "Mastered fundamental Python programming, statistical modeling, and large-scale exploratory data analysis.",
    achievements: [
      "Analyzed 45K+ Zomato delivery records and modeled weather delay impacts",
      "Published scientific study on 5,000+ NASA Exoplanet Archive observations",
      "Earned Internshala Certifications in Python Programming and Web Development",
    ],
  },
];

// Sample datasets for native Recharts visualization in case studies
export const ZOMATO_SAMPLE_DATA = [
  { weather: "Sunny / Clear", baseline: 22, traffic_low: 21, traffic_jam: 31, rating: 4.8 },
  { weather: "Windy", baseline: 25, traffic_low: 24, traffic_jam: 36, rating: 4.7 },
  { weather: "Cloudy", baseline: 26, traffic_low: 25, traffic_jam: 38, rating: 4.65 },
  { weather: "Foggy", baseline: 32, traffic_low: 29, traffic_jam: 43, rating: 4.45 },
  { weather: "Stormy / Rain", baseline: 37, traffic_low: 33, traffic_jam: 47, rating: 4.2 },
];

export const EXOPLANET_SAMPLE_DATA = [
  { era: "Pre-2000", radial_velocity: 84, transit: 1, imaging: 0, microlensing: 0 },
  { era: "2000-2008", radial_velocity: 245, transit: 54, imaging: 12, microlensing: 6 },
  { era: "2009-2015 (Kepler)", radial_velocity: 180, transit: 1850, imaging: 25, microlensing: 35 },
  { era: "2016-2023 (TESS/K2)", radial_velocity: 260, transit: 2680, imaging: 48, microlensing: 95 },
];
