import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Briefcase, Calendar, MapPin, ChevronRight } from "lucide-react";

export function Experience() {
  const experiences = [
    {
      role: "Data Science Intern",
      company: "Sabudh Foundation",
      location: "Remote",
      period: "Jan 2025 - Jun 2025",
      description: "Focused on building advanced AI applications and natural language processing systems.",
      bullets: [
        "Architected a complex Multi-Modal RAG pipeline for automated document analysis and YouTube transcript parsing.",
        "Implemented high-dimensional semantic search utilizing Vector DB (Pinecone) and local model orchestration via Ollama.",
        "Built robust API endpoints and refined algorithmic efficiency, focusing on optimization and production-ready deployments."
      ]
    },
    {
      role: "Data Science Intern",
      company: "Zephyr Technologies & Solutions PVT LTD",
      location: "Mangalore",
      period: "Jul 2024 - Aug 2024",
      description: "Implemented statistical modeling and supervised learning systems for consumer analytics.",
      bullets: [
        "Engineered a production-ready Sentiment Analysis engine for e-commerce classification, achieving 91.2% validation accuracy.",
        "Benchmarked performance across multiple ensemble models and integrated the final model into a scalable backend.",
        "Developed end-to-end automated data pipelines involving feature engineering, noise reduction, and weighted classification."
      ]
    }
  ];

  return (
    <Section id="experience" title="Professional Track" subtitle="Industrial software engineering and machine learning experience.">
      <div className="max-w-4xl mx-auto">
        <div className="relative border-l border-primary/20 ml-4 md:ml-8 pl-8 md:pl-16 space-y-16 py-4">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="relative"
            >
              {/* Technical Timeline Step */}
              <div className="absolute -left-[36px] md:-left-[68px] top-6 w-4 h-4 rounded-none bg-background border border-primary flex items-center justify-center z-10">
                <div className="w-1.5 h-1.5 bg-primary" />
              </div>

              <div className="group border border-border bg-black/40 backdrop-blur-md p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 font-mono text-[9px] text-primary opacity-40 uppercase tracking-widest">
                  EXP_ENTRY_{idx.toString().padStart(2, '0')}
                </div>

                <div className="flex flex-col md:flex-row md:items-start justify-between mb-6 gap-4">
                  <div>
                    <h3 className="text-xl md:text-2xl font-display font-black text-white italic tracking-tight">
                      {exp.role.toUpperCase()}
                    </h3>
                    <p className="font-mono text-sm text-primary mt-2 font-bold">{exp.company}</p>
                  </div>
                  <div className="flex flex-col gap-2 text-[10px] font-mono text-white/60 uppercase tracking-widest shrink-0">
                    <span className="flex items-center gap-2">
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-2">
                      LOCATION // {exp.location}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-white/90 font-medium mb-6 border-l-2 border-primary/20 pl-4 italic">{exp.description}</p>

                <ul className="space-y-4">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-4 text-white/70 group/bullet">
                      <ChevronRight size={14} className="mt-0.5 text-primary opacity-60 group-hover/bullet:opacity-100 transition-opacity" />
                      <span className="leading-relaxed text-sm group-hover/bullet:text-white transition-colors">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
