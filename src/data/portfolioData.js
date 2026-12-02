import futureWorkImg from "../assets/future_work.png";
import netflixImg from "../assets/netflix.png";
import zomatoImg from "../assets/zomato.png";
import musicPlayerImg from "../assets/harmonix.png";
import fitnessAppImg from "../assets/wellora.png";
import exoplanetImg from "../assets/exoplanet.png";

export const personalInfo = {
  name: "Neeraj Singh",
  title: "AI & Computer Science Student",
  roles: [
    "AI & Computer Science Student",
    "Full-Stack Web Developer",
    "Data Analytics Explorer",
    "Interactive 3D Web Creator"
  ],
  status: "Available for Roles & Internships",
  university: "Bennett University / Newton School of Technology",
  degree: "B.Tech in Computer Science & Engineering",
  location: "Greater Noida, India",
  email: "contact@neerajsingh.dev",
  bio: "Passionate about engineering intelligent digital architectures, scalable web applications, and data-driven solutions. Experienced in building with React, Next.js, Python, Machine Learning models, and modern cloud technologies.",
  stats: [
    { label: "DSA Problems Solved", value: 250, suffix: "+" },
    { label: "Full-Stack & AI Projects", value: 20, suffix: "+" },
    { label: "Hours of Development", value: 1200, suffix: "+" },
    { label: "Industry Certifications", value: 5, suffix: "" }
  ],
  socials: {
    github: "https://github.com/Neeraj-singh140805",
    linkedin: "https://www.linkedin.com/in/neeraj-singh-496205315/",
    leetcode: "https://leetcode.com/u/NeerajSingh1/",
    email: "mailto:neeraj.singh140805@gmail.com"
  }
};

export const skillsData = {
  categories: [
    {
      name: "Frontend & 3D Web",
      items: [
        { name: "React.js", level: 92, icon: "⚛️", color: "#38bdf8" },
        { name: "Next.js", level: 85, icon: "▲", color: "#ffffff" },
        { name: "Three.js / R3F", level: 82, icon: "🌐", color: "#a855f7" },
        { name: "Tailwind CSS", level: 94, icon: "🌊", color: "#06b6d4" },
        { name: "JavaScript (ES6+)", level: 90, icon: "⚡", color: "#facc15" }
      ]
    },
    {
      name: "Backend & Systems",
      items: [
        { name: "Node.js", level: 84, icon: "🟢", color: "#22c55e" },
        { name: "Express.js", level: 82, icon: "🚂", color: "#64748b" },
        { name: "MongoDB", level: 80, icon: "🍃", color: "#10b981" },
        { name: "SQL / PostgreSQL", level: 86, icon: "🐬", color: "#3b82f6" },
        { name: "Firebase", level: 85, icon: "🔥", color: "#f97316" }
      ]
    },
    {
      name: "AI, ML & Data Analytics",
      items: [
        { name: "Python", level: 88, icon: "🐍", color: "#38bdf8" },
        { name: "Machine Learning", level: 80, icon: "🧠", color: "#c084fc" },
        { name: "Tableau", level: 85, icon: "📊", color: "#e11d48" },
        { name: "Excel Advanced", level: 90, icon: "📈", color: "#16a34a" },
        { name: "Data Visualization", level: 88, icon: "📉", color: "#6366f1" }
      ]
    }
  ],
  // 3D Skill Globe items
  globeSkills: [
    { name: "React", category: "frontend", color: "#38bdf8" },
    { name: "Next.js", category: "frontend", color: "#e2e8f0" },
    { name: "Three.js", category: "3d", color: "#a855f7" },
    { name: "R3F", category: "3d", color: "#c084fc" },
    { name: "Tailwind", category: "frontend", color: "#06b6d4" },
    { name: "Python", category: "ai", color: "#facc15" },
    { name: "Node.js", category: "backend", color: "#22c55e" },
    { name: "Express", category: "backend", color: "#94a3b8" },
    { name: "MongoDB", category: "backend", color: "#10b981" },
    { name: "SQL", category: "data", color: "#60a5fa" },
    { name: "Tableau", category: "data", color: "#f43f5e" },
    { name: "ML / AI", category: "ai", color: "#818cf8" },
    { name: "GSAP", category: "frontend", color: "#4ade80" },
    { name: "JavaScript", category: "frontend", color: "#fbbf24" },
    { name: "Firebase", category: "backend", color: "#fb923c" },
    { name: "Git / GitHub", category: "tools", color: "#f1f5f9" }
  ]
};

