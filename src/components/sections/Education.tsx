import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { GraduationCap, Calendar } from "lucide-react";

export function Education() {
  const education = [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "St. Aloysius Institute of Management (AIMIT)",
      period: "2025 – Present",
      status: "ACTIVE_RESEARCH",
      focus: "Specialization in AI & Data Science"
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "NITTE Institute of Professional Education",
      period: "2022 – 2025",
      status: "COMPLETED_v3.0",
      focus: "Foundation in Computational Theory"
    }
  ];

  return (
    <Section id="education" title="Academic Foundations" subtitle="Structured knowledge in computer science and advanced data architectures.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {education.map((edu, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.15 }}
            className="group relative border border-border bg-black/40 backdrop-blur-md p-10 overflow-hidden"
          >
             <div className="absolute top-0 left-0 w-1 h-full bg-primary/20 group-hover:bg-primary transition-colors" />
             
             <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/[0.03]">
                <div className="text-primary opacity-50">
                   <GraduationCap size={20} />
                </div>
                <span className="font-mono text-[9px] text-primary uppercase tracking-[0.3em] font-bold">
                   {edu.status}
                </span>
             </div>

            <h3 className="text-xl font-display font-black text-white mb-3 tracking-tight">
              {edu.degree.toUpperCase()}
            </h3>
            <p className="font-mono text-xs text-white/50 mb-6 h-10">{edu.institution}</p>
            
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                 <div className="h-0.5 w-4 bg-primary/40" />
                 <span className="font-mono text-[10px] text-white uppercase tracking-wider">{edu.focus}</span>
              </div>
              <div className="flex items-center gap-2 font-mono text-[10px] text-white/40">
                 <Calendar size={12} className="text-primary" />
                 <span>SCHEDULE_RANGE: {edu.period}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
