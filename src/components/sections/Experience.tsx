import { motion, useReducedMotion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { EXPERIENCES } from "@/data/experience";

export function Experience() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section
      id="experience"
      eyebrow="03 — Experience"
      title="Where I&apos;ve worked"
      subtitle="Data science and machine learning internships focused on NLP and retrieval systems."
    >
      <div className="relative border-l border-border ml-3 pl-8 space-y-8 max-w-4xl">
        {EXPERIENCES.map((exp, idx) => (
          <motion.article
            key={`${exp.company}-${exp.period}`}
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
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4">
                <div>
                  <h3 className="type-h3">{exp.role}</h3>
                  <p className="text-sm font-medium text-primary mt-1">
                    {exp.company}
                  </p>
                </div>
                <div className="text-xs font-mono text-muted-foreground sm:text-right shrink-0">
                  <div>{exp.period}</div>
                  <div className="mt-0.5">{exp.location}</div>
                </div>
              </div>

              <p className="text-sm text-foreground/85 mb-4">{exp.summary}</p>

              <ul className="space-y-2.5 mb-5">
                {exp.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-border/70">
                {exp.tech.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-full text-xs font-mono bg-secondary text-foreground/85 border border-border"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