export const projectsData = [
  {
    id: "harmonix",
    title: "Harmonix - Audio Streaming & Music Platform",
    subtitle: "Modern Web Audio Streaming with Cloud Auth & Playlist Management",
    category: "Full-Stack",
    description: "A dynamic audio player application featuring responsive playback controls, dynamic queue management, synchronized progress bars, and cloud-synced playlists.",
    image: musicPlayerImg,
    tech: ["React", "Tailwind CSS", "Firebase", "Web Audio API", "Context API"],
    link: "https://harmonix-psi.vercel.app/",
    github: "https://github.com/Neeraj-singh140805",
    color: "blue",
    featured: true,
    caseStudy: {
      overview: "Harmonix was engineered to provide an uninterrupted, high-fidelity music streaming experience across desktop and mobile browsers, addressing audio buffering and state synchronization issues typical in web players.",
      challenge: "Building a seamless audio controller that continues playback across dynamic page routing, keeps synchronized progress tracking at 60 FPS, and securely syncs user favorite playlists with low latency.",
      architecture: "Client-side React SPA leveraging HTML5 Audio and Web Audio API for playback mechanics, React Context API for global player state, and Firebase Firestore for real-time playlist persistence and user authentication.",
      keyFeatures: [
        "Dynamic audio controller with track scrubbing, volume control, and shuffle/repeat modes",
        "Cloud-persisted liked tracks and custom playlist organization via Firebase",
        "Responsive glassmorphic user interface optimized for high frame-rate mobile interaction",
        "Real-time spectrum visualization and instant audio buffer prefetching"
      ],
      metrics: [
        { label: "Playback Latency", value: "< 120ms" },
        { label: "Lighthouse Score", value: "96/100" },
        { label: "Frame Rate", value: "60 FPS" }
      ]
    }
  },
  {
    id: "wellora",
    title: "Wellora - Intelligent Fitness & Wellness App",
    subtitle: "Holistic Workout Tracker, Habit Analytics & Goal Tracking",
    category: "Full-Stack",
    description: "Engineered a full-stack fitness application to help users track workouts, build healthy habits, and maintain consistency with dynamic data analytics.",
    image: fitnessAppImg,
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "JWT"],
    link: "https://wellora-pi.vercel.app/",
    github: "https://github.com/Neeraj-singh140805",
    color: "cyan",
    featured: true,
    caseStudy: {
      overview: "Wellora was built as a full-stack companion for daily health management, uniting workout session logging, nutrient tracking, and streak analytics in an intuitive dashboard.",
      challenge: "Creating an engaging habit-building loop with fast data ingestion, secure token-based user authentication, and responsive visual analytics without heavy server-side recalculation.",
      architecture: "MERN Stack architecture featuring an Express/Node.js REST API with JWT authentication, MongoDB schema models for workout logs and user stats, and React frontend with reactive state hooks.",
      keyFeatures: [
        "Comprehensive workout logger with exercise categorization and rep/set analytics",
        "Interactive daily streak calendar and habit consistency tracker",
        "JWT-based secure authentication with encrypted password storage via bcrypt",
        "Responsive data-driven progress charts for body metrics and goal progression"
      ],
      metrics: [
        { label: "API Response Time", value: "< 95ms" },
        { label: "Active Tracking", value: "100% Client Sync" },
        { label: "Security", value: "JWT + Bcrypt" }
      ]
    }
  },
  {
    id: "future-of-work",
    title: "Future of Work 2030: AI, Jobs & Salary Analytics",
    subtitle: "Tableau Multi-Dashboard Predictive Labor Market & Automation Impact Study",
    category: "AI & Data",
    description: "Designed an interactive multi-dashboard Tableau project analyzing the impact of AI adoption on industries, job growth, automation risk, salary trends, and future workforce skills.",
    image: futureWorkImg,
    tech: ["Tableau", "Excel", "Data Analysis", "KPI Analytics", "Calculated Fields"],
    link: "https://public.tableau.com/app/profile/neeraj.singh1868/viz/TheFutureofWork2030AIJobsSalariesSkills/Dashboard?publish=yes",
    github: "https://github.com/Neeraj-singh140805",
    color: "indigo",
    featured: true,
    caseStudy: {
      overview: "A research and business intelligence dashboard examining how artificial intelligence and machine learning automation will reshape job functions, compensation structures, and skill requirements through 2030.",
      challenge: "Synthesizing large-scale socioeconomic and workforce datasets into digestible, interactive dashboards that provide immediate actionable insights for recruiters, educators, and policy planners.",
      architecture: "Multi-tier Tableau visualization utilizing advanced calculated fields, parameter-driven forecasting models, dual-axis charts, and interconnected KPI summary cards.",
      keyFeatures: [
        "Automation Risk vs. Job Growth matrix across 15+ global industries",
        "Salary trajectory predictions and highest-paying emerging tech skill rankings",
        "Interactive geographic and sectoral filters for dynamic drill-downs",
        "Executive KPI summary highlighting high-growth automation-resilient careers"
      ],
      metrics: [
        { label: "Data Records Analyzed", value: "50,000+" },
        { label: "Industry Sectors", value: "18 Covered" },
        { label: "Predictive Window", value: "Through 2030" }
      ]
    }
  },
  {
    id: "netflix-analytics",
    title: "Netflix Global Content Distribution Analytics",
    subtitle: "Temporal Content Growth & Strategic Genre Distribution Intelligence",
    category: "AI & Data",
    description: "Analyzed 8,778 titles to identify content distribution patterns (69.6% movies, 30.4% TV shows) across genre, rating, and temporal dimensions informing content acquisition strategy.",
    image: netflixImg,
    tech: ["Tableau", "Excel", "Data Wrangling", "Exploratory Data Analysis"],
    link: "https://public.tableau.com/app/profile/neeraj.singh1868/viz/Netflix_17779544198340/Dashboard?publish=yes",
    github: "https://github.com/Neeraj-singh140805",
    color: "green",
    featured: false,
    caseStudy: {
      overview: "Deep-dive business intelligence investigation into Netflix's historical catalog evolution, analyzing international content production, rating distributions, and genre pivots.",
      challenge: "Handling complex categorical data, multi-genre records, and disparate release year vs. date added chronologies to generate clean temporal trends.",
      architecture: "Tableau exploratory analytics dashboards with temporal cohort groupings, regional distribution heatmaps, and genre correlation charts.",
      keyFeatures: [
        "Temporal trend analysis showing post-2015 exponential catalog acceleration",
        "Movie vs. TV show ratio tracking across 70+ countries",
        "Rating distribution matrix highlighting mature audience focus shifts",
        "Dynamic genre drill-downs for content acquisition strategy"
      ],
      metrics: [
        { label: "Titles Analyzed", value: "8,778" },
        { label: "Countries Covered", value: "70+" },
        { label: "Peak Release Year", value: "2018" }
      ]
    }
  },
  {
    id: "zomato-analytics",
    title: "Zomato Delivery & Business Analytics Dashboard",
    subtitle: "Operational Efficiency, Congestion Bottlenecks & KPI Intelligence",
    category: "AI & Data",
    description: "Analyzed 45K+ delivery records to uncover operational trends, tracking delivery times, order type distributions, and the direct impact of weather and traffic congestion.",
    image: zomatoImg,
    tech: ["Tableau", "Excel", "Operations Research", "KPI Analytics"],
    link: "https://public.tableau.com/app/profile/neeraj.singh1868/viz/Capstone2Dashboard_17769517459070/Dashboard4?publish=yes",
    github: "https://github.com/Neeraj-singh140805",
    color: "blue",
    featured: false,
    caseStudy: {
      overview: "Comprehensive logistics intelligence dashboard diagnosing average delivery delays, weather-induced bottlenecks, and multi-order batching inefficiencies.",
      challenge: "Identifying non-linear delivery delays caused by adverse weather conditions and peak-hour vehicle traffic across diverse metropolitan hubs.",
      architecture: "Interactive Tableau dashboard suite integrating dynamic multi-variable filters (city, weather, traffic density, vehicle type) linked to operational KPI scorecards.",
      keyFeatures: [
        "Key operational KPI tracking: Average Delivery Time (~26 mins) and Customer Rating (4.63)",
        "Congestion impact analysis revealing delays rising to ~31 mins during severe traffic",
        "Multi-order delivery bottleneck diagnostics showing extended durations up to ~47 mins",
        "Navigable multi-tab interface tailored for logistics managers and partner insights"
      ],
      metrics: [
        { label: "Records Analyzed", value: "45,000+" },
        { label: "Metro Demand Share", value: "77%+" },
        { label: "Avg Customer Rating", value: "4.63 / 5" }
      ]
    }
  },
  {
    id: "exoplanet-discovery",
    title: "NASA Exoplanet Discovery & Observational Bias Study",
    subtitle: "Astronomical Big Data Analysis & Transit Method Confirmation",
    category: "AI & Data",
    description: "Analyzed 5,000+ NASA Exoplanet Archive records across seven detection methods, demonstrating observational bias in radial velocity data and confirming Transit method dominance.",
    image: exoplanetImg,
    tech: ["Tableau", "Excel", "Statistical Analysis", "Data Cleaning"],
    link: "https://github.com/Neeraj-singh140805/SectionC_Group09_ExoPlanets",
    github: "https://github.com/Neeraj-singh140805/SectionC_Group09_ExoPlanets",
    color: "purple",
    featured: false,
    caseStudy: {
      overview: "Scientific data analysis on NASA's verified exoplanetary archives investigating instrumental sensitivity biases across discovery techniques.",
      challenge: "Addressing null values, unit variances (Jupiter masses vs. Earth masses), and astronomical coordinate discrepancies across five decades of telescope observations.",
      architecture: "Rigorous exploratory data analysis using statistical standardization, followed by Tableau & Looker Studio dashboard visualization of planetary radii and orbital periods.",
      keyFeatures: [
        "Confirmed Transit Method accounted for 70%+ of discoveries post-2009 (Kepler era)",
        "Identified Hot-Jupiter detection bias in early Radial Velocity instruments",
        "Interactive planetary characteristic scatter plots (mass vs. semi-major axis)",
        "Chronological discovery timeline by space missions (Kepler, K2, TESS)"
      ],
      metrics: [
        { label: "NASA Records", value: "5,000+" },
        { label: "Detection Methods", value: "7 Methods" },
        { label: "Transit Share", value: "70%+" }
      ]
    }
  }
];

