import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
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
  RotateCw,
  Hand,
} from "lucide-react";
import { EXPERIENCES } from "@/data/experience";
import { EDUCATION } from "@/data/education";
import { HACKATHONS } from "@/data/hackathons";
import { AWARDS, CERTIFICATES } from "@/data/certificates";
import { PROJECTS, type Project } from "@/data/projects";
import { SKILL_GROUPS } from "@/data/skills";
import {
  setRobotDrag,
  stageState,
  triggerRobotBarrelRoll,
  triggerRobotWave,
} from "@/lib/stageState";
import { cleanUserText } from "@/lib/text";
import { FEATURED_PROJECT_COUNT, PROJECT_BEAT_COUNT } from "@/story/slides";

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
  const dragOriginRef = useRef<{
    pointerId: number;
    x: number;
    y: number;
    yaw: number;
    pitch: number;
  } | null>(null);
  const phrases = ["LLM apps", "RAG pipelines", "ML models"];

  useEffect(() => {
    const id = window.setInterval(() => setPhraseIndex((value) => (value + 1) % phrases.length), 2800);
    return () => window.clearInterval(id);
  }, [phrases.length]);

  const startRobotDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const { yaw, pitch } = stageState.robotDrag;
    dragOriginRef.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      yaw,
      pitch,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    setRobotDrag(yaw, pitch, stageState.robotDrag.offsetX, stageState.robotDrag.offsetY, true);
  };

  const moveRobot = (event: ReactPointerEvent<HTMLDivElement>) => {
    const origin = dragOriginRef.current;
    if (!origin || origin.pointerId !== event.pointerId) return;
    const yaw = Math.max(-Math.PI, Math.min(Math.PI, origin.yaw + (event.clientX - origin.x) * 0.008));
    const pitch = Math.max(-0.75, Math.min(0.75, origin.pitch + (event.clientY - origin.y) * 0.006));
    setRobotDrag(yaw, pitch, stageState.robotDrag.offsetX, stageState.robotDrag.offsetY, true);
  };

  const stopRobotDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const origin = dragOriginRef.current;
    if (!origin || origin.pointerId !== event.pointerId) return;
    dragOriginRef.current = null;
    setRobotDrag(
      stageState.robotDrag.yaw,
      stageState.robotDrag.pitch,
      stageState.robotDrag.offsetX,
      stageState.robotDrag.offsetY,
      false
    );
  };

  return (
    <div className="film-grid relative flex h-full items-center px-5 py-24 sm:px-10 lg:px-16">
      <div
        aria-label="Drag to turn the 3D robot"
        onPointerDown={startRobotDrag}
        onPointerMove={moveRobot}
        onPointerUp={stopRobotDrag}
        onPointerCancel={stopRobotDrag}
        className="absolute bottom-[2%] right-0 top-[70%] z-[1] w-[42%] cursor-grab touch-pan-y select-none active:cursor-grabbing sm:inset-y-[38%] lg:inset-y-20 lg:w-[46%]"
      />
      <div className="relative z-10 max-w-[78%] lg:max-w-[52%]">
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
          {__RESUME_AVAILABLE__ && (
            <a href="/resume.pdf" className="film-button" target="_blank" rel="noreferrer">
              Resume
            </a>
          )}
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <button type="button" onClick={triggerRobotWave} className="film-button">
            Say hi <Hand size={15} />
          </button>
          <button type="button" onClick={triggerRobotBarrelRoll} className="film-button">
            Spin robot <RotateCw size={15} />
          </button>
        </div>
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
          Drag the robot to turn it
        </p>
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
        {__PROFILE_AVAILABLE__ && (
          <img src="/profile.jpg" alt="Pratheeksha" className="absolute right-8 top-24 h-28 w-28 rounded-full object-cover border border-border max-sm:static max-sm:mb-[-1.25rem] max-sm:ml-auto max-sm:h-14 max-sm:w-14" />
        )}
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

export function ProjectScene({
  project,
  index,
  onNext,
  onPrevious,
}: {
  project: Project;
  index: number;
  onNext: () => void;
  onPrevious: () => void;
}) {
  return (
    <>
      <div className="film-grid h-full px-5 pb-24 pt-24 sm:px-10 lg:px-16">
        <div className="mx-auto grid h-full max-w-6xl items-center gap-3 sm:gap-6 lg:grid-cols-[.78fr_1.22fr] lg:gap-8">
          <article className="relative z-10 max-w-xl">
            <p className="font-mono text-xs text-primary">{String(index + 1).padStart(2, "0")} / {PROJECT_BEAT_COUNT} — {project.category}</p>
            <h1 className="mt-4 text-[clamp(2.8rem,6vw,6.5rem)] leading-[0.9] tracking-[-0.05em] text-foreground">{project.title}</h1>
            <p className="mt-5 max-w-lg text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">{cleanUserText(project.summary)}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tags.slice(0, 5).map((tag) => <span key={tag} className="film-chip">{tag}</span>)}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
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
          <figure className="film-project-image relative mx-auto aspect-[16/9] w-full overflow-hidden rounded-[1.75rem] border border-border/70 bg-card/70">
            <img
              src={project.media?.cover}
              alt={`${project.title} preview`}
              className="absolute inset-0 h-full w-full object-contain"
            />
          </figure>
        </div>
      </div>
      <div className="fixed bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 rounded-full border border-border/70 bg-background/80 px-3 py-2 backdrop-blur-md">
        <button type="button" aria-label="Previous project" onClick={onPrevious} className="film-icon-button"><ArrowLeft size={16} /></button>
        <span className="font-mono text-xs text-primary">{String(index + 1).padStart(2, "0")} / {PROJECT_BEAT_COUNT}</span>
        <button type="button" aria-label="Next project" onClick={onNext} className="film-icon-button"><ArrowRight size={16} /></button>
      </div>
    </>
  );
}

