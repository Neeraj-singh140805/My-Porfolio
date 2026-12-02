import type { Project, ProjectDiscipline } from "@/data/portfolioData";

export type SceneId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type SceneState = "ARRIVING" | "EXPLORING" | "READING";

export interface SceneAnchor {
  id: SceneId;
  name: string;
  shortName: string;
  navLabel?: string;
  tagline: string;
  narrative: string;
  progress: number; // Normalized progress along Catmull-Rom spline (0.0 to 1.0)
  cameraPos: [number, number, number];
  lookAt: [number, number, number];
  bankingAngle: number; // Camera Z-roll in radians
  fov: number;
}

export interface EducationStage {
  step: string;
  stage: string;
  degreeOrLevel: string;
  institution: string;
  duration?: string;
  description: string;
  current?: boolean;
}

export const ACADEMIC_EDUCATION_STAGES: EducationStage[] = [
  {
    step: "01",
    stage: "CLASS 10 — SECONDARY EDUCATION",
    degreeOrLevel: "Secondary Education",
    institution: "Air Force School, Agra",
    description:
      "Completed secondary education, building a foundation in core academic subjects, structured learning, and problem-solving.",
  },
  {
    step: "02",
    stage: "CLASS 12 — SENIOR SECONDARY EDUCATION",
    degreeOrLevel: "Senior Secondary Education",
    institution: "Green Land Convent School, Achnera, Kirawali, Agra",
    description:
      "Completed senior secondary education, strengthening academic fundamentals and preparing for higher studies in technology and computer science.",
  },
  {
    step: "03",
    stage: "UNDERGRADUATE EDUCATION",
    degreeOrLevel: "B.Tech Computer Science & Artificial Intelligence",
    institution: "Newton School of Technology, Rishihood University",
    duration: "2024–2028",
    description:
      "Pursuing B.Tech in Computer Science & Artificial Intelligence with focused coursework in Machine Learning mathematical foundations, distributed systems, discrete algorithms, and low-latency systems programming.",
    current: true,
  },
];

export interface SkillCategoryGroup {
  number: string;
  title: string;
  items: string[];
}

export const TECHNICAL_ARSENAL_GROUPS: SkillCategoryGroup[] = [
  {
    number: "01",
    title: "Languages & Fundamentals",
    items: [
      "Python",
      "SQL",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "TypeScript",
      "MySQL",
    ],
  },
  {
    number: "02",
    title: "AI / Machine Learning",
    items: [
      "Keras",
      "Hugging Face",
      "LangGraph",
      "LangChain",
      "Machine Learning",
      "LLM",
      "PyTorch",
      "RAG",
      "NumPy",
      "Matplotlib",
      "Tableau",
      "Natural Language Processing (NLP)",
      "Pandas",
      "GenAI",
      "Model Training",
    ],
  },
  {
    number: "03",
    title: "Web Development & Backend",
    items: [
      "Express.js",
      "Prisma ORM",
      "API",
      "React",
      "Next.js",
      "Node.js",
    ],
  },
  {
    number: "04",
    title: "Cloud, DevOps & Tools",
    items: [
      "AWS",
      "Git & GitHub",
      "Excel",
      "API Testing",
    ],
  },
];

export interface EngineeringWorkflowStage {
  step: string;
  title: string;
  flowNode: string;
  points: string[];
}

export interface EngineeringDomain {
  layer: string;
  title: string;
  technologies: string[];
}

export interface EngineeringPracticeProject {
  id: string;
  name: string;
  summary: string;
  discipline: "Software Development" | "Data Analytics";
  problem: string;
  approach: string;
  decisions: string;
  implemented: string;
  learned: string;
  architectureFlow: string[];
  liveUrl?: string;
  githubUrl?: string;
  tableauUrl?: string;
}

export interface EngineeringBlueprint {
  workflowStages: EngineeringWorkflowStage[];
  domains: EngineeringDomain[];
  practicalProjects: EngineeringPracticeProject[];
  principles: string[];
}

