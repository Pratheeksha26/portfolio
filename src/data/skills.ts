import type { IconType } from "react-icons";
import {
  SiAndroid,
  SiDocker,
  SiDotnet,
  SiGit,
  SiGooglegemini,
  SiGradle,
  SiHuggingface,
  SiKeras,
  SiKotlin,
  SiNumpy,
  SiOllama,
  SiPandas,
  SiPython,
  SiPytorch,
  SiReact,
  SiScikitlearn,
  SiSharp,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
  SiVercel,
} from "react-icons/si";

export interface SkillItem {
  name: string;
  icon?: IconType;
  usedIn?: { label: string; slug: string };
}

export interface SkillGroup {
  title: string;
  items: SkillItem[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Languages",
    items: [
      {
        name: "Python",
        icon: SiPython,
        usedIn: { label: "Multi-Modal RAG", slug: "multimodal-rag-system" },
      },
      {
        name: "TypeScript",
        icon: SiTypescript,
      },
      {
        name: "C#",
        icon: SiSharp,
        usedIn: { label: "Grievance Tracker", slug: "grievance-tracker" },
      },
      {
        name: "Kotlin",
        icon: SiKotlin,
        usedIn: { label: "Tailor Service", slug: "tailor-service" },
      },
      {
        name: "SQL",
        usedIn: { label: "Grievance Tracker", slug: "grievance-tracker" },
      },
    ],
  },
  {
    title: "ML / AI",
    items: [
      {
        name: "PyTorch",
        icon: SiPytorch,
      },
      {
        name: "TensorFlow",
        icon: SiTensorflow,
      },
      {
        name: "Scikit-Learn",
        icon: SiScikitlearn,
        usedIn: { label: "Sentiment Analysis", slug: "sentiment-analysis" },
      },
      {
        name: "Hugging Face",
        icon: SiHuggingface,
      },
      {
        name: "Keras",
        icon: SiKeras,
      },
      {
        name: "Ollama",
        icon: SiOllama,
        usedIn: { label: "Multi-Modal RAG", slug: "multimodal-rag-system" },
      },
      {
        name: "Gemini AI",
        icon: SiGooglegemini,
        usedIn: { label: "CareerGuide AI", slug: "careerguide-ai" },
      },
      {
        name: "Multi-Agent Systems",
        usedIn: { label: "Multi-Modal RAG", slug: "multimodal-rag-system" },
      },
    ],
  },
  {
    title: "Data",
    items: [
      {
        name: "Pandas",
        icon: SiPandas,
        usedIn: { label: "Movie RecSys", slug: "movie-recommendation-system" },
      },
      {
        name: "NumPy",
        icon: SiNumpy,
      },
      {
        name: "Pinecone (Vector DB)",
        usedIn: { label: "Multi-Modal RAG", slug: "multimodal-rag-system" },
      },
      {
        name: "TF-IDF & Cosine Similarity",
        usedIn: { label: "Movie RecSys", slug: "movie-recommendation-system" },
      },
      {
        name: "SQL Server",
        usedIn: { label: "Grievance Tracker", slug: "grievance-tracker" },
      },
    ],
  },
  {
    title: "Web / Backend",
    items: [
      {
        name: "React",
        icon: SiReact,
        usedIn: { label: "CareerGuide AI", slug: "careerguide-ai" },
      },
      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
        usedIn: { label: "CareerGuide AI", slug: "careerguide-ai" },
      },
      {
        name: "ASP.NET",
        icon: SiDotnet,
        usedIn: { label: "Grievance Tracker", slug: "grievance-tracker" },
      },
      {
        name: "REST APIs",
        usedIn: { label: "Multi-Modal RAG", slug: "multimodal-rag-system" },
      },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "Git", icon: SiGit },
      { name: "Docker", icon: SiDocker },
      {
        name: "Vercel",
        icon: SiVercel,
        usedIn: { label: "CareerGuide AI", slug: "careerguide-ai" },
      },
      {
        name: "Android SDK",
        icon: SiAndroid,
        usedIn: { label: "Tailor Service", slug: "tailor-service" },
      },
      {
        name: "Gradle",
        icon: SiGradle,
        usedIn: { label: "Tailor Service", slug: "tailor-service" },
      },
      { name: "CI/CD" },
    ],
  },
];
