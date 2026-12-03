import { motion, useReducedMotion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { AWARDS, CERTIFICATES } from "@/data/certificates";

export function Certificates() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section
      id="certificates"
      eyebrow="07 — Certificates"
      title="Certificates & awards"
      subtitle="Verified coursework and academic recognition."
    >
      <div className="space-y-10">
        {/* Certificates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CERTIFICATES.map((cert, idx) => (
            <motion.article
              key={cert.title}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.2) }}
              className="surface p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between gap-3 mb-2">
                  <span className="text-xs font-mono text-primary">
                    {cert.issuer}
                  </span>
                  <span className="text-xs font-mono text-muted-foreground shrink-0">
                    {cert.date}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {cert.title}
                </h3>
                <p className="type-small mb-4">{cert.summary}</p>
              </div>

              {cert.verifyUrl && (
                <div className="pt-3 border-t border-border/70">
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                  >
                    <span>Verify credential</span>
                    <ExternalLink size={13} />
                  </a>
                </div>
              )}
            </motion.article>
          ))}
        </div>

        {/* Academic Awards */}
        <div>
          <h3 className="type-eyebrow mb-4">Academic awards</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {AWARDS.map((award) => (
              <div
                key={award.title}
                className="surface p-5 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5">
                  <span className="h-9 w-9 rounded-full bg-primary/10 border border-primary/25 text-primary flex items-center justify-center shrink-0">
                    <Award size={16} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {award.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{award.issuer}</p>
                  </div>
                </div>
                <span className="text-xs font-mono text-muted-foreground shrink-0">
                  {award.year}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
