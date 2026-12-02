"use client";

import React, { useState } from "react";
import Link from "next/link";
import { GlobalShell } from "@/components/layout/GlobalShell";
import { ArrowRight, Search, Terminal } from "lucide-react";

type ToolsetCategory =
  | "ALL"
  | "LANGUAGES"
  | "FRONTEND"
  | "BACKEND"
  | "AI-ML"
  | "DATABASES"
  | "DEV-TOOLS";

interface ToolsetNode {
  id: string;
  name: string;
  category: ToolsetCategory;
  categoryLabel: string;
  whatUsedFor: string;
  howUsed: string;
  relatedProjectName: string;
  relatedProjectId: string;
  implementationExample: string;
  glowColor: string;
}

const TOOLSET_NODES: ToolsetNode[] = [
  // Languages
  {
    id: "python",
    name: "Python",
    category: "LANGUAGES",
    categoryLabel: "Programming Languages",
    whatUsedFor: "Mathematical computing, ML pipeline engineering, data cleansing, and backprop modeling.",
    howUsed: "Engineered automated data transformations, vectorized calculations using NumPy/Pandas, and evaluated regression metrics.",
    relatedProjectName: "Zomato Congestion Analytics & NASA Exoplanets",
    relatedProjectId: "zomato-analytics",
    implementationExample: "df['weather_encoded'] = pd.Categorical(df['Weatherconditions']).codes",
    glowColor: "#E1E4E8",
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "LANGUAGES",
    categoryLabel: "Programming Languages",
    whatUsedFor: "Strict static typing, interface contracts, and runtime schema validation with Zod.",
    howUsed: "Prevented runtime errors across full-stack Next.js routes, API handler payloads, and 3D component props.",
    relatedProjectName: "Wellora & The Forge Architecture",
    relatedProjectId: "wellora-fitness",
    implementationExample: "export type ProjectMetric = { label: string; value: string };",
    glowColor: "#FFFFFF",
  },
  {
    id: "javascript",
    name: "JavaScript (ES6+)",
    category: "LANGUAGES",
    categoryLabel: "Programming Languages",
    whatUsedFor: "Asynchronous runtime loops, Web Audio API processing, and browser event listeners.",
    howUsed: "Handled Web Audio buffers, requestAnimationFrame updates, and decoupled rendering pipelines.",
    relatedProjectName: "Harmonix Audio Platform",
    relatedProjectId: "harmonix-music",
    implementationExample: "audioCtx.decodeAudioData(arrayBuffer, (buffer) => { ... });",
    glowColor: "#E1E4E8",
  },
  {
    id: "sql",
    name: "SQL & Relational Queries",
    category: "LANGUAGES",
    categoryLabel: "Programming Languages",
    whatUsedFor: "Structured relational querying, subqueries, group by aggregations, and window joins.",
    howUsed: "Wrote analytical queries during university coursework and database indexing studies.",
    relatedProjectName: "Newton School Computer Science Curriculum",
    relatedProjectId: "zomato-analytics",
    implementationExample: "SELECT delivery_tier, AVG(time_taken) FROM deliveries GROUP BY delivery_tier;",
    glowColor: "#E1E4E8",
  },
  {
    id: "dsa-core",
    name: "DSA Problem-Solving (159+ LeetCode)",
    category: "LANGUAGES",
    categoryLabel: "Algorithmic Disciplines",
    whatUsedFor: "Asymptotic complexity minimization, memory-conscious data structures, and edge-case anticipation.",
    howUsed: "Solved 159+ verified challenges across Binary Trees, Dynamic Programming, Graphs, Two Pointers, and Binary Search.",
    relatedProjectName: "Verified LeetCode Profile (@NeerajSingh1)",
    relatedProjectId: "wellora-fitness",
    implementationExample: "O(V + E) BFS/DFS traversal and O(N log N) divide-and-conquer partitions.",
    glowColor: "#FFFFFF",
  },

  // Frontend
  {
    id: "react",
    name: "React 18 & Next.js 14",
    category: "FRONTEND",
    categoryLabel: "Frontend Architecture",
    whatUsedFor: "Server Components, App Router, Concurrent Mode, and responsive viewports.",
    howUsed: "Engineered scalable client applications with zero layout shift, code splitting, and memoized hooks.",
    relatedProjectName: "The Forge Portfolio & Harmonix",
    relatedProjectId: "harmonix-music",
    implementationExample: "useMemo(() => searchKnowledgeBase(ragQuery, 4), [ragQuery])",
    glowColor: "#FFFFFF",
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "FRONTEND",
    categoryLabel: "Frontend Architecture",
    whatUsedFor: "Design tokens, fluid typography with clamp(), and responsive dark industrial compositions.",
    howUsed: "Crafted accessible, high-contrast dark metallic themes without bloated CSS dependencies.",
    relatedProjectName: "Wellora Fitness & Harmonix",
    relatedProjectId: "wellora-fitness",
    implementationExample: "font-size: clamp(2.75rem, 8vw, 7.5rem);",
    glowColor: "#E1E4E8",
  },
  {
    id: "threejs",
    name: "Three.js & React Three Fiber",
    category: "FRONTEND",
    categoryLabel: "3D WebGL Engineering",
    whatUsedFor: "Parametric geometries, custom physical shaders, volumetric lighting, and damped mouse inertia.",
    howUsed: "Engineered the multi-ring mechanical portal and ambient floating particles running at 60 FPS.",
    relatedProjectName: "The Forge 3D Mechanical Portal",
    relatedProjectId: "harmonix-music",
    implementationExample: "camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.04);",
    glowColor: "#FFFFFF",
  },

  // Backend
  {
    id: "nodejs",
    name: "Node.js & Express.js",
    category: "BACKEND",
    categoryLabel: "Backend & Systems",
    whatUsedFor: "REST API routing, middleware chaining, and stateless JWT token authentication.",
    howUsed: "Built production CRUD backends with structured controller layers, error middleware, and input sanitization.",
    relatedProjectName: "Wellora MERN Backend Service",
    relatedProjectId: "wellora-fitness",
    implementationExample: "router.post('/login', validateAuth, authController.login);",
    glowColor: "#E1E4E8",
  },
  {
    id: "jwt-auth",
    name: "JWT Authentication & Security",
    category: "BACKEND",
    categoryLabel: "Backend & Systems",
    whatUsedFor: "Cryptographic JSON Web Tokens, bcrypt password hashing, and role-based route guard middleware.",
    howUsed: "Implemented secure token expiry, authorization headers, and protected resource routing.",
    relatedProjectName: "Wellora User Auth Architecture",
    relatedProjectId: "wellora-fitness",
    implementationExample: "jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => { ... });",
    glowColor: "#E1E4E8",
  },

  // AI/ML
  {
    id: "pytorch",
    name: "PyTorch & Tensor Computing",
    category: "AI-ML",
    categoryLabel: "Artificial Intelligence & ML",
    whatUsedFor: "Neural network architecture definition, custom loss optimization, and forward-backward autograd loops.",
    howUsed: "Trained multi-layer perceptrons, inspected gradient flow, and calculated tensor dimensionality transformations.",
    relatedProjectName: "AI Research Workspace Demos",
    relatedProjectId: "ai-lab",
    implementationExample: "loss.backward(); optimizer.step(); optimizer.zero_grad();",
    glowColor: "#FFFFFF",
  },
  {
    id: "scikit-learn",
    name: "Scikit-Learn & ML Modeling",
    category: "AI-ML",
    categoryLabel: "Artificial Intelligence & ML",
    whatUsedFor: "Linear and logistic regression, Random Forests, train-test splitting, and evaluation metrics.",
    howUsed: "Evaluated Mean Squared Error, R² scores, and confusion matrices during predictive model development.",
    relatedProjectName: "Zomato Predictive Delivery Modeling",
    relatedProjectId: "zomato-analytics",
    implementationExample: "model = RandomForestRegressor(n_estimators=100).fit(X_train, y_train)",
    glowColor: "#E1E4E8",
  },
  {
    id: "rag-nlp",
    name: "RAG & Vector Retrieval",
    category: "AI-ML",
    categoryLabel: "Artificial Intelligence & ML",
    whatUsedFor: "Retrieval-augmented generation, cosine similarity searching, and grounded document synthesis.",
    howUsed: "Engineered client-side vector search matching user questions against indexed markdown chunks.",
    relatedProjectName: "Neeraj.AI RAG Engine",
    relatedProjectId: "ai-lab",
    implementationExample: "cosine_similarity = dot(q, d) / (norm(q) * norm(d))",
    glowColor: "#FFFFFF",
  },

  // Databases
  {
    id: "mongodb",
    name: "MongoDB Atlas",
    category: "DATABASES",
    categoryLabel: "Databases & Persistence",
    whatUsedFor: "Document store, compound indexing, aggregation pipelines, and atomic $inc/$set updates.",
    howUsed: "Optimized user workout history queries by ~65% using targeted compound indices on userId and timestamp.",
    relatedProjectName: "Wellora Fitness Platform",
    relatedProjectId: "wellora-fitness",
    implementationExample: "workoutSchema.index({ userId: 1, date: -1 });",
    glowColor: "#E1E4E8",
  },
  {
    id: "firebase-db",
    name: "Firebase Cloud Firestore",
    category: "DATABASES",
    categoryLabel: "Databases & Persistence",
    whatUsedFor: "Realtime client synchronization, cloud user track bookmarks, and sub-100ms sync.",
    howUsed: "Configured optimistic offline cache so user actions feel instantaneous without UI stutter.",
    relatedProjectName: "Harmonix Audio Platform",
    relatedProjectId: "harmonix-music",
    implementationExample: "onSnapshot(doc(db, 'users', userId), (snap) => { ... });",
    glowColor: "#E1E4E8",
  },

  // Developer Tools & BI
  {
    id: "tableau",
    name: "Tableau Multi-Dashboards",
    category: "DEV-TOOLS",
    categoryLabel: "Developer Tools & BI",
    whatUsedFor: "Enterprise KPI visualization, calculated fields, parameter filters, and executive reporting.",
    howUsed: "Published interactive delivery SLA dashboards for 45,000+ Zomato trips and NASA discovery archives.",
    relatedProjectName: "Zomato Tableau Dashboard",
    relatedProjectId: "zomato-analytics",
    implementationExample: "IF [Weatherconditions] = 'Fog' THEN [Time_taken(min)] * 1.35 END",
    glowColor: "#FFFFFF",
  },
  {
    id: "git",
    name: "Git & GitHub",
    category: "DEV-TOOLS",
    categoryLabel: "Developer Tools & BI",
    whatUsedFor: "Distributed version control, atomic branching, pull requests, and open-source collaboration.",
    howUsed: "Maintains clean commit histories, markdown documentation, and verifiable project repositories.",
    relatedProjectName: "All 17+ Software Repositories",
    relatedProjectId: "zomato-analytics",
    implementationExample: "git checkout -b feature/web-audio-clock && git commit -m '...'",
    glowColor: "#E1E4E8",
  },
];