export const ENGINEERING_BLUEPRINT: EngineeringBlueprint = {
  workflowStages: [
    {
      step: "01",
      title: "Understand the Problem",
      flowNode: "Problem & Scope",
      points: [
        "Identify the actual problem and intended users.",
        "Understand requirements and constraints.",
        "Break complex problems into manageable tasks.",
      ],
    },
    {
      step: "02",
      title: "Plan the Architecture",
      flowNode: "System Design",
      points: [
        "Choose an appropriate technology stack.",
        "Define frontend, backend, database and API responsibilities.",
        "Plan data flow and application structure.",
      ],
    },
    {
      step: "03",
      title: "Design the Experience",
      flowNode: "Interface & UX",
      points: [
        "Build intuitive user interfaces.",
        "Think about usability, accessibility and responsive layouts.",
        "Keep the user experience consistent.",
      ],
    },
    {
      step: "04",
      title: "Develop the System",
      flowNode: "Full-Stack & AI",
      points: [
        "Implement frontend and backend functionality.",
        "Integrate APIs, databases and authentication.",
        "Build AI/ML functionality where the problem requires it.",
      ],
    },
    {
      step: "05",
      title: "Test & Improve",
      flowNode: "Validation & QA",
      points: [
        "Test application functionality and API behaviour.",
        "Debug errors and improve reliability.",
        "Evaluate AI outputs and improve the results.",
      ],
    },
    {
      step: "06",
      title: "Deploy & Iterate",
      flowNode: "Production Loop",
      points: [
        "Configure deployment.",
        "Verify production behaviour.",
        "Collect feedback and improve the application.",
      ],
    },
  ],
  domains: [
    {
      layer: "DOMAIN 01 // PRESENTATION & CLIENT",
      title: "Frontend Engineering",
      technologies: ["React", "Next.js", "TypeScript", "HTML", "CSS", "Tailwind CSS"],
    },
    {
      layer: "DOMAIN 02 // SERVICES & PERSISTENCE",
      title: "Backend Engineering",
      technologies: [
        "Node.js",
        "Express.js",
        "APIs",
        "Prisma ORM",
        "Authentication",
        "Database Integration",
      ],
    },
    {
      layer: "DOMAIN 03 // INTELLIGENT WORKFLOWS",
      title: "AI Engineering",
      technologies: [
        "Machine Learning",
        "LLMs",
        "GenAI",
        "RAG",
        "LangChain",
        "LangGraph",
        "Hugging Face",
        "Model Training",
      ],
    },
    {
      layer: "DOMAIN 04 // EMPIRICAL PIPELINES & BI",
      title: "Data & Analytics",
      technologies: ["Python", "SQL", "MySQL", "Pandas", "NumPy", "Matplotlib", "Tableau"],
    },
  ],
  practicalProjects: [
    {
      id: "swar",
      name: "SWAR",
      summary: "An AI-powered music collaboration platform.",
      discipline: "Software Development",
      problem:
        "Music creators and collaborators frequently work across fragmented tools for ideation, iterative audio sharing, and coordinated collaboration.",
      approach:
        "Designing and engineering a unified full-stack software product integrating AI-powered workflows into a structured collaborative music environment.",
      decisions:
        "Separated core collaborative project workflows from AI-assisted capabilities so frontend interaction stays responsive while workflows remain modular.",
      implemented:
        "Built SWAR as a hosted full-stack AI-powered music collaboration platform designed around unified creator workflows.",
      learned:
        "Architecting a full-stack foundation for creative collaboration and integrating AI workflows without adding friction to the user journey.",
      architectureFlow: [
        "Collaborator UI",
        "Workspace & Session Layer",
        "AI Workflow Engine",
        "Hosted Web App",
      ],
      liveUrl: "https://swar-gilt.vercel.app/",
      githubUrl: "https://github.com/Neeraj-singh140805/Swar",
    },
    {
      id: "wellora",
      name: "Wellora",
      summary: "Full-stack fitness, workout logging, and habit tracker.",
      discipline: "Software Development",
      problem:
        "Users often abandon fitness tracking when logging sets feels slow or when sluggish database queries interrupt workouts.",
      approach:
        "Engineered an Express and Node.js REST API connected to MongoDB schemas for workout logs, profiles, and streak analytics with JWT and bcrypt security.",
      decisions:
        "Indexed user_id fields in MongoDB to speed up log retrieval, used atomic database updates to keep daily streaks consistent, and enforced JWT expiry rules.",
      implemented:
        "Built the full-stack React dashboard, Express REST routes, JWT authentication middleware, and MongoDB persistence layer.",
      learned:
        "Database indexing and atomic updates are essential for dependable multi-day state tracking and protected health data.",
      architectureFlow: [
        "React Dashboard",
        "JWT & Bcrypt Middleware",
        "Express REST API",
        "MongoDB Atlas Store",
      ],
      liveUrl: "https://wellora-pi.vercel.app/",
      githubUrl: "https://github.com/Neeraj-singh140805/Wellora",
    },
    {
      id: "harmonix",
      name: "Harmonix",
      summary: "Responsive music and audio streaming platform.",
      discipline: "Software Development",
      problem:
        "Eliminating choppy browser playback controls, audio state desynchronization across views, and sluggish playlist interactions.",
      approach:
        "Decoupled Web Audio API controller logic into a dedicated hook, managed queue state in React Context API, and synced user playlists in Firebase Firestore.",
      decisions:
        "Kept audio playback clock state independent from React component re-renders and used Firebase optimistic local caching for immediate playlist feedback.",
      implemented:
        "Engineered custom playback controls, dynamic audio queues, synchronized scrubber UI, and Firebase cloud-synced playlists.",
      learned:
        "Decoupling real-time media state from UI rendering loops prevents audio stutters and keeps interfaces smooth across viewports.",
      architectureFlow: [
        "React Audio UI",
        "Context State Manager",
        "Web Audio Hook",
        "Firebase Firestore Sync",
      ],
      liveUrl: "https://harmonix-psi.vercel.app/",
      githubUrl: "https://github.com/Neeraj-singh140805/Harmonix",
    },
    {
      id: "zomato",
      name: "Zomato Delivery Operations & Congestion Analytics",
      summary: "45K+ delivery records analyzed for weather and congestion bottlenecks.",
      discipline: "Data Analytics",
      problem:
        "Logistics dispatch teams lacked quantitative visibility into how adverse weather and peak road congestion compound multi-order delivery delays.",
      approach:
        "Cleaned raw operational logs in Excel, segmented traffic density tiers, and built interactive multi-variable Tableau dashboards.",
      decisions:
        "Structured parameter-driven filters across weather, traffic congestion tiers, and order batching to isolate compounding delay drivers.",
      implemented:
        "Prepared the ETL data pipeline and interactive Tableau dashboard analyzing 45,000+ delivery logs.",
      learned:
        "Severe weather and road congestion amplify multi-order batching delays non-linearly, directly impacting delivery ratings.",
      architectureFlow: [
        "45K+ Delivery Logs",
        "Excel Data Cleaning",
        "KPI Segmentation",
        "Tableau BI Dashboard",
      ],
      tableauUrl:
        "https://public.tableau.com/app/profile/neeraj.singh1868/viz/Capstone2Dashboard_17769517459070/Dashboard4?publish=yes",
    },
    {
      id: "exoplanets",
      name: "NASA Exoplanet Discovery & Observational Bias Study",
      summary: "5,000+ NASA Exoplanet Archive records analyzed across 7 detection methods.",
      discipline: "Data Analytics",
      problem:
        "Raw planetary discovery counts appear skewed toward massive Hot Jupiters due to telescope instrument thresholds rather than true physical distribution.",
      approach:
        "Normalized planetary mass and orbital units across 5,000+ NASA archive records and grouped discoveries by detection method and mission era.",
      decisions:
        "Applied consistent unit normalization rules prior to comparing radial velocity detections against post-2009 Kepler and TESS transit discoveries.",
      implemented:
        "Cleaned the astronomical dataset and built comparative visualizations across Tableau and Looker Studio.",
      learned:
        "Interpreting empirical datasets requires accounting for measurement and instrument bias before drawing conclusions.",
      architectureFlow: [
        "NASA Archive",
        "Unit Normalization",
        "Bias Analysis Matrix",
        "Tableau & Looker Studio",
      ],
      githubUrl: "https://github.com/Neeraj-singh140805/SectionC_Group09_ExoPlanets",
    },
    {
      id: "future-of-work",
      name: "Future of Work 2030: AI, Jobs & Salary Analytics",
      summary: "Multi-dashboard Tableau study on AI adoption, automation risk, and workforce skills.",
      discipline: "Data Analytics",
      problem:
        "Synthesizing workforce and compensation datasets into accessible visuals that highlight automation risk and emerging skill demand through 2030.",
      approach:
        "Designed interconnected Tableau views using calculated fields, dual-axis comparisons, and regional/sectoral drill-down filters.",
      decisions:
        "Paired an automation-risk vs. job-growth matrix with salary and emerging-skill breakdowns so decision-makers can inspect trends dynamically.",
      implemented:
        "Built a multi-dashboard Tableau analysis covering 50,000+ workforce records across 18 industry sectors.",
      learned:
        "Well-structured visual hierarchy and calculated parameters turn large socioeconomic datasets into actionable exploration tools.",
      architectureFlow: [
        "Workforce Datasets",
        "Calculated Fields",
        "Sector & Region Filters",
        "Multi-Tab Tableau Views",
      ],
      tableauUrl:
        "https://public.tableau.com/app/profile/neeraj.singh1868/viz/TheFutureofWork2030AIJobsSalariesSkills/Dashboard?publish=yes",
      githubUrl: "https://github.com/Neeraj-singh140805",
    },
  ],
  principles: [
    "Build for real problems, not just demonstrations.",
    "Prefer understandable and maintainable code.",
    "Design with scalability and reliability in mind.",
    "Test assumptions instead of making them.",
    "Keep learning and improving through feedback.",
  ],
};

