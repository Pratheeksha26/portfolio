import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Github, Code, ArrowUpRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";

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
      highlight: true,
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
      highlight: false,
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
      highlight: false,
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
      highlight: false,
      github: "https://github.com/Pratheeksha26/Ybi_foundation_project"
    }
  ];

  return (
    <Section id="projects" className="bg-muted/30" title="Featured Projects" subtitle="Showcasing my technical capabilities through practical applications.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className={`group rounded-[2rem] p-8 flex flex-col h-full ${
              project.highlight 
                ? "bg-secondary text-white shadow-2xl relative overflow-hidden" 
                : "bg-card border border-border shadow-sm hover:shadow-xl hover:border-primary/20"
            } transition-all duration-500 hover:-translate-y-2`}
          >
            {/* Background decoration for highlighted cards */}
            {project.highlight && (
              <>
                <div className="absolute -top-32 -right-32 w-80 h-80 bg-primary/40 rounded-full blur-[80px] group-hover:bg-primary/50 transition-colors duration-500" />
                <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-purple-500/20 rounded-full blur-[80px] transition-colors duration-500" />
              </>
            )}
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full ${project.highlight ? "bg-white/10 text-white" : "bg-primary/10 text-primary"}`}>
                      {project.type}
                    </span>
                    <span className={`text-sm font-medium ${project.highlight ? "text-white/60" : "text-muted-foreground"}`}>
                      {project.date}
                    </span>
                  </div>
                  <h3 className={`text-3xl font-display font-bold ${project.highlight ? "text-white" : "text-foreground"}`}>
                    {project.title}
                  </h3>
                </div>
                <div className={`p-4 rounded-2xl ${project.highlight ? "bg-white/10 text-white" : "bg-accent text-primary"} shadow-inner group-hover:scale-110 transition-transform duration-300`}>
                  {project.highlight ? <Sparkles size={28} /> : <Code size={28} />}
                </div>
              </div>

              <p className={`text-lg mb-8 leading-relaxed ${project.highlight ? "text-white/80" : "text-muted-foreground"}`}>
                {project.desc}
              </p>

              <div className="mb-10">
                <h4 className={`text-sm font-bold uppercase tracking-wider mb-4 ${project.highlight ? "text-white/90" : "text-foreground"}`}>Key Features</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.features.map((feature, fIdx) => (
                    <div key={fIdx} className={`flex items-center gap-3 text-sm font-medium ${project.highlight ? "text-white/80" : "text-muted-foreground"}`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${project.highlight ? "bg-primary" : "bg-primary"}`} />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-auto">
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((tech, tIdx) => (
                    <span 
                      key={tIdx} 
                      className={`px-3 py-1.5 text-sm font-medium rounded-lg ${
                        project.highlight 
                          ? "bg-white/10 text-white border border-white/10" 
                          : "bg-muted text-muted-foreground border border-border"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <a href={project.github} target="_blank" rel="noreferrer" className="block">
                  <Button 
                    variant={project.highlight ? "default" : "outline"} 
                    className={`w-full h-14 rounded-xl text-lg font-semibold gap-3 group/btn ${
                      project.highlight 
                        ? "bg-white text-secondary hover:bg-white/90" 
                        : "hover:bg-primary hover:text-white hover:border-primary"
                    }`}
                  >
                    <Github size={20} /> 
                    View Source Code
                    <ArrowUpRight size={20} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                  </Button>
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
