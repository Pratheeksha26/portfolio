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
    <Section id="experience" title="Internships & Experience" subtitle="My professional journey and hands-on learning experiences." className="bg-[#f5f3ff] relative">
      <div className="max-w-4xl mx-auto">
        <div className="relative border-l-[3px] border-primary/25 ml-4 md:ml-8 pl-8 md:pl-16 space-y-12 py-4">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="relative"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[45px] md:-left-[77px] top-6 w-7 h-7 rounded-full bg-white border-[3px] border-primary flex items-center justify-center z-10 shadow-[0_0_12px_hsl(255_75%_55%_/_0.35)]">
                <div className="w-2 h-2 rounded-full bg-primary" />
              </div>

              <div className="card-accent p-7 md:p-8">
                <div className="flex flex-col md:flex-row md:items-start justify-between mb-5 gap-4">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-foreground font-display flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg text-primary hidden sm:flex">
                        <Briefcase size={20} />
                      </div>
                      {exp.role}
                    </h3>
                    <p className="text-base font-semibold text-primary mt-1">{exp.company}</p>
                  </div>
                  <div className="flex flex-col gap-2 text-xs text-muted-foreground font-medium shrink-0">
                    <span className="flex items-center gap-1.5 bg-muted px-3 py-1.5 rounded-full w-fit">
                      <Calendar size={13} className="text-primary" /> {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5 bg-muted px-3 py-1.5 rounded-full w-fit">
                      <MapPin size={13} className="text-primary" /> {exp.location}
                    </span>
                  </div>
                </div>

                <div className="w-full h-px bg-border mb-5" />

                <p className="text-sm text-foreground font-medium mb-4">{exp.description}</p>

                <ul className="space-y-3">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-3 text-muted-foreground">
                      <div className="mt-1 p-1 bg-primary/10 rounded-full text-primary shrink-0">
                        <ChevronRight size={11} strokeWidth={3} />
                      </div>
                      <span className="leading-relaxed text-sm">{bullet}</span>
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
