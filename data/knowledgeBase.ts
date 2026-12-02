export interface KnowledgeDoc {
  id: string;
  category: "identity" | "education" | "skills" | "projects" | "certificates" | "stats" | "contact" | "goals";
  title: string;
  content: string;
  sectionId: string;
  keywords: string[];
}

export const KNOWLEDGE_BASE: KnowledgeDoc[] = [
  {
    id: "kb-identity",
    category: "identity",
    title: "Who is Neeraj Singh?",
    content: "Neeraj Singh is an AI Engineer and Computer Science undergraduate with specialized focus on Machine Learning, Full-Stack Software Engineering, and Data Analytics. He is dedicated to building intelligent, user-centric systems that bridge the gap between machine learning models and high-performance production applications.",
    sectionId: "about",
    keywords: ["who", "neeraj", "about", "bio", "background", "role", "position", "introduction", "identity"],
  },
  {
    id: "kb-education",
    category: "education",
    title: "Academic Background & University",
    content: "Neeraj is pursuing his B.Tech in Computer Science & Artificial Intelligence at Newton School of Technology, Rishihood University (cohort 2024–2028). His coursework centers on Data Structures & Algorithms, Artificial Intelligence, Machine Learning pipelines, Database Systems, and Cloud-native architectures.",
    sectionId: "journey",
    keywords: ["education", "college", "degree", "university", "school", "newton", "rishihood", "btech", "gpa", "coursework", "batch", "year"],
  },
  {
    id: "kb-stats",
    category: "stats",
    title: "Key Metrics & Coding Volume",
    content: "Neeraj has solved 159+ competitive programming DSA challenges on LeetCode, engineered 17+ projects across AI/ML, data analytics and full-stack web, and completed 483+ verified hours of coding and machine learning model development.",
    sectionId: "about",
    keywords: ["stats", "dsa", "leetcode", "hours", "metrics", "numbers", "problems", "practice"],
  },
  {
    id: "kb-skills",
    category: "skills",
    title: "Core Technical Skills",
    content: "Neeraj's primary skills span: 1) AI & Machine Learning: Python, Machine Learning models, NLP tokenization, prompt engineering, RAG pipelines, data feature extraction. 2) Full-Stack Development: React, Next.js, Node.js, Express.js, MongoDB, Firebase, Tailwind CSS, TypeScript. 3) Data Analytics: Tableau, Advanced Excel, Exploratory Data Analysis (EDA), SQL, Looker Studio. 4) Systems & Tools: LeetCode DSA (159+), Git, RESTful APIs.",
    sectionId: "about",
    keywords: ["skills", "tech stack", "languages", "python", "react", "nextjs", "node", "mongo", "tableau", "excel", "firebase", "tailwind", "machine learning", "ai", "tools"],
  },
  {
    id: "kb-project-zomato",
    category: "projects",
    title: "Project: Zomato Delivery Analytics",
    content: "An operational data analytics project analyzing 45,000+ delivery logs. Key findings: baseline delivery time averaged ~26 minutes with an average customer rating of 4.63. The project modeled the severe non-linear impact of weather (rain/storm) and traffic congestion, showing delivery delays escalating to ~47 minutes during multi-order peak congestion.",
    sectionId: "projects",
    keywords: ["zomato", "delivery", "analytics", "tableau", "45k", "congestion", "weather", "traffic", "4.63", "26 min", "delay"],
  },
  {
    id: "kb-project-exoplanet",
    category: "projects",
    title: "Project: NASA Exoplanet Discovery Analysis",
    content: "A scientific data analysis on 5,000+ NASA Exoplanet Archive records studying observational biases across 7 planetary detection techniques. It demonstrated that early radial velocity data was biased toward massive Hot Jupiters with short orbital periods, and confirmed Transit Method dominance (>70% of discoveries) post-2009 with Kepler and TESS.",
    sectionId: "projects",
    keywords: ["exoplanet", "nasa", "astronomy", "transit", "radial velocity", "5000", "bias", "observational", "looker", "tableau"],
  },
  {
    id: "kb-project-harmonix",
    category: "projects",
    title: "Project: Harmonix Music Platform",
    content: "A high-performance full-stack web audio player built with React, Context API, Tailwind CSS, and Firebase. Features dynamic track queuing, synchronized scrubber tracking at 60 FPS, cloud-synced liked playlists, and sub-120ms audio buffer latencies.",
    sectionId: "projects",
    keywords: ["harmonix", "music", "audio", "react", "firebase", "tailwind", "player", "playlist", "web audio"],
  },
  {
    id: "kb-project-wellora",
    category: "projects",
    title: "Project: Wellora Fitness & Habit Tracker",
    content: "A full-stack wellness and workout tracking application engineered with the MERN stack (React, Node.js, Express, MongoDB, Tailwind CSS). Incorporates secure JWT token authentication, streak tracking logic, and workout categorization with sub-95ms API response latency.",
    sectionId: "projects",
    keywords: ["wellora", "fitness", "workout", "mern", "express", "mongo", "node", "habits", "jwt"],
  },
  {
    id: "kb-certificates",
    category: "certificates",
    title: "Achievements, Certifications & Hackathons",
    content: "Neeraj holds accredited credentials and awards: 1) Google Data Analytics Professional Certificate (Coursera). 2) Hacktoberfest 2026 — 3rd Position nationally for contributions to the VAJRA high-performance project. 3) Appnova — Cognizance 2026 at IIT Roorkee. 4) AI Hackathon at Newton School of Technology. 5) Deloitte Australia Data Analytics Simulation on Forage. 6) Web Development Training by Internshala. 7) Programming with Python by Internshala. 8) 159+ LeetCode DSA benchmark. All links and badges are verified in Chamber 07 // The Gallery.",
    sectionId: "achievements",
    keywords: ["achievements", "certificates", "certification", "hacktoberfest", "vajra", "iit roorkee", "cognizance", "hackathon", "deloitte", "forage", "google", "coursera", "internshala", "credentials"],
  },
  {
    id: "kb-hire-me",
    category: "goals",
    title: "Why Hire Neeraj Singh?",
    content: "Neeraj combines rigorous Computer Science foundations (159+ LeetCode DSA problems) with proven hands-on delivery: building full-stack web applications (Harmonix, Wellora), analyzing real-world datasets (45K+ Zomato logs, 5K+ NASA planets), and architecting interactive AI prototypes. He is proactive, disciplined (483+ hours logged), and eager to contribute to forward-thinking AI engineering teams.",
    sectionId: "contact",
    keywords: ["hire", "why hire", "fit", "internship", "strengths", "value", "opportunities", "join"],
  },
  {
    id: "kb-contact",
    category: "contact",
    title: "Contact & Social Profiles",
    content: "Reach Neeraj via email at neeraj140805@gmail.com. Check his GitHub at https://github.com/Neeraj-singh140805, LinkedIn at https://www.linkedin.com/in/neeraj-singh-496205315/, and LeetCode at https://leetcode.com/u/NeerajSingh1/.",
    sectionId: "contact",
    keywords: ["contact", "email", "github", "linkedin", "socials", "reach", "message"],
  },
];
