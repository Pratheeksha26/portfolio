import { useEffect, useState, type FormEvent } from "react";
import { Link } from "wouter";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { EXPERIENCES } from "@/data/experience";
import { EDUCATION } from "@/data/education";
import { HACKATHONS } from "@/data/hackathons";
import { AWARDS, CERTIFICATES } from "@/data/certificates";
import { PROJECTS, type Project } from "@/data/projects";
import { SKILL_GROUPS } from "@/data/skills";
import {
  setHoveredProject,
  triggerRobotBarrelRoll,
  triggerRobotWave,
} from "@/lib/stageState";

const EMAIL = "pratheeksha2606@gmail.com";

function ChapterHeading({
  number,
  title,
  eyebrow,
  caption,
}: {
  number: string;
  title: React.ReactNode;
  eyebrow: string;
  caption: string;
}) {
  return (
    <header className="relative z-10">
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-primary">
        {number} — {eyebrow}
      </p>
      <h1 className="max-w-5xl text-[clamp(3rem,7vw,7.25rem)] leading-[0.88] tracking-[-0.055em] text-foreground">
        {title}
      </h1>
      <p className="mt-6 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
        {caption}
      </p>
    </header>
  );
}

export function HeroScene({ onNext }: { onNext: () => void }) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const phrases = ["LLM apps", "RAG pipelines", "ML models"];

  useEffect(() => {
    const id = window.setInterval(() => setPhraseIndex((value) => (value + 1) % phrases.length), 2800);
    return () => window.clearInterval(id);
  }, [phrases.length]);

  return (
    <div className="film-grid flex h-full items-center px-5 py-24 sm:px-10 lg:px-16">
      <div className="max-w-6xl">
        <ChapterHeading
          number="00"
          eyebrow="Prologue"
          title={
            <>
              Hi, I&apos;m <em className="font-serif font-normal text-primary">Pratheeksha.</em>
            </>
          }
          caption="I turn machine learning ideas into software that people can use."
        />
        <p className="mt-8 flex items-center gap-3 text-lg text-foreground/85 sm:text-2xl">
          Building <span className="min-w-[9ch] font-serif italic text-primary">{phrases[phraseIndex]}</span>
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <button type="button" onClick={onNext} className="film-button film-button-primary">
            Begin the story <ArrowDown size={16} />
          </button>
          <a href="/resume.pdf" className="film-button" target="_blank" rel="noreferrer">
            Resume
          </a>
        </div>
      </div>
    </div>
  );
}

