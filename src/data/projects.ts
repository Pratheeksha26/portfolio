import { PROJECT_INFO, type ProjectInfo } from "./projectinfo";

export type ProjectStatus = "live" | "archived" | "wip";
export type ProjectCategory = "AI/ML" | "Full-Stack" | "Mobile";

export interface ProjectCaseStudy {
  problem: string;
  approach: string[];
  stack: string[];
  result: string;
  learnings?: string;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  year: string;
  role?: string;
  category: ProjectCategory;
  status?: ProjectStatus;
  featured: boolean;
  tags: string[];
  links: {
    github?: string;
    live?: string;
    demoVideo?: string;
  };
  media?: {
    cover?: string;
    gallery?: string[];
    architecture?: string;
  };
  caseStudy?: ProjectCaseStudy;
}

export const PROJECTS: Project[] = [
  {
    slug: "careerguide-ai",
    title: "CareerGuide AI",
    summary:
      "A web app for students and early-career engineers to generate tailored learning roadmaps, practice aptitude modules, and synthesize study material using Gemini AI.",
    year: "2025",
    role: "Full-stack & AI Engineer",
    category: "AI/ML",
    status: "live",
    featured: true,
    tags: ["React", "Tailwind CSS", "Gemini AI", "Vercel"],
    links: {
      github: "https://github.com/Pratheeksha26/career_guide-ai",
      live: "https://career-guide-ai-beta.vercel.app",
    },
    media: {
      // TODO(pratheeksha): Add cover screenshot or demo video at public/projects/careerguide-ai.png or public/demos/careerguide-ai.mp4
      // TODO(pratheeksha): Export Excalidraw architecture diagram to public/diagrams/careerguide-ai.svg
      architecture: "/diagrams/careerguide-ai.svg",
    },
    caseStudy: {
      problem:
        "Students preparing for technical roles often bounce between disconnected roadmap lists, aptitude prep sites, and static study notes without a single structured workspace.",
      approach: [
        "Built a React and Tailwind interface structured around personalized career roadmaps, aptitude training modules, and study material synthesis.",
        "Integrated Gemini AI to generate structured learning paths and topic summaries on demand.",
        "Deployed the frontend on Vercel for instant browser access.",
      ],
      stack: ["React", "Tailwind CSS", "Gemini AI", "Vercel"],
      result:
        "Deployed live at career-guide-ai-beta.vercel.app. TODO(pratheeksha): Add user feedback or usage observations once available.",
      learnings:
        "TODO(pratheeksha): Add 2–3 sentences on prompt structuring and UI lessons from building CareerGuide AI.",
    },
  },
  {
    slug: "multimodal-rag-system",
    title: "Multi-Modal RAG System",
    summary:
      "Built during my Sabudh Foundation internship: a retrieval pipeline combining document indexing, YouTube transcript extraction, and natural-language-to-SQL querying.",
    year: "2025",
    role: "Data Science Intern · Sabudh Foundation",
    category: "AI/ML",
    featured: true,
    tags: ["Python", "Pinecone", "Ollama", "Multi-Agent Systems", "NL-to-SQL"],
    links: {
      github:
        "https://github.com/Pratheeksha26/passion-project-doc-analysis-using-llms",
    },
    media: {
      // TODO(pratheeksha): Add cover screenshot or demo video at public/projects/multimodal-rag.png or public/demos/multimodal-rag.mp4
      // TODO(pratheeksha): Export Excalidraw architecture diagram to public/diagrams/multimodal-rag-system.svg
      architecture: "/diagrams/multimodal-rag-system.svg",
    },
    caseStudy: {
      problem:
        "Knowledge often lives across PDFs, long video recordings, and structured databases, forcing users to query each source separately.",
      approach: [
        "Architected a multi-modal retrieval pipeline handling PDF document chunks, YouTube transcript parsing, and NL-to-SQL translation.",
        "Indexed embeddings in Pinecone for semantic search and orchestrated local LLM inference using Ollama.",
        "Exposed backend API endpoints and tuned retrieval steps for end-to-end latency and reliability.",
      ],
      stack: ["Python", "Pinecone", "Ollama", "Multi-Agent Systems", "REST APIs"],
      result:
        "Delivered as a complete internship system uniting unstructured document/video retrieval with structured SQL querying. TODO(pratheeksha): Add benchmark latency or retrieval accuracy metrics if measured.",
      learnings:
        "TODO(pratheeksha): Add 2–3 sentences on chunking trade-offs, Pinecone indexing, and local Ollama orchestration.",
    },
  },
  {
    slug: "phoenix-aesthetics",
    title: "Phoenix Aesthetics",
    summary:
      "A skincare and fashion recommendation web app combining heuristic decision trees, Gemini Pro, and live SERP results for multi-step product guidance.",
    year: "2025",
    role: "Full-stack ML Engineer",
    category: "Full-Stack",
    featured: true,
    tags: ["Gemini Pro", "SERP API", "Decision Trees", "Python"],
    links: {
      github: "https://github.com/Pratheeksha26/Phoenix-Aesthetic",
    },
    media: {
      // TODO(pratheeksha): Add cover screenshot or demo video at public/projects/phoenix-aesthetics.png
      // TODO(pratheeksha): Export Excalidraw architecture diagram to public/diagrams/phoenix-aesthetics.svg
      architecture: "/diagrams/phoenix-aesthetics.svg",
    },
    caseStudy: {
      problem:
        "Generic LLM chatbots often hallucinate product suggestions without grounding recommendations in structured user constraints or live product listings.",
      approach: [
        "Combined decision-tree heuristics for structured attribute filtering with Gemini Pro conversational flows.",
        "Integrated SERP API queries to ground aesthetic and skincare suggestions in real-time search results.",
        "Coordinated specialized recommendation prompts across skincare and fashion use cases.",
      ],
      stack: ["Gemini Pro", "SERP API", "Decision Trees", "Python"],
      result:
        "Built an end-to-end prototype connecting heuristic filtering with live product lookup. TODO(pratheeksha): Deploy a live preview and add screenshots.",
      learnings:
        "TODO(pratheeksha): Add notes on combining deterministic decision rules with generative responses.",
    },
  },
  {
    slug: "sentiment-analysis",
    title: "Sentiment Analysis of Reviews",
    summary:
      "Trained and compared Naive Bayes, Random Forest, and SVM models to classify women's clothing e-commerce reviews during my Zephyr Technologies internship.",
    year: "2024",
    role: "Data Science Intern · Zephyr Technologies",
    category: "AI/ML",
    featured: false,
    tags: ["Python", "Naive Bayes", "Random Forest", "SVM", "Scikit-Learn"],
    links: {
      github: "https://github.com/Pratheeksha26/Sentiment_Analysis",
    },
    caseStudy: {
      problem:
        "E-commerce teams need reliable automated sentiment classification across noisy customer reviews to surface product feedback quickly.",
      approach: [
        "Built an automated text preprocessing pipeline covering noise removal, tokenization, and feature extraction.",
        "Trained and compared Naive Bayes, Random Forest, and SVM classifiers with class weighting.",
        "Integrated the top-performing classifier into a backend workflow for review scoring.",
      ],
      stack: ["Python", "Scikit-Learn", "Naive Bayes", "Random Forest", "SVM"],
      result:
        "Reported 91.2% validation accuracy across the e-commerce review evaluation set. TODO(pratheeksha): Confirm exact dataset name, sample count, train/test split, and class balance.",
      learnings:
        "TODO(pratheeksha): Add notes on handling class imbalance and model comparison.",
    },
  },
  {
    slug: "movie-recommendation-system",
    title: "Movie Recommendation System",
    summary:
      "Content-based recommendation engine computing TF-IDF vectors and cosine similarity across movie metadata to surface related titles.",
    year: "2024",
    role: "Academic Project",
    category: "AI/ML",
    featured: false,
    tags: ["Python", "TF-IDF", "Cosine Similarity", "Pandas"],
    links: {
      github: "https://github.com/Pratheeksha26/Ybi_foundation_project",
    },
    caseStudy: {
      problem:
        "Users looking for similar movies need fast content-based matching without requiring large historical user-rating matrices.",
      approach: [
        "Cleaned and combined movie metadata features in Pandas.",
        "Vectorized text features using TF-IDF and ranked candidate titles via cosine similarity.",
      ],
      stack: ["Python", "TF-IDF", "Cosine Similarity", "Pandas"],
      result:
        "Delivered interactive content-based movie recommendations. TODO(pratheeksha): Confirm what the previously listed '93% Relevance S-Score' measured before displaying any metric.",
      learnings:
        "TODO(pratheeksha): Add notes on feature selection for TF-IDF similarity.",
    },
  },
  {
    slug: "tailor-service",
    title: "Tailor Service",
    summary:
      "Native Android app in Kotlin for tailoring shops to track customer measurements, orders, and delivery schedules.",
    year: "2025",
    role: "Android Developer",
    category: "Mobile",
    featured: false,
    tags: ["Kotlin", "Android SDK", "Gradle"],
    links: {
      github: "https://github.com/Pratheeksha26/tailorservice",
    },
    caseStudy: {
      problem:
        "Local tailoring businesses frequently manage client measurements and order statuses on paper, leading to misplaced records and missed timelines.",
      approach: [
        "Built a native Android interface in Kotlin using the Android SDK and Gradle.",
        "Structured screens around customer profiles, measurement entries, and order tracking.",
      ],
      stack: ["Kotlin", "Android SDK", "Gradle"],
      result:
        "Packaged a native Android application for managing tailoring measurements and orders.",
      learnings:
        "TODO(pratheeksha): Add notes on Android state/persistence architecture used.",
    },
  },
  {
    slug: "grievance-tracker",
    title: "Grievance Tracker",
    summary:
      "Full-stack civic issue reporting platform with role-based access and status tracking built with C#, ASP.NET, and SQL Server.",
    year: "2025",
    role: "Full-stack Developer",
    category: "Full-Stack",
    featured: false,
    tags: ["C#", "ASP.NET", "SQL Server", "Bootstrap"],
    links: {
      github: "https://github.com/Pratheeksha26/GrievanceTracker",
    },
    caseStudy: {
      problem:
        "Citizens and administrators need a transparent, accountable workflow to submit civic complaints and monitor resolution progress.",
      approach: [
        "Built a web application in C# and ASP.NET backed by SQL Server.",
        "Implemented role-based access separating citizen submissions from administrative status updates.",
      ],
      stack: ["C#", "ASP.NET", "SQL Server", "Bootstrap"],
      result:
        "Implemented end-to-end submission, assignment, and resolution tracking backed by relational persistence.",
      learnings:
        "TODO(pratheeksha): Add notes on schema design or role authorization setup.",
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export type ProjectDetails = Project & {
  info?: ProjectInfo;
};

export function getProjectDetails(slug: string): ProjectDetails | undefined {
  const project = getProjectBySlug(slug);
  if (!project) return undefined;

  const info = PROJECT_INFO[slug];
  if (!info) return { ...project };

  return {
    ...project,
    year: info.year ?? project.year,
    role: info.role ?? project.role,
    links: {
      ...project.links,
      ...info.links,
    },
    media: {
      ...project.media,
      architecture: info.architecture?.diagram ?? project.media?.architecture,
    },
    info,
  };
}
