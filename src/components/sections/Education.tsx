import { motion, useReducedMotion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { EDUCATION } from "@/data/education";

export function Education() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section
      id="education"
      eyebrow="05 — Education"
      title="Education"
      subtitle="Academic background in computer applications, AI, and data science."
    >
      <div className="relative border-l border-border ml-3 pl-8 space-y-6 max-w-4xl">
        {EDUCATION.map((edu, idx) => (
          <motion.article
            key={edu.degree}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: Math.min(idx * 0.08, 0.24) }}
            className="relative"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[39px] top-6 h-3 w-3 rounded-full bg-background border-2 border-primary"
            />

            <div className="surface p-6 md:p-8">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-2">
                <h3 className="type-h3">{edu.degree}</h3>
                <span className="text-xs font-mono text-primary shrink-0">
                  {edu.period} · {edu.status}
                </span>
              </div>
              <p className="text-sm font-medium text-foreground/85 mb-2">
                {edu.institution}
              </p>
              <p className="type-small">{edu.focus}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