export interface ReadingPayload {
  eyebrow?: string;
  title: string;
  subtitle: string;
  category?: string;
  image?: string;
  isIntroduction?: boolean;
  isContactForm?: boolean;
  achievementsGallery?: boolean;
  projectId?: string;
  projectDiscipline?: ProjectDiscipline;
  projectStatus?: string;
  projectIsLatest?: boolean;
  projectIsExperiment?: boolean;
  educationStages?: EducationStage[];
  skillGroups?: SkillCategoryGroup[];
  engineeringBlueprint?: EngineeringBlueprint;
  sections?: Array<{
    heading: string;
    body: string;
    metrics?: Array<{ label: string; value: string }>;
    tags?: string[];
  }>;
  links?: Array<{
    label: string;
    url: string;
    isExternal?: boolean;
    kind?: "live" | "github" | "tableau" | "external";
  }>;
}

export function buildProjectReadingPayload(proj: Project): ReadingPayload {
  const disciplineLabel =
    proj.discipline === "software-development"
      ? "Software Development"
      : "Data Analytics";

  return {
    title: proj.title,
    subtitle: proj.tagline,
    category: `${disciplineLabel} // ${proj.badge}`,
    image: proj.image,
    projectId: proj.id,
    projectDiscipline: proj.discipline,
    projectStatus: proj.statusLabel,
    projectIsLatest: proj.isLatest,
    projectIsExperiment: proj.isExperiment,
    sections: [
      {
        heading: "Project Overview",
        body: proj.caseStudy.overview || proj.description,
      },
      {
        heading: "Problem & Engineering Solution",
        body: `Problem: ${proj.caseStudy.problem}\n\nSolution: ${proj.caseStudy.approach}`,
        metrics: proj.caseStudy.metrics,
      },
      {
        heading: "Key Features & Outcomes",
        body: proj.caseStudy.keyLearnings.map((l, i) => `${i + 1}. ${l}`).join("\n"),
      },
      {
        heading: "Technologies Used",
        body: proj.isExperiment
          ? "Interactive experiment prototype preserved under Software Development."
          : "",
        tags: proj.tech,
      },
    ],
    links: [
      ...(proj.liveUrl
        ? [{ label: "VIEW LIVE PROJECT", url: proj.liveUrl, isExternal: true, kind: "live" as const }]
        : []),
      ...(proj.githubUrl
        ? [{ label: "EXPLORE SOURCE CODE", url: proj.githubUrl, isExternal: true, kind: "github" as const }]
        : []),
      ...(proj.tableauUrl
        ? [{ label: "View Tableau Dashboard", url: proj.tableauUrl, isExternal: true, kind: "tableau" as const }]
        : []),
    ],
  };
}

