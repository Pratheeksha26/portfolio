export interface ProjectInfo {
  slug: string;
  tagline?: string;
  overview?: string;
  role?: string;
  team?: string;
  duration?: string;
  year?: string;
  features?: { title: string; detail?: string }[];
  challenges?: { problem: string; solution: string }[];
  decisions?: { decision: string; why: string }[];
  architecture?: { description?: string; diagram?: string };
  stack?: { name: string; why?: string }[];
  metrics?: { label: string; value: string; note?: string }[];
  gallery?: { src: string; alt: string; caption?: string }[];
  links?: {
    github?: string;
    live?: string;
    demoVideo?: string;
    paper?: string;
    other?: { label: string; url: string }[];
  };
  timeline?: { date: string; milestone: string }[];
  learnings?: string[];
  nextSteps?: string[];
  media?: {
    cover?: string;
  };
}

export const PROJECT_INFO: Record<string, ProjectInfo> = {
  "careerguide-ai": {
    slug: "careerguide-ai",
    tagline:
      "AI-powered career counseling, PDF resume analysis, mock interviews, and aptitude training.",
    overview:
      "A career guidance platform powered by AI that helps students and professionals navigate career paths through contextual counseling, PDF resume optimization, aptitude practice, and webcam-based mock interview simulations.",
    features: [
      {
        title: "AI Career Assistant",
        detail:
          "Contextual guidance on career choices, stream selections, and industry trends with persistent titled chat history and markdown formatting.",
      },
      {
        title: "Intelligent Resume Analyzer",
        detail:
          "Parses uploaded PDF resumes and returns AI feedback on skills, project highlights, and formatting with persistent storage.",
      },
      {
        title: "AI Mock Interviewer",
        detail:
          "Webcam and microphone simulation with Web Speech API real-time transcription, STAR-method evaluation, filler-word confidence analysis, posture/attire checks, and scorecards.",
      },
      {
        title: "2-Step Verification (2FA)",
        detail:
          "Email confirmation with 6-digit OTP codes via Nodemailer and stateless temporary verification tokens.",
      },
      {
        title: "Aptitude Training",
        detail:
          "Topic-wise quantitative, logical, verbal, and data interpretation practice with difficulty selection and progress tracking.",
      },
    ],
    architecture: {
      description:
        "React.js + Vite frontend communicating with a Node.js/Express REST API, JWT + Nodemailer 2FA, PostgreSQL/Sequelize persistence, and Groq Llama 3 inference.",
      diagram: "/diagrams/careerguide-ai.svg",
    },
    stack: [
      {
        name: "React.js & Vite",
        why: "Component-based UI and fast local dev/build workflow",
      },
      {
        name: "Node.js & Express",
        why: "API server handling auth, file uploads, and AI orchestration",
      },
      {
        name: "PostgreSQL & Sequelize",
        why: "Relational persistence with JSONB support for chat and interview records",
      },
      {
        name: "Groq API (Llama 3)",
        why: "Low-latency LLM inference for counseling, resume review, and interview scoring",
      },
      {
        name: "Nodemailer & JWT",
        why: "Stateless session auth and 6-digit email OTP verification",
      },
    ],
    links: {
      github: "https://github.com/Pratheeksha26/career_guide-ai",
      live: "https://career-guide-ai-beta.vercel.app",
    },
    media: { cover: "/projects/careerguide-ai.jpg" },
  },

  "multimodal-rag-system": {
    slug: "multimodal-rag-system",
    tagline:
      "Multi-agent RAG system uniting SEC filing QA, YouTube transcript analysis, and natural-language-to-SQL over CSVs.",
    overview:
      "A comprehensive Multi-Modal Retrieval-Augmented Generation system built with Gradio and local Ollama models. It routes queries across specialized agents for financial SEC filing QA with visual page citations, YouTube transcript summarization, and natural-language-to-SQL querying on uploaded CSVs.",
    features: [
      {
        title: "Multi-Agent Assistant",
        detail:
          "Automatic query classification and routing across Document QA, YouTube QA, and Tavily web search with debug thought-process visibility.",
      },
      {
        title: "Document QA with Visual Citations",
        detail:
          "Semantic search over SEC filings (EnerSys, Apple, NVIDIA, Amazon, Tesla, Lockheed, Advent, TransDigm) via Pinecone, returning [Page X] citations, page-image galleries, and gTTS audio.",
      },
      {
        title: "YouTube QA Agent",
        detail:
          "Extracts video transcripts via youtube-transcript-api for interactive Q&A and one-click summarization across selectable Ollama models.",
      },
      {
        title: "SQL Agent for CSVs",
        detail:
          "Loads multi-encoding CSV files (utf-8, latin-1, cp1252, iso-8859-1) into SQLite with fuzzy column matching and Ollama-powered NL-to-SQL with rule-based fallback.",
      },
    ],
    architecture: {
      description:
        "Four-tab Gradio interface backed by a multi-agent router, Pinecone vector retrieval with sentence-transformers embeddings, local Ollama LLM inference (180s timeout with rule-based fallback), and SQLite for CSV querying.",
      diagram: "/diagrams/multimodal-rag-system.svg",
    },
    stack: [
      {
        name: "Gradio",
        why: "Unified four-tab web interface for chat, document QA, YouTube, and SQL",
      },
      {
        name: "Pinecone & Sentence Transformers",
        why: "Semantic vector retrieval with page-level metadata mapping",
      },
      {
        name: "Ollama (phi3:mini, mistral, llama3, gemma)",
        why: "Local LLM inference with dynamic model selection and fallback",
      },
      {
        name: "SQLite & Pandas",
        why: "In-memory/local relational querying over uploaded multi-encoding CSVs",
      },
      {
        name: "gTTS & youtube-transcript-api",
        why: "Audio accessibility for answers and direct YouTube transcript ingestion",
      },
    ],
    links: {
      github:
        "https://github.com/Pratheeksha26/passion-project-doc-analysis-using-llms",
    },
    media: { cover: "/projects/multimodal-rag-system.jpg" },
  },

  "phoenix-aesthetics": {
    slug: "phoenix-aesthetics",
    tagline:
      "Dual AI chatbots for personalized fashion and skincare guidance with live product search.",
    overview:
      "A personalized fashion and skincare recommendation platform featuring two specialized AI chatbots—one for fashion and one for skincare—tailored to user attributes like body type, skin concerns, and allergies, paired with real-time product search.",
    team: "abhayr10, Vyshnavi-S, vanshigatti",
    features: [
      {
        title: "Fashion Bot",
        detail:
          "Provides outfit suggestions, style tips, and wardrobe guidance tailored to body type and style preferences.",
      },
      {
        title: "Skincare Bot",
        detail:
          "Recommends skincare routines and products tailored to skin type, allergies, and skin concerns.",
      },
      {
        title: "Shop Here (Smart Shopping)",
        detail:
          "Performs real-time product search and comparison across online stores using SERP API and web scraping.",
      },
    ],
    architecture: {
      description:
        "User profile constraints route into specialized Fashion and Skincare Gemini chatbots, paired with SERP API and web scraping for live product comparison.",
      diagram: "/diagrams/phoenix-aesthetics.svg",
    },
    stack: [
      {
        name: "Gemini API",
        why: "Conversational reasoning for fashion and skincare guidance",
      },
      {
        name: "SERP API",
        why: "Real-time product search grounding recommendations in live listings",
      },
      {
        name: "Python / Node.js",
        why: "Backend orchestration and custom web scraping scripts",
      },
    ],
    links: {
      github: "https://github.com/Pratheeksha26/Phoenix-Aesthetic",
    },
    media: { cover: "/projects/phoenix-aesthetics.jpg" },
  },

  "sentiment-analysis": {
    slug: "sentiment-analysis",
    tagline:
      "Binary sentiment classification on 23,486 e-commerce clothing reviews comparing four ML classifiers.",
    overview:
      "An NLP and machine-learning classification project that converts 5-point customer ratings from the Women's Clothing E-Commerce Reviews dataset into binary sentiment labels (Poor: 1–2, Good: 3–5) and compares four supervised models using TF-IDF text features and positive feedback counts.",
    features: [
      {
        title: "Stratified 70/30 Split",
        detail:
          "Preserves class proportions across 23,486 records, yielding 7,042 test reviews.",
      },
      {
        title: "TF-IDF + Metadata Features",
        detail:
          "Combines scikit-learn TfidfVectorizer text features with Positive Feedback Count.",
      },
      {
        title: "Multi-Model Evaluation",
        detail:
          "Compares Logistic Regression, Random Forest, Multinomial Naive Bayes, and K-Nearest Neighbors with confusion matrices and classification reports.",
      },
    ],
    challenges: [
      {
        problem:
          "The 7,042-review evaluation set was imbalanced (6,320 Good vs. 722 Poor reviews). Accuracy ranged from 89.58% to 90.90%, while Poor-class recall ranged from 0.00 to 0.22 across the four classifiers.",
        solution:
          "Poor-class (label 0) precision/recall/F1 were 1.00/0.00/0.00 for Naive Bayes, 0.85/0.02/0.03 for Random Forest, 0.67/0.22/0.33 for Logistic Regression, and 0.45/0.07/0.12 for K-Nearest Neighbors. The per-class reports expose this minority-class weakness despite high overall accuracy; class weighting, oversampling, n-grams, and macro F1 / ROC-AUC remain possible next improvements.",
      },
    ],
    metrics: [
      {
        label: "Dataset records",
        value: "23,486",
        note: "Women's Clothing E-Commerce Reviews",
      },
      {
        label: "Logistic Regression",
        value: "90.90%",
        note: "Accuracy on 7,042 test reviews",
      },
      { label: "Random Forest", value: "89.88%", note: "Test accuracy" },
      { label: "Naive Bayes", value: "89.75%", note: "Test accuracy" },
      { label: "K-Nearest Neighbors", value: "89.58%", note: "Test accuracy" },
    ],
    architecture: {
      description:
        "Preprocessing and rating binarization over 23,486 reviews, stratified 70/30 split, TF-IDF + Positive Feedback Count feature combination, and 4-classifier evaluation.",
      diagram: "/diagrams/sentiment-analysis.svg",
    },
    stack: [
      {
        name: "Python & Pandas",
        why: "Data cleaning, rating binarization, and exploratory analysis",
      },
      {
        name: "Scikit-Learn",
        why: "TfidfVectorizer, stratified splitting, and classifier benchmarking",
      },
      {
        name: "Matplotlib & Seaborn",
        why: "Department/division visualizations and confusion matrices",
      },
    ],
    nextSteps: [
      "Add regex text cleaning, stop-word removal, and lemmatization",
      "Use n-grams and sparse feature concatenation instead of dense numpy.hstack",
      "Apply class weighting or oversampling and evaluate macro F1 / ROC-AUC",
      "Persist trained vectorizer and model with joblib behind a CLI or web app",
    ],
    links: {
      github: "https://github.com/Pratheeksha26/Sentiment_Analysis",
    },
    media: { cover: "/projects/sentiment-analysis.svg" },
  },

  "movie-recommendation-system": {
    slug: "movie-recommendation-system",
    tagline:
      "Content-based movie discovery powered by close-match title lookup and similarity ranking.",
    overview:
      "A content-based movie recommendation system that handles typos, misspellings, and minor variations in user-entered movie titles via a close-match algorithm and recommends closely aligned films across genres.",
    features: [
      {
        title: "Close-Match Title Lookup",
        detail:
          "Handles typos, misspellings, and partial variations in movie titles so searches remain resilient.",
      },
      {
        title: "Content-Based Similarity",
        detail:
          "Ranks and suggests related movies across classics, thrillers, and rom-coms without needing user-rating matrices.",
      },
    ],
    architecture: {
      description:
        "Handles typos and misspellings via a Close Match algorithm before ranking content-similar titles using TF-IDF vectors and cosine similarity.",
      diagram: "/diagrams/movie-recommendation-system.svg",
    },
    stack: [
      {
        name: "Python & Pandas",
        why: "Movie metadata preprocessing and feature combination",
      },
      {
        name: "TF-IDF & Cosine Similarity",
        why: "Vectorizing movie attributes and ranking nearest neighbors",
      },
    ],
    links: {
      github: "https://github.com/Pratheeksha26/Ybi_foundation_project",
    },
    media: { cover: "/projects/movie-recommendation-system.svg" },
  },

  "tailor-service": {
    slug: "tailor-service",
    tagline:
      "Native Kotlin Android app connecting customers and tailors with role-based workflows and measurement tracking.",
    overview:
      "A native Android application built in Kotlin with Firebase Authentication, Cloud Firestore, and Firebase Storage. It provides dedicated dashboards for customers, tailors, and administrators to manage garment measurements, scheduling, and order progress.",
    features: [
      {
        title: "Role-Based Dashboards",
        detail:
          "Routes users to Customer, Tailor, or Admin dashboards after Firebase login based on Firestore userType.",
      },
      {
        title: "Garment Measurement Tracking",
        detail:
          "Dedicated MeasurementActivity and ViewMeasurementActivity screens for recording and reviewing customer measurements.",
      },
      {
        title: "Appointment Lifecycle",
        detail:
          "Tracks appointments across Appointment, Approved, In Progress, and Completed workflow tabs.",
      },
    ],
    architecture: {
      description:
        "Android Activities and Fragments organized into activities/, adapters/, fragments/, models/, and utils/ packages, backed by Firebase Authentication, Cloud Firestore, and Firebase Storage.",
      diagram: "/diagrams/tailor-service.svg",
    },
    stack: [
      {
        name: "Kotlin & Android SDK (API 24–34)",
        why: "Native Android UI with ViewBinding, DataBinding, and Coroutines",
      },
      {
        name: "Firebase Auth & Firestore",
        why: "Email/password authentication, role routing, and cloud data sync",
      },
      {
        name: "Glide & Material Components",
        why: "Image loading and Material UI lists/tabs",
      },
    ],
    nextSteps: [
      "Introduce a repository/service layer and ViewModels with unidirectional UI state",
      "Harden Firestore Security Rules for role and appointment authorization",
      "Add pagination, offline caching, and dark mode support",
    ],
    links: {
      github: "https://github.com/Pratheeksha26/tailorservice",
    },
    media: { cover: "/projects/tailor-service.svg" },
  },

  "grievance-tracker": {
    slug: "grievance-tracker",
    tagline:
      "Role-based civic grievance registration and lifecycle tracking built with ASP.NET Web Forms and SQL Server.",
    overview:
      "A role-based complaint and grievance management web application built with ASP.NET Web Forms, C#, and SQL Server. It separates workflows for citizens submitting complaints, departments reviewing and updating assigned issues, and administrators managing users and category mappings.",
    features: [
      {
        title: "Citizen Submission & Filtering",
        detail:
          "Submit complaints with title, description, category, location, and optional image attachment, with automatic department lookup.",
      },
      {
        title: "Department Processing",
        detail:
          "View assigned complaints, accept or reject issues, and advance status through Pending, Accepted, InProgress, Completed, or Rejected.",
      },
      {
        title: "Admin Controls",
        detail:
          "Manage user activation states, departments, and category-to-department assignments with platform-wide statistics.",
      },
    ],
    architecture: {
      description:
        "ASP.NET Web Forms (.aspx / .aspx.cs) backed by centralized parameterized SQL Server queries in App_Code/DatabaseHelper.cs and session/hashing helpers in App_Code/SecurityHelper.cs.",
      diagram: "/diagrams/grievance-tracker.svg",
    },
    stack: [
      {
        name: "C# & ASP.NET Web Forms (.NET 4.7.2)",
        why: "Role-based web dashboards and server-side event handling",
      },
      {
        name: "Microsoft SQL Server / LocalDB",
        why: "Relational storage for Users, Departments, and Grievances",
      },
      {
        name: "Bootstrap & jQuery",
        why: "Responsive dashboard layout and form controls",
      },
    ],
    nextSteps: [
      "Upgrade SHA-256 password hashing to a salted adaptive hasher (PBKDF2 or Argon2)",
      "Enforce server-side role authorization and anti-CSRF protections across all pages",
      "Validate and store uploaded evidence images outside the web root",
    ],
    links: {
      github: "https://github.com/Pratheeksha26/GrievanceTracker",
    },
    media: { cover: "/projects/grievance-tracker.svg" },
  },
};
