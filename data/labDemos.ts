export interface TokenVisualizerWord {
  id: number;
  token: string;
  tokenId: number;
  color: string;
  byteLength: number;
}

export const SAMPLE_TEXTS_FOR_TOKENIZER = [
  "Large language models predict the next token using transformer attention.",
  "Neeraj Singh builds intelligent systems at Newton School of Technology.",
  "Retrieval-Augmented Generation (RAG) grounds LLM outputs in verified facts.",
  "Convolutional and recurrent layers process sequential high-dimensional inputs.",
];

export const TOKEN_COLOR_PALETTE = [
  "rgba(56, 189, 248, 0.2)",
  "rgba(168, 85, 247, 0.2)",
  "rgba(6, 182, 212, 0.2)",
  "rgba(244, 63, 94, 0.2)",
  "rgba(245, 158, 11, 0.2)",
  "rgba(16, 185, 129, 0.2)",
  "rgba(129, 140, 248, 0.2)",
];

export interface SentimentAnalysisResult {
  text: string;
  sentiment: "Positive" | "Neutral" | "Negative";
  score: number; // 0 to 1
  tokens: Array<{ word: string; weight: number }>;
  probabilities: {
    positive: number;
    neutral: number;
    negative: number;
  };
}

export const PRESET_SENTIMENT_QUERIES = [
  "This AI engineering portfolio demonstrates exceptional attention to detail and technical craftsmanship!",
  "The system experienced minor latency during peak traffic congestion under storm conditions.",
  "The data pipeline processed 45,000 records smoothly and produced clean actionable KPI reports.",
  "The algorithm struggled with noisy observational bias until unit standardization was implemented.",
];