export function MoreProjectsScene({
  projects,
  onNext,
  onPrevious,
}: {
  projects: Project[];
  onNext: () => void;
  onPrevious: () => void;
}) {
  return (
    <>
      <div className="film-grid flex h-full flex-col px-5 pb-24 pt-24 sm:px-10 lg:px-16">
        <header className="mx-auto mb-5 w-full max-w-6xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
            04 — More projects
          </p>
          <h1 className="mt-2 text-[clamp(2.2rem,4vw,4rem)] leading-none tracking-[-0.05em] text-foreground">
            Also in the portfolio.
          </h1>
        </header>
        <div className="mx-auto grid min-h-0 w-full max-w-6xl flex-1 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          {projects.map((project, offset) => {
            const projectIndex = FEATURED_PROJECT_COUNT + offset;
            return (
              <article
                key={project.slug}
                className="film-card flex min-h-0 flex-col overflow-hidden p-3 sm:p-5"
              >
                <p className="font-mono text-[9px] uppercase tracking-[0.13em] text-primary sm:text-[10px]">
                  {project.category} · {project.year}
                </p>
                <h2 className="mt-2 text-sm font-semibold leading-tight text-foreground sm:text-lg">
                  {project.title}
                </h2>
                <p className="mt-2 line-clamp-2 text-[11px] leading-4 text-muted-foreground sm:text-sm sm:leading-5">
                  {cleanUserText(project.summary)}
                </p>
                <div className="mt-auto flex flex-wrap gap-1 pt-2 sm:gap-1.5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="film-chip text-[9px] sm:text-[10px]">
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/projects/${project.slug}`}
                  onClick={() => {
                    try {
                      window.sessionStorage.setItem("film-project-index", String(projectIndex));
                      window.sessionStorage.setItem("film-project-slug", project.slug);
                    } catch {}
                  }}
                  className="mt-2 inline-flex items-center gap-1 self-start text-[11px] font-medium text-primary hover:underline sm:mt-3 sm:text-xs"
                >
                  Case study <ArrowRight size={13} />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
      <div className="fixed bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 rounded-full border border-border/70 bg-background/80 px-3 py-2 backdrop-blur-md">
        <button type="button" aria-label="Previous project" onClick={onPrevious} className="film-icon-button"><ArrowLeft size={16} /></button>
        <span className="font-mono text-xs text-primary">04 / 04</span>
        <button type="button" aria-label="Next chapter" onClick={onNext} className="film-icon-button"><ArrowRight size={16} /></button>
      </div>
    </>
  );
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
          <div className="mt-8 flex flex-wrap gap-3 max-sm:grid max-sm:grid-cols-2 max-sm:items-center">
            <a href={`mailto:${EMAIL}`} className="film-button film-button-primary"><Mail size={16} /> Email me</a>
            <button type="button" onClick={copyEmail} className="film-button">
              {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? "Copied" : "Copy email"}
            </button>
            <a href="https://github.com/Pratheeksha26" target="_blank" rel="noreferrer" className="film-icon-button" aria-label="GitHub"><Github size={17} /></a>
            <a href="https://www.linkedin.com/in/pratheeksha-89b02b259" target="_blank" rel="noreferrer" className="film-icon-button" aria-label="LinkedIn"><Linkedin size={17} /></a>
          </div>
          <div className="mt-8 flex flex-wrap gap-3 max-sm:grid max-sm:grid-cols-2 max-sm:items-center">
            <button type="button" onClick={() => triggerRobotWave()} className="film-button">Say hi</button>
            <button type="button" onClick={() => triggerRobotBarrelRoll()} className="film-button">Barrel roll</button>
            <button type="button" onClick={onBackToStart} className="film-button max-sm:col-span-2"><ArrowLeft size={15} /> Back to start</button>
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
          <div className="film-card self-end p-5 text-sm text-muted-foreground max-sm:w-[65%] max-sm:justify-self-start">
            Email is the fastest way to reach me.
          </div>
        )}
      </div>
    </div>
  );
}
