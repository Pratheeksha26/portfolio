import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Briefcase, Calendar, MapPin } from "lucide-react";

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
    <Section id="experience" title="Internships & Experience" subtitle="My professional journey and hands-on learning experiences.">
      <div className="relative border-l-2 border-primary/20 ml-4 md:ml-8 pl-8 md:pl-12 space-y-12">
        {experiences.map((exp, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.2 }}
            className="relative"
          >
            {/* Timeline dot */}
            <div className="absolute -left-[41px] md:-left-[57px] top-1 w-6 h-6 rounded-full bg-background border-4 border-primary flex items-center justify-center z-10 shadow-sm" />
            
            <div className="glass-card rounded-2xl p-6 md:p-8 hover:-translate-y-1 transition-transform duration-300">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-foreground font-display flex items-center gap-2">
                    <Briefcase size={20} className="text-primary hidden sm:block" />
                    {exp.role}
                  </h3>
                  <p className="text-lg font-medium text-primary mt-1">{exp.company}</p>
                </div>
                <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-2 sm:gap-6 md:gap-2 lg:gap-6 text-sm text-muted-foreground font-medium">
                  <span className="flex items-center gap-1.5 bg-muted/50 px-3 py-1 rounded-full w-fit">
                    <Calendar size={14} /> {exp.period}
                  </span>
                  <span className="flex items-center gap-1.5 bg-muted/50 px-3 py-1 rounded-full w-fit">
                    <MapPin size={14} /> {exp.location}
                  </span>
                </div>
              </div>
              
              <p className="text-foreground font-medium mb-4">{exp.description}</p>
              
              <ul className="space-y-3">
                {exp.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-3 text-muted-foreground">
                    <span className="min-w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                    <span className="leading-relaxed">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