export default function TechStackPage() {
  const [selectedCategory, setSelectedCategory] = useState<ToolsetCategory>("ALL");
  const [activeNode, setActiveNode] = useState<ToolsetNode>(TOOLSET_NODES[0]);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredNodes = TOOLSET_NODES.filter((n) => {
    const matchesCategory = selectedCategory === "ALL" || n.category === selectedCategory;
    const matchesSearch =
      n.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.whatUsedFor.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <GlobalShell>
      <div className="relative min-h-screen text-[#FFFFFF] px-6 sm:px-12 lg:px-20 py-12 max-w-7xl mx-auto space-y-16">
        {/* Editorial Heading: The Engineering Toolset */}
        <section className="space-y-4 max-w-4xl pt-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#17191D] border border-[#E1E4E8]/30 text-[10px] font-mono text-[#FFFFFF]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E1E4E8] animate-ping" />
            <span>THE ENGINEERING TOOLSET // SPATIAL MATRIX</span>
          </div>

          <h1 className="text-5xl sm:text-7xl font-black tracking-tight text-[#FFFFFF] font-sans uppercase leading-[0.9]">
            ENGINEERING
            <br />
            <span className="forge-chrome-text">TOOLSET.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#AEB4BC] leading-relaxed font-sans max-w-2xl font-light">
            Every technology in my stack is grounded in actual production projects, verified coursework, and 483+ programming hours. No fabricated percentage bars—only empirical implementation.
          </p>

          {/* Search & Category Filter */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4">
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-[#AEB4BC] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search tools &amp; frameworks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded bg-[#17191D] border border-white/10 text-xs text-[#FFFFFF] placeholder:text-[#AEB4BC]/40 focus:border-[#E1E4E8] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: "ALL", label: "All" },
                { id: "LANGUAGES", label: "Languages" },
                { id: "FRONTEND", label: "Frontend" },
                { id: "BACKEND", label: "Backend" },
                { id: "AI-ML", label: "AI & ML" },
                { id: "DATABASES", label: "Databases" },
                { id: "DEV-TOOLS", label: "Tools & BI" },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id as any)}
                  className={`px-3.5 py-1.5 rounded text-xs font-mono tracking-wider transition-all ${
                    selectedCategory === cat.id
                      ? "bg-[#E1E4E8] text-[#050505] font-bold shadow-[0_0_15px_rgba(225,228,232,0.4)]"
                      : "bg-[#17191D] border border-white/10 text-[#AEB4BC] hover:text-[#FFFFFF]"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Selected Technology Inspection Telemetry Card */}
        <section className="forge-metal-panel rounded-2xl p-6 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full shadow-[0_0_8px_currentColor]"
                  style={{ backgroundColor: activeNode.glowColor, color: activeNode.glowColor }}
                />
                <span className="text-xs font-mono text-[#FFFFFF] font-bold uppercase tracking-wider">
                  {activeNode.categoryLabel}
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#FFFFFF] font-sans">
                {activeNode.name}
              </h2>
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#E1E4E8] text-[#050505] text-xs font-mono font-bold hover:brightness-110 transition-all shadow-[0_0_15px_rgba(225,228,232,0.3)]"
            >
              <span>Explore Associated Projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Left Column: What It's Used For & How Used (7 cols) */}
            <div className="md:col-span-7 space-y-5">
              <div className="space-y-2">
                <div className="text-xs font-mono uppercase tracking-wider text-[#E1E4E8]">
                  What It Is Used For:
                </div>
                <p className="text-sm text-[#FFFFFF] leading-relaxed font-sans font-light">
                  {activeNode.whatUsedFor}
                </p>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-mono uppercase tracking-wider text-[#E1E4E8]">
                  How I Have Used It:
                </div>
                <p className="text-xs sm:text-sm text-[#E1E4E8] leading-relaxed font-sans font-light">
                  {activeNode.howUsed}
                </p>
              </div>

              {/* Real Implementation Example */}
              <div className="p-4 rounded bg-[#050505] border border-white/10 space-y-1.5">
                <div className="text-[10px] font-mono text-[#FFFFFF] uppercase tracking-wider flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-[#E1E4E8]" />
                  <span>Real Implementation Excerpt:</span>
                </div>
                <pre className="font-mono text-xs text-[#E1E4E8] overflow-x-auto p-2 bg-[#17191D] rounded border border-white/5">
                  <code>{activeNode.implementationExample}</code>
                </pre>
              </div>
            </div>

            {/* Right Column: Associated Project Metadata (5 cols) */}
            <div className="md:col-span-5 p-5 rounded bg-[#050505] border border-white/10 space-y-4">
              <div className="text-xs font-mono text-[#FFFFFF] uppercase tracking-widest">
                Verification &amp; Telemetry
              </div>
              <div className="space-y-2 text-xs font-mono">
                <div className="p-3 rounded bg-[#17191D] border border-white/5 space-y-1">
                  <div className="text-[10px] text-[#AEB4BC] uppercase">Primary Associated Project</div>
                  <div className="text-sm font-bold text-[#FFFFFF]">{activeNode.relatedProjectName}</div>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded bg-[#17191D]">
                  <span className="text-[#AEB4BC]">Practical Standard:</span>
                  <span className="text-[#FFFFFF] font-bold">Production / Coursework</span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded bg-[#17191D]">
                  <span className="text-[#AEB4BC]">Verification Status:</span>
                  <span className="text-[#E1E4E8] font-bold">100% On-Record</span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded bg-[#17191D]">
                  <span className="text-[#AEB4BC]">Algorithmic Baseline:</span>
                  <span className="text-[#FFFFFF] font-bold">159+ LeetCode Solved</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Matrix of Toolset Nodes */}
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <div className="text-xs font-mono text-[#E1E4E8] uppercase tracking-widest">
                TOOLSET NODES
              </div>
              <h3 className="text-2xl font-bold text-[#FFFFFF] mt-1 font-sans">
                Select Any Tool to Inspect
              </h3>
            </div>
            <span className="text-xs font-mono text-[#AEB4BC]">
              {filteredNodes.length} Verified Technologies
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredNodes.map((n) => {
              const isSelected = activeNode.id === n.id;
              return (
                <div
                  key={n.id}
                  onClick={() => setActiveNode(n)}
                  className={`cursor-pointer p-4 rounded border transition-all flex flex-col justify-between space-y-3 group ${
                    isSelected
                      ? "bg-[#17191D] border-[#E1E4E8] shadow-[0_0_20px_rgba(225,228,232,0.25)]"
                      : "bg-[#17191D] border-white/10 hover:border-[#E1E4E8]/40 hover:bg-[#17191D]"
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: n.glowColor }}
                      />
                      <span className="text-[10px] font-mono text-[#AEB4BC]">
                        {n.category}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-[#FFFFFF] group-hover:text-[#FFFFFF] transition-colors font-mono">
                      {n.name}
                    </h4>

                    <p className="text-[11px] text-[#AEB4BC] line-clamp-2 font-sans font-light">
                      {n.whatUsedFor}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-mono">
                    <span className="text-[#AEB4BC] truncate max-w-[130px]">
                      {n.relatedProjectName.split(" ")[0]}
                    </span>
                    <span className="text-[#FFFFFF] font-semibold group-hover:translate-x-1 transition-transform">
                      {isSelected ? "Active ›" : "Inspect ›"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </GlobalShell>
  );
}
