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
      description: "Focused on advanced AI concepts and natural language processing.",
      bullets: [
        "Solved daily coding challenges and completed multiple technical tasks to strengthen algorithmic thinking.",
        "Worked on a major Document Analysis project using LLMs, involving 3 months of dedicated research, development, and implementation.",
        "Gained hands-on experience in AI/ML concepts, NLP, and real-world LLM applications."
      ]
    },
    {
      role: "Data Science Intern",
      company: "Zephyr Technologies and Solutions PVT LTD",
      location: "Mangalore",
      period: "Jul 2024 - Aug 2024",
      description: "Strengthened foundations in data preprocessing, model building, and evaluation.",
      bullets: [
        "Developed and implemented a Sentiment Analysis project on Women's Clothing e-commerce reviews.",
        "Participated actively in on-the-spot presentations, debates, and group discussions.",
        "Applied ML models including Naive Bayes, Logistic Regression, Random Forest, and SVM to achieve high accuracy."
      ]
    }
  ];

  return (
    <Section id="experience" title="Internships & Experience" subtitle="My professional journey and hands-on learning experiences." className="bg-white relative">
      <div className="absolute left-0 top-1/2 w-96 h-96 bg-primary/5 rounded-full blur-[120px] -z-10" />
      
      <div className="max-w-4xl mx-auto">
        <div className="relative border-l-[3px] border-primary/20 ml-4 md:ml-8 pl-8 md:pl-16 space-y-16 py-8">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="relative"
            >
              {/* Glowing Timeline dot */}
              <div className="absolute -left-[45px] md:-left-[77px] top-2 w-8 h-8 rounded-full bg-background border-[4px] border-primary flex items-center justify-center z-10 shadow-[0_0_15px_rgba(102,51,238,0.5)]">
                <div className="w-2 h-2 rounded-full bg-primary" />
              </div>
              
              <div className="bg-card rounded-3xl p-8 md:p-10 border border-border shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300 group">
                <div className="flex flex-col md:flex-row md:items-start justify-between mb-6 gap-6">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-foreground font-display flex items-center gap-3">
                      <div className="p-2 bg-accent rounded-xl text-primary hidden sm:block">
                        <Briefcase size={24} />
                      </div>
                      {exp.role}
                    </h3>
                    <p className="text-xl font-semibold text-primary mt-2 flex items-center gap-2">
                      {exp.company}
                    </p>
                  </div>
                  <div className="flex flex-col gap-3 text-sm text-muted-foreground font-medium shrink-0">
                    <span className="flex items-center gap-2 bg-muted/50 px-4 py-2 rounded-full w-fit">
                      <Calendar size={16} className="text-primary" /> {exp.period}
                    </span>
                    <span className="flex items-center gap-2 bg-muted/50 px-4 py-2 rounded-full w-fit">
                      <MapPin size={16} className="text-primary" /> {exp.location}
                    </span>
                  </div>
                </div>
                
                <div className="w-full h-px bg-border my-6" />
                
                <p className="text-lg text-foreground font-medium mb-6">{exp.description}</p>
                
                <ul className="space-y-4">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-4 text-muted-foreground group/item">
                      <div className="mt-1.5 p-1 bg-primary/10 rounded-full text-primary group-hover/item:bg-primary group-hover/item:text-white transition-colors">
                        <ChevronRight size={12} strokeWidth={4} />
                      </div>
                      <span className="leading-relaxed text-base">{bullet}</span>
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