export const experienceData = [
  {
    period: "2024 - 2028",
    status: "Current",
    role: "B.Tech in Computer Science & Engineering",
    institution: "Bennett University / Newton School of Technology",
    location: "Greater Noida, India",
    description: "Pursuing Bachelor of Technology with intensive coursework in Data Structures, Algorithms, Artificial Intelligence, Machine Learning, Database Management Systems, and Cloud-Native Software Engineering.",
    highlights: [
      "Specializing in Artificial Intelligence and Scalable Distributed Systems",
      "Solved 250+ competitive programming algorithmic challenges",
      "Built collaborative full-stack web and ML applications with modern dev frameworks"
    ]
  },
  {
    period: "2023 - 2024",
    status: "Completed",
    role: "Full-Stack Development & Interactive 3D Web",
    institution: "Self-Directed Mastery & Production Projects",
    location: "Remote / Academic",
    description: "Mastered modern frontend and backend architectures: React.js, Next.js, Node.js, Express, MongoDB, Three.js, React Three Fiber, and WebGL animation libraries.",
    highlights: [
      "Engineered production web applications including Harmonix and Wellora",
      "Developed high-performance 3D interactive portfolio and creative web experiments",
      "Implemented secure JWT authentication, RESTful APIs, and cloud database integrations"
    ]
  },
  {
    period: "2022 - 2023",
    status: "Completed",
    role: "Data Analytics, AI Exploration & Business Intelligence",
    institution: "Exploratory Research & Tableau Capstones",
    location: "Remote",
    description: "Applied statistical modeling, Python data science libraries (Pandas, NumPy, Scikit-learn), and Tableau business intelligence dashboards to analyze massive real-world datasets.",
    highlights: [
      "Designed Future of Work 2030, Netflix, and Zomato analytics dashboards",
      "Published astronomical observational bias study on NASA Exoplanet data",
      "Mastered KPI reporting, calculated fields, dynamic parameters, and predictive forecasting"
    ]
  }
];
