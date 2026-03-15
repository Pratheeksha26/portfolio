import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { GraduationCap, Calendar } from "lucide-react";

export function Education() {
  const education = [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "St. Aloysius Institute of Management and Information Technology",
      period: "Aug 2025 – Present",
      status: "Currently Enrolled"
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "NITTE Institute of Professional Education",
      period: "Sep 2022 – May 2025",
      status: "Graduated"
    }
  ];

  return (
    <Section id="education" className="bg-slate-50" title="Education" subtitle="My academic background.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {education.map((edu, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.15 }}
            className="bg-white rounded-2xl border border-slate-200 p-8 hover:border-primary/30 hover:shadow-md transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-5">
              <GraduationCap size={24} />
            </div>
            <h3 className="text-xl font-bold font-display text-foreground mb-2">{edu.degree}</h3>
            <p className="text-muted-foreground text-sm mb-5 leading-relaxed">{edu.institution}</p>
            <div className="flex items-center gap-3 flex-wrap">
              <span className="flex items-center gap-1.5 text-xs font-medium bg-slate-100 text-slate-600 px-3 py-1.5 rounded-full">
                <Calendar size={13} /> {edu.period}
              </span>
              <span className="text-xs font-semibold text-primary bg-primary/8 px-3 py-1.5 rounded-full border border-primary/20">
                {edu.status}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
