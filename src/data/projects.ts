import { PROJECT_INFO, type ProjectInfo } from "./projectinfo";

export type ProjectStatus = "live" | "archived" | "wip";
export type ProjectCategory = "AI/ML" | "Full-Stack" | "Mobile";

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
  // Fallback card links; projectinfo.ts owns the canonical project links.
  links: {
    github?: string;
    live?: string;
    demoVideo?: string;
  };
  // Fallback card media; projectinfo.ts owns the canonical cover and architecture.
  media?: {
    cover?: string;
    gallery?: string[];
    architecture?: string;
  };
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
      cover: "/projects/careerguide-ai.jpg",
      architecture: "/diagrams/careerguide-ai.svg",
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
      cover: "/projects/multimodal-rag-system.jpg",
      architecture: "/diagrams/multimodal-rag-system.svg",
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
      cover: "/projects/phoenix-aesthetics.jpg",
      architecture: "/diagrams/phoenix-aesthetics.svg",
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
    media: {
      cover: "/projects/sentiment-analysis.svg",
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
    media: {
      cover: "/projects/movie-recommendation-system.svg",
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
    media: {
      cover: "/projects/tailor-service.svg",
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
    media: {
      cover: "/projects/grievance-tracker.svg",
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
      ...info.media,
      architecture: info.architecture?.diagram ?? project.media?.architecture,
    },
    info,
  };
}