export interface JourneyContextType {
  progress: number;
  targetProgress: number;
  activeSceneId: SceneId;
  sceneState: SceneState;
  isIntroActive: boolean;
  isPaused: boolean;
  readingPayload: ReadingPayload | null;
  // Interactive Demonstration Controls
  activeAiMode: "attention" | "loss" | "tokenizer" | "rag";
  setActiveAiMode: (mode: "attention" | "loss" | "tokenizer" | "rag") => void;
  chassisExploded: boolean;
  toggleChassisExploded: () => void;
  // Audio and sound ambience controls
  isAudioMuted: boolean;
  toggleAudio: () => void;
  playAudioChime: () => void;
  playAudioClick: () => void;
  // Neeraj.AI Neural Agent controls
  isAiAgentOpen: boolean;
  openAiAgent: () => void;
  closeAiAgent: () => void;
  toggleAiAgent: () => void;
  // Navigation actions
  jumpToScene: (id: SceneId) => void;
  nextScene: () => void;
  prevScene: () => void;
  enterExperience: () => void;
  skipIntro: () => void;
  openReadingMode: (payload?: ReadingPayload) => void;
  closeReadingMode: () => void;
  restartJourney: () => void;
  togglePause: () => void;
  setTargetProgress: (p: number) => void;
}
