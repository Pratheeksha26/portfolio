import { motion, useReducedMotion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Briefcase, Cpu, MapPin, Wrench } from "lucide-react";

const DAILY_TOOLS = ["Python", "TypeScript", "React", "PyTorch", "Pinecone", "Ollama"];

export function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section
      id="about"
      eyebrow="01 — About"
      title="Engineering ML systems end to end"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Plain 3–4 sentence narrative */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-6 space-y-5"
        >
          <p className="type-body text-foreground/90">
            I&apos;m an AI/ML engineer and MCA student in Mangalore, focused on
            turning machine learning models into usable software.
          </p>
          <p className="type-body text-muted-foreground">
            Across two data science internships and several independent builds, I&apos;ve
            shipped multi-modal RAG pipelines, NLP classification models, and
            full-stack web apps with Python, React, and modern LLM tooling.
          </p>
          <p className="type-body text-muted-foreground">
            Right now I&apos;m exploring multi-agent LLM workflows and practical
            deployment pipelines—how to evaluate, serve, and monitor models
            cleanly in production. I&apos;m looking for internships and
            entry-level AI/ML engineering roles where I can contribute across
            both modeling and application code.
          </p>
        </motion.div>

        {/* Compact 2x2 Bento Grid */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <div className="surface p-5">
            <div className="flex items-center gap-2 text-xs font-mono text-primary mb-2.5">
              <Cpu size={14} />
              <span>Current focus</span>
            </div>
            <p className="text-sm font-medium text-foreground mb-1">
              Multi-agent LLM systems &amp; MLOps
            </p>
            <p className="type-small">
              Collaborative retrieval agents, evaluation, and model serving.
            </p>
          </div>

          <div className="surface p-5">
            <div className="flex items-center gap-2 text-xs font-mono text-primary mb-2.5">
              <MapPin size={14} />
              <span>Location</span>
            </div>
            <p className="text-sm font-medium text-foreground mb-1">
              Mangalore, India
            </p>
            <p className="type-small">
              Open to remote or on-site engineering teams.
            </p>
          </div>

          <div className="surface p-5">
            <div className="flex items-center gap-2 text-xs font-mono text-primary mb-2.5">
              <Briefcase size={14} />
              <span>Experience</span>
            </div>
            {/* TODO(pratheeksha): Confirm if you want additional verified stats here */}
            <p className="text-2xl font-bold text-foreground mb-1">2 Internships</p>
            <p className="type-small">
              Sabudh Foundation &amp; Zephyr Technologies (NLP &amp; RAG).
            </p>
          </div>

          <div className="surface p-5">
            <div className="flex items-center gap-2 text-xs font-mono text-primary mb-2.5">
              <Wrench size={14} />
              <span>Daily tools</span>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {DAILY_TOOLS.map((tool) => (
                <span
                  key={tool}
                  className="px-2.5 py-1 rounded-full text-xs font-mono bg-secondary text-foreground/90 border border-border"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
