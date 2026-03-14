import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { GraduationCap, Calendar } from "lucide-react";

export function Education() {
  const education = [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "St. Aloysius Institute of Management and Information Technology",
      period: "Aug 2025 - Present",
      status: "First-year student"
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "NITTE Institute of Professional Education",
      period: "Sep 2022 - May 2025",
      status: "Graduated"
    }
  ];

  return (
    <Section id="education" className="bg-secondary text-secondary-foreground" title="Education" subtitle="My academic background.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {education.map((edu, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.2 }}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors"
          >
            <div className="w-14 h-14 rounded-full bg-primary/20 text-primary flex items-center justify-center mb-6">
              <GraduationCap size={28} />
            </div>
            <h3 className="text-2xl font-bold font-display mb-2">{edu.degree}</h3>
            <p className="text-lg text-white/80 mb-6">{edu.institution}</p>
            
            <div className="flex items-center gap-4 text-sm font-medium">
              <span className="flex items-center gap-2 bg-black/20 px-4 py-1.5 rounded-full">
                <Calendar size={16} /> {edu.period}
              </span>
              <span className="text-primary font-semibold">
                {edu.status}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
