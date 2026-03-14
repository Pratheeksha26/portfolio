import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { ExternalLink, Github, Layers } from "lucide-react";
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
      tech: ["Pinecone", "Ollama (phi3, mistral, llama3)", "Gradio", "LLMs"],
      highlight: true,
      github: "https://github.com/Pratheeksha26/passion-project-doc-analysis-using-llms"
    },
    {
      title: "Phoenix Aesthetics",
      type: "Academic Project",
      date: "2025",
      desc: "Personalized fashion and skincare recommendation platform using AI with dual chatbots for fashion and skincare advice.",
      features: [
        "Dual AI Chatbots (Fashion & Skincare)",
        "Outfit suggestions based on body type",
        "Smart shopping assistant",
        "Web scraping for product search"
      ],
      tech: ["Python", "Gemini API", "SERP API", "HTML/CSS/JS"],
      highlight: true,
      github: "https://github.com/Pratheeksha26/Phoenix-Aesthetic"
    },
    {
      title: "Sentiment Analysis of E-Commerce Reviews",
      type: "Academic / Internship",
      date: "Jun 2024 - Jul 2024",
      desc: "Analyzed women's clothing reviews to provide business insights using various machine learning models.",
      features: [
        "Data preprocessing & feature engineering",
        "Visualized sentiment distributions",
        "Achieved 91% accuracy"
      ],
      tech: ["Naive Bayes", "Logistic Regression", "Random Forest", "SVM"],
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
        "Intuitive user interface",
        "Achieved 93% accuracy metric"
      ],
      tech: ["TF-IDF", "Cosine Similarity", "Python", "Pandas"],
      highlight: false,
      github: "https://github.com/Pratheeksha26/Ybi_foundation_project"
    }
  ];

  return (
    <Section id="projects" title="Featured Projects" subtitle="Showcasing my technical capabilities through practical applications.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className={`group rounded-3xl p-8 flex flex-col h-full ${
              project.highlight 
                ? "bg-gradient-to-br from-secondary to-secondary/90 text-white shadow-xl shadow-secondary/20" 
                : "bg-card border border-border shadow-sm hover:shadow-md"
            } transition-all duration-300 hover:-translate-y-2 relative overflow-hidden`}
          >
            {/* Background decoration for highlighted cards */}
            {project.highlight && (
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/30 transition-colors" />
            )}
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className={`text-xs font-bold uppercase tracking-wider mb-2 block ${project.highlight ? "text-primary-foreground/80" : "text-primary"}`}>
                    {project.type} • {project.date}
                  </span>
                  <h3 className={`text-2xl font-display font-bold ${project.highlight ? "text-white" : "text-foreground"}`}>
                    {project.title}
                  </h3>
                </div>
                <div className={`p-3 rounded-xl ${project.highlight ? "bg-white/10" : "bg-accent text-primary"}`}>
                  <Layers size={24} />
                </div>
              </div>

              <p className={`mb-6 leading-relaxed ${project.highlight ? "text-white/80" : "text-muted-foreground"}`}>
                {project.desc}
              </p>

              <div className="mb-8">
                <h4 className={`text-sm font-semibold mb-3 ${project.highlight ? "text-white" : "text-foreground"}`}>Key Features:</h4>
                <ul className="space-y-2">
                  {project.features.map((feature, fIdx) => (
                    <li key={fIdx} className={`flex items-center gap-2 text-sm ${project.highlight ? "text-white/70" : "text-muted-foreground"}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${project.highlight ? "bg-primary" : "bg-primary"}`} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto">
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, tIdx) => (
                    <Badge 
                      key={tIdx} 
                      variant={project.highlight ? "secondary" : "accent"}
                      className={project.highlight ? "bg-white/10 text-white hover:bg-white/20 border-transparent" : ""}
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex gap-4">
                  <a href={project.github} target="_blank" rel="noreferrer" className="w-full">
                    <Button variant={project.highlight ? "default" : "outline"} size="sm" className="w-full gap-2">
                      <Github size={16} /> View Code
                    </Button>
                  </a>
                  {project.highlight && (
                    <Button variant="secondary" size="sm" className="w-full gap-2 bg-white text-secondary hover:bg-white/90">
                      <ExternalLink size={16} /> Live Demo
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
