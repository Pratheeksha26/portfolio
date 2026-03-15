import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Github, ArrowUpRight } from "lucide-react";

export function Projects() {
  const projects = [
    {
      title: "Multi-Modal RAG System",
      type: "Internship Project",
      date: "Mar 2025 – Jun 2025",
      desc: "Comprehensive Document Analysis system combining multi-agent conversations, document QA, YouTube video analysis, and CSV data querying.",
      features: ["Financial report analysis", "Semantic search capabilities", "YouTube transcript QA", "Natural language to SQL"],
      tech: ["Pinecone", "Ollama", "Gradio", "LLMs"],
      github: "https://github.com/Pratheeksha26/passion-project-doc-analysis-using-llms"
    },
    {
      title: "Phoenix Aesthetics",
      type: "Academic Project",
      date: "2025",
      desc: "Personalized fashion and skincare recommendation platform using AI with dual chatbots for fashion and skincare advice.",
      features: ["Dual AI Chatbots", "Outfit suggestions", "Smart shopping assistant", "Web scraping"],
      tech: ["Python", "Gemini API", "SERP API", "HTML/CSS"],
      github: "https://github.com/Pratheeksha26/Phoenix-Aesthetic"
    },
    {
      title: "Sentiment Analysis of Reviews",
      type: "Internship Project",
      date: "Jun 2024 – Jul 2024",
      desc: "Analyzed women's clothing reviews to provide business insights using various machine learning models.",
      features: ["Data preprocessing", "Feature engineering", "91% accuracy"],
      tech: ["Naive Bayes", "Random Forest", "SVM"],
      github: "https://github.com/Pratheeksha26/Sentiment_Analysis"
    },
    {
      title: "Movie Recommendation System",
      type: "Academic Project",
      date: "May 2024 – Jun 2024",
      desc: "Real-time recommendation engine suggesting similar movies based on user preferences and content features.",
      features: ["Content-based filtering", "Intuitive interface", "93% accuracy metric"],
      tech: ["TF-IDF", "Cosine Similarity", "Pandas"],
      github: "https://github.com/Pratheeksha26/Ybi_foundation_project"
    }
  ];

  return (
    <Section id="projects" className="bg-slate-50" title="Featured Projects" subtitle="Showcasing my technical capabilities through practical applications.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="bg-white rounded-2xl border border-slate-200 p-7 flex flex-col hover:border-primary/30 hover:shadow-md transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/8 border border-primary/20 px-2.5 py-1 rounded-full">
                  {project.type}
                </span>
                <h3 className="text-xl font-bold font-display text-foreground mt-3">{project.title}</h3>
                <p className="text-xs text-muted-foreground mt-0.5">{project.date}</p>
              </div>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed mb-5">{project.desc}</p>

            <div className="mb-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Key Features</p>
              <ul className="space-y-1">
                {project.features.map((f, fIdx) => (
                  <li key={fIdx} className="flex items-center gap-2 text-sm text-slate-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" /> {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto">
              <div className="flex flex-wrap gap-1.5 mb-5">
                {project.tech.map((t, tIdx) => (
                  <span key={tIdx} className="px-2.5 py-1 text-xs rounded-md bg-slate-100 text-slate-600 border border-slate-200 font-medium">
                    {t}
                  </span>
                ))}
              </div>
              <a href={project.github} target="_blank" rel="noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold border border-slate-200 text-slate-700 hover:bg-primary hover:text-white hover:border-primary transition-all duration-200">
                <Github size={16} /> View on GitHub <ArrowUpRight size={14} />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
