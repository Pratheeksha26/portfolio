import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { HACKATHONS } from "@/data/hackathons";

export function Hackathons() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section
      id="hackathons"
      eyebrow="06 — Hackathons"
      title="Hackathons"
      subtitle="Rapid prototypes built under time constraints."
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {HACKATHONS.map((item, idx) => (
          <motion.article
            key={item.projectTitle}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.24) }}
            className="surface p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-primary/10 text-primary border border-primary/25">
                  {item.result}
                </span>
                {item.year && (
                  <span className="text-xs font-mono text-muted-foreground">
                    {item.year}
                  </span>
                )}
              </div>

              <h3 className="type-h3 mb-1">{item.projectTitle}</h3>
              <p className="text-xs font-mono text-muted-foreground mb-4">
                {item.name} · {item.organizer}
              </p>

              <p className="type-small text-foreground/80 mb-5">{item.summary}</p>
            </div>

            <div className="space-y-4 pt-4 border-t border-border/70">
              <div className="flex flex-wrap gap-1.5">
                {item.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-secondary text-muted-foreground border border-border"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                >
                  <Github size={14} />
                  <span>Repository</span>
                  <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