export function AboutScene() {
  return (
    <div className="film-grid flex h-full items-center px-5 py-24 sm:px-10 lg:px-16">
      <div className="grid w-full max-w-6xl gap-10 lg:grid-cols-[1.15fr_.85fr]">
        <ChapterHeading
          number="01"
          eyebrow="Origin"
          title={<>I build the bridge from <em className="font-serif font-normal text-primary">models</em> to real software.</>}
          caption="That curiosity starts with data, and it continues until an application is dependable enough to use."
        />
        <div className="grid grid-cols-2 gap-3 self-end">
          {[
            ["Current focus", "Multi-agent LLM systems & MLOps"],
            ["Location", "Mangalore, India"],
            ["Experience", "2 internships"],
            ["Daily tools", "Python · React · Pinecone"],
          ].map(([label, value], index) => (
            <article key={label} className={`film-card min-h-32 p-5 ${index === 0 ? "col-span-2" : ""}`}>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">{label}</p>
              <p className="mt-3 text-sm leading-6 text-foreground sm:text-base">{value}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SkillsScene() {
  return (
    <div className="film-grid flex h-full items-center px-5 py-24 sm:px-10 lg:px-16">
      <div className="grid w-full max-w-6xl gap-8 lg:grid-cols-[.8fr_1.2fr]">
        <ChapterHeading
          number="02"
          eyebrow="Toolkit"
          title={<>The tools I reach for <em className="font-serif font-normal text-primary">often.</em></>}
          caption="Each skill is tied to work where it solved a practical problem."
        />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <article key={group.title} className="film-card p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">{group.title}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  item.usedIn ? (
                    <Link key={item.name} href={`/projects/${item.usedIn.slug}`} className="film-chip">
                      {item.name}
                    </Link>
                  ) : (
                    <span key={item.name} className="film-chip">{item.name}</span>
                  )
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ExperienceScene() {
  return (
    <div className="film-grid flex h-full items-center px-5 py-24 sm:px-10 lg:px-16">
      <div className="w-full max-w-6xl">
        <ChapterHeading
          number="03"
          eyebrow="Proof"
          title={<>Where the work became <em className="font-serif font-normal text-primary">real.</em></>}
          caption="Two internships turned experimentation into pipelines, APIs, and evaluation work."
        />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {EXPERIENCES.map((experience) => (
            <article key={`${experience.company}-${experience.role}`} className="film-card border-l-2 border-l-primary p-5">
              <p className="font-mono text-[10px] text-primary">{experience.period}</p>
              <h2 className="mt-2 text-xl font-semibold text-foreground">{experience.role}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{experience.company} · {experience.location}</p>
              <p className="mt-4 text-sm leading-6 text-foreground/85">{experience.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectScene({ project, index, onNext, onPrevious }: {
  project: Project;
  index: number;
  onNext: () => void;
  onPrevious: () => void;
}) {
  return (
    <div className="film-grid h-full px-5 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto grid h-full max-w-6xl items-center gap-8 lg:grid-cols-[.78fr_1.22fr]">
        <article className="relative z-10 max-w-xl">
          <p className="font-mono text-xs text-primary">{String(index + 1).padStart(2, "0")} / 07 — {project.category}</p>
          <h1 className="mt-4 text-[clamp(2.8rem,6vw,6.5rem)] leading-[0.9] tracking-[-0.05em] text-foreground">{project.title}</h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground">{project.summary}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.slice(0, 5).map((tag) => <span key={tag} className="film-chip">{tag}</span>)}
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={`/projects/${project.slug}`}
              onClick={() => {
                try {
                  window.sessionStorage.setItem("film-project-index", String(index));
                  window.sessionStorage.setItem("film-project-slug", project.slug);
                } catch {}
              }}
              className="film-button film-button-primary"
            >
              View case study <ArrowRight size={16} />
            </Link>
            {project.links.live && (
              <a href={project.links.live} target="_blank" rel="noreferrer" className="film-button">
                Live demo <ExternalLink size={15} />
              </a>
            )}
          </div>
        </article>
        <figure
          onMouseEnter={() => setHoveredProject(project.slug)}
          onMouseLeave={() => setHoveredProject(null)}
          className="relative min-h-[42vh] overflow-hidden rounded-[1.75rem] border border-border/70 bg-card/70 lg:min-h-[62vh]"
        >
          {project.media?.cover ? (
            <img src={project.media.cover} alt={`${project.title} preview`} className="h-full w-full object-cover" />
          ) : (
            <div className="film-grid flex h-full flex-col justify-end p-8">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">{project.year} · {project.role}</p>
              <div className="mt-auto mb-2 h-28 border-l border-t border-primary/40" />
              <p className="text-sm text-muted-foreground">Designed project placeholder</p>
            </div>
          )}
        </figure>
      </div>
      <div className="fixed bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 rounded-full border border-border/70 bg-background/80 px-3 py-2 backdrop-blur-md">
        <button type="button" aria-label="Previous project" onClick={onPrevious} className="film-icon-button"><ArrowLeft size={16} /></button>
        <span className="font-mono text-xs text-primary">{String(index + 1).padStart(2, "0")} / 07</span>
        <button type="button" aria-label="Next project" onClick={onNext} className="film-icon-button"><ArrowRight size={16} /></button>
      </div>
    </div>
  );
}

export function ProjectScenes({ onNavigateProject }: { onNavigateProject: (index: number) => void }) {
  return PROJECTS.map((project, index) => (
    <ProjectScene
      key={project.slug}
      project={project}
      index={index}
      onNext={() => onNavigateProject(Math.min(index + 1, PROJECTS.length - 1))}
      onPrevious={() => onNavigateProject(Math.max(index - 1, 0))}
    />
  ));
}

export function HackathonsScene() {
  return (
    <div className="film-grid flex h-full items-center px-5 py-24 sm:px-10 lg:px-16">
      <div className="w-full max-w-6xl">
        <ChapterHeading
          number="05"
          eyebrow="Under Pressure"
          title={<>Build fast. <em className="font-serif font-normal text-primary">Stay useful.</em></>}
          caption="A clock exposes which ideas are solid and which details still need work."
        />
        <div className="mt-8 grid gap-3 md:grid-cols-3">
          {HACKATHONS.map((item) => (
            <article key={`${item.name}-${item.projectTitle}`} className="film-card p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-primary">{item.result}</p>
              <h2 className="mt-3 text-lg font-semibold text-foreground">{item.projectTitle}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export function EducationScene() {
  return (
    <div className="film-grid flex h-full items-center px-5 py-24 sm:px-10 lg:px-16">
      <div className="w-full max-w-6xl">
        <ChapterHeading
          number="06"
          eyebrow="Foundations"
          title={<>Education laid the <em className="font-serif font-normal text-primary">base.</em></>}
          caption="Computer science fundamentals still shape how I approach systems and trade-offs."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {EDUCATION.map((entry, index) => (
            <article key={entry.degree} className={`film-card p-6 ${index === 1 ? "md:translate-y-8" : ""}`}>
              <p className="font-mono text-[10px] text-primary">{entry.period} · {entry.status}</p>
              <h2 className="mt-3 text-xl font-semibold text-foreground">{entry.degree}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{entry.institution}</p>
              <p className="mt-5 text-sm text-foreground/85">{entry.focus}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CertificatesScene() {
  return (
    <div className="film-grid flex h-full items-center px-5 py-24 sm:px-10 lg:px-16">
      <div className="w-full max-w-6xl">
        <ChapterHeading
          number="07"
          eyebrow="Recognition"
          title={<>Keep learning, <em className="font-serif font-normal text-primary">quietly.</em></>}
          caption="Credentials support the work; they do not replace the work."
        />
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATES.map((certificate) => (
            <article key={certificate.title} className="film-card p-5">
              <p className="font-mono text-[10px] text-primary">{certificate.issuer} · {certificate.date}</p>
              <h2 className="mt-3 text-base font-semibold text-foreground">{certificate.title}</h2>
              {certificate.verifyUrl && (
                <a href={certificate.verifyUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1 text-xs text-primary">
                  Verify <ExternalLink size={12} />
                </a>
              )}
            </article>
          ))}
        </div>
        {AWARDS.length > 0 && (
          <p className="mt-5 text-sm text-muted-foreground">{AWARDS.map((award) => award.title).join(" · ")}</p>
        )}
      </div>
    </div>
  );
}

export function ContactScene({ onBackToStart }: { onBackToStart: () => void }) {
  const [copied, setCopied] = useState(false);
  const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim();
  const [submitting, setSubmitting] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!endpoint) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setSubmitting(true);
    try {
      await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      form.reset();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="film-grid flex h-full items-center px-5 py-24 sm:px-10 lg:px-16">
      <div className="grid w-full max-w-6xl gap-10 lg:grid-cols-[1fr_.7fr]">
        <div>
          <ChapterHeading
            number="08"
            eyebrow="Next chapter"
            title={<>Let&apos;s build something <em className="font-serif font-normal text-primary">useful.</em></>}
            caption="I’m open to internships and entry-level AI/ML engineering roles."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${EMAIL}`} className="film-button film-button-primary"><Mail size={16} /> Email me</a>
            <button type="button" onClick={copyEmail} className="film-button">
              {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? "Copied" : "Copy email"}
            </button>
            <a href="https://github.com/Pratheeksha26" target="_blank" rel="noreferrer" className="film-icon-button" aria-label="GitHub"><Github size={17} /></a>
            <a href="https://www.linkedin.com/in/pratheeksha-89b02b259" target="_blank" rel="noreferrer" className="film-icon-button" aria-label="LinkedIn"><Linkedin size={17} /></a>
          </div>
          <div className="mt-8 flex gap-3">
            <button type="button" onClick={() => triggerRobotWave()} className="film-button">Say hi</button>
            <button type="button" onClick={() => triggerRobotBarrelRoll()} className="film-button">Barrel roll</button>
            <button type="button" onClick={onBackToStart} className="film-button"><ArrowLeft size={15} /> Back to start</button>
          </div>
        </div>
        {endpoint ? (
          <form onSubmit={submit} className="film-card space-y-3 p-5">
            <label className="grid gap-1 text-xs text-muted-foreground">Name<input name="name" required className="film-input" /></label>
            <label className="grid gap-1 text-xs text-muted-foreground">Email<input name="email" type="email" required className="film-input" /></label>
            <label className="grid gap-1 text-xs text-muted-foreground">Message<textarea name="message" required minLength={10} className="film-input min-h-24" /></label>
            <button type="submit" disabled={submitting} className="film-button film-button-primary">{submitting ? "Sending..." : "Send message"}</button>
          </form>
        ) : (
          <div className="film-card self-end p-5 text-sm text-muted-foreground">
            Email is the fastest way to reach me.
          </div>
        )}
      </div>
    </div>
  );
}
