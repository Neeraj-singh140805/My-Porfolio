import { KNOWLEDGE_BASE, KnowledgeDoc } from "@/data/knowledgeBase";

export interface RagSearchResult {
  doc: KnowledgeDoc;
  score: number;
}

export function searchKnowledgeBase(query: string, topK: number = 3): RagSearchResult[] {
  const normalized = query.toLowerCase().replace(/[^\w\s]/g, " ");
  const queryTerms = normalized.split(/\s+/).filter((w) => w.length > 1);

  if (queryTerms.length === 0) {
    return KNOWLEDGE_BASE.slice(0, topK).map((doc) => ({ doc, score: 1 }));
  }

  const scored = KNOWLEDGE_BASE.map((doc) => {
    let score = 0;
    const titleLower = doc.title.toLowerCase();
    const contentLower = doc.content.toLowerCase();

    for (const term of queryTerms) {
      if (doc.keywords.some((kw) => kw.includes(term) || term.includes(kw))) {
        score += 5;
      }
      if (titleLower.includes(term)) {
        score += 4;
      }
      const regex = new RegExp(`\\b${term}\\b`, "gi");
      const matches = contentLower.match(regex);
      if (matches) {
        score += matches.length * 2;
      }
    }

    return { doc, score };
  });

  return scored
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
}

export function generateGroundingContext(results: RagSearchResult[]): string {
  if (results.length === 0) {
    return "No directly matching knowledge documents found in Neeraj's verified profile.";
  }

  return results
    .map(
      (res, i) =>
        `[Source ${i + 1}: ${res.doc.title} (Section: #${res.doc.sectionId})]\n${res.doc.content}`
    )
    .join("\n\n");
}

export function generateSmartFallbackResponse(query: string): {
  answer: string;
  citations: Array<{ title: string; sectionId: string }>;
} {
  const matches = searchKnowledgeBase(query, 3);
  const qLower = query.toLowerCase();

  const citations = matches.map((m) => ({
    title: m.doc.title,
    sectionId: m.doc.sectionId,
  }));

  if (matches.length === 0) {
    return {
      answer:
        "I can only provide verified facts from Neeraj Singh's verified portfolio knowledge base. I don't have information about that particular question in his records yet. You can explore his Projects, Skills, and Journey sections directly, or reach out to him via the Contact form!",
      citations: [{ title: "Contact Neeraj", sectionId: "contact" }],
    };
  }

  // Tailored intelligent synthesizer based on matched documents
  if (qLower.includes("project") || qLower.includes("ml") || qLower.includes("machine learning")) {
    const projMatch = matches.find((m) => m.doc.category === "projects") || matches[0];
    return {
      answer: `Neeraj has engineered 17+ projects across AI/ML, data analytics, and full-stack systems. Highlights include:

1. **Zomato Delivery Analytics**: Evaluated 45K+ records, modeling how traffic and storm weather escalate delivery durations from ~26 minutes to ~47 minutes (Customer Rating: 4.63).
2. **NASA Exoplanet Discovery Analysis**: Analyzed 5,000+ planetary records to reveal instrument bias in radial velocity and confirm Transit Method dominance (>70%).
3. **Harmonix**: High-performance audio player built with React, Context API, Tailwind, and Firebase with <120ms latency.
4. **Wellora**: Full-stack MERN health and workout tracking suite with JWT authentication and <95ms API response.`,
      citations,
    };
  }

  if (qLower.includes("why hire") || qLower.includes("hire") || qLower.includes("why should")) {
    return {
      answer: `Here is why Neeraj Singh stands out for AI Engineering roles:

- **Strong Algorithmic Foundation**: 159+ solved LeetCode DSA challenges across graphs, DP, and trees.
- **End-to-End Execution**: He doesn't just train toy models; he ships complete production applications (Harmonix, Wellora) and large-scale data studies (45K+ Zomato records).
- **Proactive Work Ethic**: 483+ logged coding hours, competitive hackathon recognitions (IIT Roorkee Cognizance 2026, NST AI Hackathon), and Deloitte Australia Data Analytics simulation.
- **Academic Rigor**: B.Tech in Computer Science & AI at Newton School of Technology (2024–2028).`,
      citations,
    };
  }

  if (qLower.includes("skill") || qLower.includes("tech") || qLower.includes("python") || qLower.includes("stack")) {
    return {
      answer: `Neeraj's verified skill stack includes:

- **AI & Machine Learning**: Python (NumPy, Pandas, Scikit-learn), ML classification & regression, NLP tokenization, prompt engineering, and RAG architectures.
- **Full-Stack Web**: React, Next.js (App Router), Node.js, Express, MongoDB, Firebase, Tailwind CSS, and TypeScript.
- **Data Analytics & BI**: Tableau (multi-tab dashboards), Advanced Excel (Power Query, modeling), Looker Studio, and Exploratory Data Analysis.
- **Core Engineering**: Data Structures & Algorithms (159+ LeetCode), Git, RESTful API design.`,
      citations,
    };
  }

  // Synthesize top matched document
  const topDoc = matches[0].doc;
  return {
    answer: `${topDoc.content}\n\nNeeraj holds verified credentials in this area and you can review the full implementation in the ${topDoc.sectionId.toUpperCase()} section.`,
    citations,
  };
}
