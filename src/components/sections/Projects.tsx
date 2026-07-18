import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Github, ArrowUpRight, ExternalLink } from "lucide-react";

interface Project {
  title: string;
  type: string;
  date: string;
  desc: string;
  metrics: string[];
  tech: string[];
  github: string;
  live?: string;
}

export function Projects() {
  const projects: Project[] = [
    {
      title: "CareerGuide AI",
      type: "Full-Stack AI Project",
      date: "2025",
      desc: "Comprehensive AI career companion providing personalized roadmaps, integrated aptitude training modules, and intelligent study material synthesis for students and professionals.",
      metrics: ["AI Roadmap Logic", "Adaptive Aptitude"],
      tech: ["React", "Tailwind", "Gemini AI", "Vercel"],
      github: "https://github.com/Pratheeksha26/career_guide-ai",
      live: "https://career-guide-ai-beta.vercel.app"
    },
    {
      title: "Multi-Modal RAG System",
      type: "AI Engineering Internship",
      date: "Mar 2025 – Jun 2025",
      desc: "Advanced multi-modal retrieval engine integrating semantic search across document corpus, automated YouTube insight extraction, and predictive NL→SQL bridging.",
      metrics: ["Cross-Modal Sync", "VDB: Pinecone"],
      tech: ["Pinecone", "Ollama", "Multi-Agent System"],
      github: "https://github.com/Pratheeksha26/passion-project-doc-analysis-using-llms"
    },
    {
      title: "Sentiment Analysis of Reviews",
      type: "Internship Project",
      date: "Jun 2024 - Jul 2024",
      desc: "Analyzed women's clothing reviews to provide business insights using various machine learning models.",
      metrics: ["91.2% Test Accuracy", "Zero-Bias Filter"],
      tech: ["Naive Bayes", "Random Forest", "SVM"],
      github: "https://github.com/Pratheeksha26/Sentiment_Analysis"
    },
    {
      title: "Movie Recommendation System",
      type: "Academic Project",
      date: "May 2024 - Jun 2024",
      desc: "Real-time recommendation engine suggesting similar movies based on user preferences and content features.",
      metrics: ["93% Relevance S-Score", "Real-time Vectorization"],
      tech: ["TF-IDF", "Cosine Similarity", "Pandas"],
      github: "https://github.com/Pratheeksha26/Ybi_foundation_project"
    },
    {
      title: "Phoenix Aesthetics",
      type: "Full-Stack ML App",
      date: "2025",
      desc: "Heuristic-based skincare and fashion optimization platform utilizing the Gemini API for multi-chatbot aesthetic decision support.",
      metrics: ["Multi-API Sync", "Heuristic Optimization"],
      tech: ["Gemini Pro", "SERP API", "Decision Trees"],
      github: "https://github.com/Pratheeksha26/Phoenix-Aesthetic"
    },
    {
      title: "Tailor Service",
      type: "Mobile Engineering",
      date: "2025",
      desc: "An Android application built with Kotlin for managing tailoring services, including measurements and orders.",
      metrics: ["Mobile UI", "Native Android"],
      tech: ["Kotlin", "Android SDK", "Gradle"],
      github: "https://github.com/Pratheeksha26/tailorservice"
    },
    {
      title: "Grievance Tracker",
      type: "Full-Stack Web App",
      date: "2025",
      desc: "A one-stop platform for reporting civic issues and tracking their resolution in real-time.",
      metrics: ["Issue Tracking", "Role-based Access"],
      tech: ["C#", "ASP.NET", "SQL Server", "Bootstrap"],
      github: "https://github.com/Pratheeksha26/GrievanceTracker"
    }
  ];

  return (
    <Section id="projects" title="Project Intelligence" subtitle="A selection of high-impact AI/ML implementations built with rigorous software engineering.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="group p-8 border border-border bg-black/40 backdrop-blur-lg relative overflow-hidden flex flex-col h-full"
          >
            {/* Project side code-strip */}
            <div className="absolute top-0 right-0 h-full w-[2px] bg-primary/10 group-hover:bg-primary transition-colors" />

            <div className="mb-6">
              <div className="flex justify-between items-start mb-4">
                <span className="font-mono text-[9px] text-primary uppercase tracking-[0.3em] font-bold">
                   [{project.type}]
                </span>
                <span className="font-mono text-[10px] text-white/50 italic">
                  {project.date}
                </span>
              </div>
              <h3 className="text-2xl font-display font-black text-white tracking-tight leading-tight group-hover:text-primary transition-colors">
                {project.title.toUpperCase()}
              </h3>
            </div>

            <p className="text-sm text-white/80 leading-relaxed mb-6 flex-grow">
              {project.desc}
            </p>

            <div className="space-y-6">
              {/* Metrics Band */}
              <div className="flex flex-wrap gap-2">
                {project.metrics.map((m, mIdx) => (
                  <span key={mIdx} className="px-2 py-0.5 rounded-sm bg-primary/5 border border-primary/20 text-[9px] font-mono font-bold text-primary uppercase tracking-widest">
                    {m}
                  </span>
                ))}
              </div>

              {/* Technical Stack Component */}
              <div className="flex flex-wrap gap-3 border-t border-border pt-6">
                {project.tech.map((t, tIdx) => (
                  <span key={tIdx} className="text-[10px] font-mono text-white/60 flex items-center gap-1.5 grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all">
                    <span className="w-1 h-1 rounded-full bg-primary" /> {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-col gap-2 border-t border-white/[0.03] pt-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between w-full font-mono text-xs text-white/50 hover:text-primary transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Github size={14} /> git_branch --remote
                  </div>
                  <ArrowUpRight size={14} />
                </a>
                
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between w-full font-mono text-xs text-white/50 hover:text-primary transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <ExternalLink size={14} /> live_deploy --view
                    </div>
                    <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
