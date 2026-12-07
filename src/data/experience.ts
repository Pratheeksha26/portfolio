export interface ExperienceEntry {
  role: string;
  company: string;
  gesture: "wave" | "cheer";
  location: string;
  period: string;
  summary: string;
  bullets: string[];
  tech: string[];
}

export const EXPERIENCES: ExperienceEntry[] = [
  {
    role: "Data Science Intern",
    company: "Sabudh Foundation",
    gesture: "wave",
    location: "Remote",
    period: "Jan 2025 – Jun 2025",
    summary:
      "Built LLM-backed retrieval pipelines and backend APIs for document and video analysis.",
    bullets: [
      "Built a multi-modal RAG pipeline for PDF document analysis and YouTube transcript parsing.",
      "Implemented semantic search with Pinecone and local LLM orchestration via Ollama.",
      "Created API endpoints and tuned retrieval efficiency for reliable end-to-end execution.",
    ],
    tech: ["Python", "Pinecone", "Ollama", "Multi-Agent Systems", "REST APIs"],
  },
  {
    role: "Data Science Intern",
    company: "Zephyr Technologies & Solutions PVT LTD",
    gesture: "cheer",
    location: "Mangalore",
    period: "Jul 2024 – Aug 2024",
    summary:
      "Developed supervised learning and NLP pipelines for consumer review analytics.",
    bullets: [
      // TODO(pratheeksha): Confirm dataset size, split, and evaluation setup for 91.2% validation accuracy
      "Built a sentiment classification model for e-commerce reviews (reported 91.2% validation accuracy).",
      "Benchmarked ensemble classifiers and integrated the selected model into a backend workflow.",
      "Automated preprocessing steps including text cleaning, feature extraction, and class weighting.",
    ],
    tech: ["Python", "Scikit-Learn", "Naive Bayes", "Random Forest", "SVM"],
  },
];
