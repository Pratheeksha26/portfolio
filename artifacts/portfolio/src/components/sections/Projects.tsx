import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Github, Sparkles, ArrowUpRight } from "lucide-react";

export function Projects() {
  const projects = [
    {
      title: "Multi-Modal RAG System",
      type: "Internship Project",
      date: "Mar 2025 - Jun 2025",
      desc: "Comprehensive Document Analysis system combining multi-agent conversations, document QA, YouTube video analysis, and CSV data querying.",
      features: [
        "Financial report analysis",
        "Semantic search capabilities",
        "YouTube transcript QA",
        "Natural language to SQL"
      ],
      tech: ["Pinecone", "Ollama", "Gradio", "LLMs"],
      github: "https://github.com/Pratheeksha26/passion-project-doc-analysis-using-llms"
    },
    {
      title: "Phoenix Aesthetics",
      type: "Academic Project",
      date: "2025",
      desc: "Personalized fashion and skincare recommendation platform using AI with dual chatbots for fashion and skincare advice.",
      features: [
        "Dual AI Chatbots",
        "Outfit suggestions",
        "Smart shopping assistant",
        "Web scraping"
      ],
      tech: ["Python", "Gemini API", "SERP API", "HTML/CSS"],
      github: "https://github.com/Pratheeksha26/Phoenix-Aesthetic"
    },
    {
      title: "Sentiment Analysis of Reviews",
      type: "Internship Project",
      date: "Jun 2024 - Jul 2024",
      desc: "Analyzed women's clothing reviews to provide business insights using various machine learning models.",
      features: [
        "Data preprocessing",
        "Feature engineering",
        "91% accuracy"
      ],
      tech: ["Naive Bayes", "Random Forest", "SVM"],
      github: "https://github.com/Pratheeksha26/Sentiment_Analysis"
    },
    {
      title: "Movie Recommendation System",
      type: "Academic Project",
      date: "May 2024 - Jun 2024",
      desc: "Real-time recommendation engine suggesting similar movies based on user preferences and content features.",
      features: [
        "Content-based filtering",
        "Intuitive interface",
        "93% accuracy metric"
      ],
      tech: ["TF-IDF", "Cosine Similarity", "Pandas"],
      github: "https://github.com/Pratheeksha26/Ybi_foundation_project"
    }
  ];

  return (
    <Section id="projects" className="bg-secondary text-secondary-foreground" title="Featured Projects" subtitle="Showcasing my technical capabilities through practical applications.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="group rounded-[2rem] p-8 flex flex-col h-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden shadow-lg"
          >
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/20 rounded-full blur-[60px] group-hover:bg-primary/30 transition-colors duration-500 pointer-events-none" />

            <div className="relative z-10 flex flex-col h-full">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full bg-white/10 text-white/90">
                      {project.type}
                    </span>
                    <span className="text-sm font-medium text-white/50">{project.date}</span>
                  </div>
                  <h3 className="text-2xl font-display font-bold text-white">{project.title}</h3>
                </div>
                <div className="p-3 rounded-2xl bg-white/10 text-white shadow-inner group-hover:scale-110 transition-transform duration-300 shrink-0">
                  <Sparkles size={24} />
                </div>
              </div>

              <p className="text-white/70 leading-relaxed mb-6">{project.desc}</p>

              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-white/50 mb-3">Key Features</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {project.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2 text-sm text-white/70">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-auto">
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3 py-1.5 text-sm font-medium rounded-lg bg-white/10 text-white/80 border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a href={project.github} target="_blank" rel="noreferrer" className="block">
                  <button className="w-full h-12 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 bg-white/10 hover:bg-primary text-white border border-white/10 hover:border-primary transition-all duration-300 group/btn">
                    <Github size={18} />
                    View Source Code
                    <ArrowUpRight size={16} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </button>
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
