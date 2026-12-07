import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import {
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { AWARDS, CERTIFICATES } from "@/data/certificates";
import { EDUCATION } from "@/data/education";
import { EXPERIENCES } from "@/data/experience";
import { HACKATHONS } from "@/data/hackathons";
import { PROJECT_INFO } from "@/data/projectinfo";
import { PROJECTS } from "@/data/projects";
import { SKILL_GROUPS } from "@/data/skills";
import { Footer } from "@/components/layout/Footer";
import { cleanUserText } from "@/lib/text";
import {
  stageState,
  subscribeStageState,
  toggleRobotBreakApart,
  triggerRobotCheer,
  triggerRobotSpin,
  triggerRobotWave,
} from "@/lib/stageState";
import { toast } from "sonner";

const SECTIONS = [
  "home",
  "about",
  "manifesto",
  "projects",
  "experience",
  "skills",
  "education",
  "hackathons",
  "certificates",
  "contact",
];

function RobotDock({ className = "" }: { className?: string }) {
  const mode = className.includes("manifesto")
    ? "scrub"
    : className.includes("about")
      ? "flip"
      : className.includes("hero")
        ? "look"
        : className.includes("experience")
          ? "idle"
          : className.includes("skills")
            ? "spin"
            : className.includes("contact")
              ? "wave"
              : "idle";

  return (
    <div
      className={`robot-dock ${className}`}
      data-robot-dock
      data-mode={mode}
      aria-hidden="true"
    />
  );
}

function PortfolioLoader() {
  const [progress, setProgress] = useState(0);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(100);
      setComplete(true);
      return;
    }

    const timer = window.setInterval(() => {
      setProgress((current) => {
        const next = Math.min(100, current + 4);
        if (next === 100) {
          window.clearInterval(timer);
          window.setTimeout(() => setComplete(true), 250);
        }
        return next;
      });
    }, 45);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      className={`portfolio-loader${complete ? " is-done" : ""}`}
      role="status"
      aria-label={
        complete ? "Portfolio loaded" : `Loading portfolio ${progress}%`
      }
      aria-hidden={complete}
    >
      <span>{progress}</span>
      <i style={{ transform: `scaleX(${progress / 100})` }} />
    </div>
  );
}

function CustomCursor() {
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || window.matchMedia("(pointer: coarse)").matches) return;

    const onPointerMove = (event: PointerEvent) => {
      cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
      cursor.classList.toggle(
        "is-hovering",
        Boolean(
          (event.target as Element | null)?.closest(
            "a, button, .skill-orbit-label",
          ),
        ),
      );

      const card = (event.target as Element | null)?.closest<HTMLElement>(
        "[data-tilt]",
      );
      if (
        card &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        const bounds = card.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;
        card.style.setProperty("--x", `${x * 100}%`);
        card.style.setProperty("--y", `${y * 100}%`);
        card.style.transform = `perspective(800px) rotateX(${(0.5 - y) * 10}deg) rotateY(${(x - 0.5) * 12}deg)`;
      }

      const button = (event.target as Element | null)?.closest<HTMLElement>(
        ".portfolio-button",
      );
      if (
        button &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        const bounds = button.getBoundingClientRect();
        button.style.translate = `${(event.clientX - bounds.left - bounds.width / 2) * 0.25}px ${(event.clientY - bounds.top - bounds.height / 2) * 0.35}px`;
      }
    };

    const onPointerLeave = (event: PointerEvent) => {
      const target = event.target as Element | null;
      const relatedTarget = event.relatedTarget;
      const card = target?.closest<HTMLElement>("[data-tilt]");
      const button = target?.closest<HTMLElement>(".portfolio-button");
      if (relatedTarget instanceof Node && card?.contains(relatedTarget))
        return;
      if (relatedTarget instanceof Node && button?.contains(relatedTarget))
        return;
      card?.style.removeProperty("transform");
      button?.style.removeProperty("translate");
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerout", onPointerLeave, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerout", onPointerLeave);
    };
  }, []);

  return (
    <span ref={cursorRef} className="portfolio-cursor" aria-hidden="true" />
  );
}

function SkillsOrbit() {
  const orbitRef = useRef<HTMLDivElement>(null);
  const skills = SKILL_GROUPS.flatMap((group) =>
    group.items.map((item) => item.name),
  );

  useEffect(() => {
    const orbit = orbitRef.current;
    if (!orbit) return;

    const tags = Array.from(
      orbit.querySelectorAll<HTMLElement>(".skill-orbit-label"),
    );
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let frame = 0;
    let active = false;

    const renderOrbit = (time: number) => {
      const radius = Math.min(orbit.clientWidth * 0.4, 230);
      tags.forEach((tag, index) => {
        const y = 1 - (2 * (index + 0.5)) / tags.length;
        const ringRadius = Math.sqrt(1 - y * y);
        const angle = index * 2.4 + (reducedMotion ? 0 : time * 0.00025);
        const depth = Math.sin(angle) * ringRadius;
        tag.style.transform = `translate(-50%, -50%) translate(${Math.cos(angle) * ringRadius * radius}px, ${y * radius}px) scale(${0.75 + depth * 0.25})`;
        tag.style.opacity = String(0.6 + depth * 0.4);
        tag.style.zIndex = depth > 0 ? "4" : "0";
      });
      if (active && !reducedMotion) {
        frame = window.requestAnimationFrame(renderOrbit);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      window.cancelAnimationFrame(frame);
      if (active) {
        if (reducedMotion) renderOrbit(0);
        else frame = window.requestAnimationFrame(renderOrbit);
      }
    });

    observer.observe(orbit);
    return () => {
      active = false;
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div id="orbit" className="skills-orbit" ref={orbitRef}>
      <div className="skills-orbit-core" aria-hidden="true" />
      <div
        className="skills-orbit-ring skills-orbit-ring-outer"
        aria-hidden="true"
      />
      <div
        className="skills-orbit-ring skills-orbit-ring-inner"
        aria-hidden="true"
      />
      {skills.map((skill, index) => (
        <span className="skill-orbit-label" key={`${skill}-${index}`}>
          {skill}
        </span>
      ))}
    </div>
  );
}

function ScrollHud() {
  const activeSectionRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLElement>(null);
  const progressValueRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const midpoint = window.innerHeight * 0.48;
        const active = SECTIONS.find((id) => {
          const section = document.getElementById(id);
          if (!section) return false;
          const bounds = section.getBoundingClientRect();
          return bounds.top <= midpoint && bounds.bottom > midpoint;
        });
        if (active && activeSectionRef.current) {
          activeSectionRef.current.textContent = active;
        }
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
        progressRef.current?.style.setProperty(
          "--scroll-progress",
          `${progress}%`,
        );
        if (progressValueRef.current) {
          progressValueRef.current.textContent = String(Math.round(progress));
        }

        const manifesto = document.getElementById("manifesto");
        const words = manifesto?.querySelectorAll<HTMLElement>(
          "[data-manifesto-word]",
        );
        if (manifesto && words?.length) {
          const bounds = manifesto.getBoundingClientRect();
          const range = Math.max(bounds.height - window.innerHeight, 1);
          const sectionProgress = Math.max(0, Math.min(1, -bounds.top / range));
          const activeWord = Math.floor(sectionProgress * words.length * 1.15);
          words.forEach((word, index) => {
            word.classList.toggle("is-lit", index <= activeWord);
            word.classList.toggle("is-current", index === activeWord);
          });
        }
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <aside className="portfolio-hud" aria-hidden="true">
      <span ref={activeSectionRef}>home</span>
      <i ref={progressRef} />
      <b ref={progressValueRef}>0</b>
    </aside>
  );
}

export function PlainView() {
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [activeExperience, setActiveExperience] = useState(0);
  const robotBroken = useSyncExternalStore(
    subscribeStageState,
    () => stageState.robotBroken,
    () => false,
  );
  const formEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim();

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setHeadlineIndex((index) => (index + 1) % 3);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  const headlines = ["LLM apps", "RAG pipelines", "ML models"];
  const manifestoText =
    "I don't stop at training models. I take them apart, test every piece, and put them back together as software people can actually use.";
  const includeProjectDetails =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("view") === "plain";
  const repeatedProjects = [...PROJECTS, ...PROJECTS];

  const submitContact = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formEndpoint) return;
    const form = event.currentTarget;
    setSubmitting(true);
    try {
      const response = await fetch(formEndpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) {
        throw new Error(`Contact form request failed (${response.status}).`);
      }
      form.reset();
      toast.success("Message sent");
    } catch (error) {
      console.error("Could not send contact form:", error);
      toast.error("Could not send your message. Please email me directly.");
    } finally {
      setSubmitting(false);
    }
  };

  const activateExperience = (index: number, replayGesture = false) => {
    const experience = EXPERIENCES[index];
    if (!experience) return;
    if (index === activeExperience && !replayGesture) return;
    setActiveExperience(index);
    if (experience.gesture === "wave") triggerRobotWave();
    else triggerRobotCheer();
  };

  return (
    <div className="portfolio-shell">
      <div className="portfolio-moon" aria-hidden="true" />
      <PortfolioLoader />
      <CustomCursor />
      <ScrollHud />
      <main className="portfolio-main">
        <section
          id="home"
          className="portfolio-section portfolio-hero"
          data-portfolio-section
          aria-labelledby="hero-title"
        >
          <div className="portfolio-copy reveal">
            <p className="portfolio-kicker">
              <span className="status-dot" />
              AI / ML engineer · Mangalore, India
            </p>
            <p className="portfolio-intro">Hi, I&apos;m</p>
            <h1 id="hero-title" className="portfolio-display">
              Pratheeksha<span className="display-period">.</span>
            </h1>
            <h2 className="portfolio-rotator">
              I build <em>{headlines[headlineIndex]}</em>
            </h2>
            <p className="portfolio-lead">
              AI/ML engineer and MCA student turning machine learning models
              into useful, human-centered software.
            </p>
            <p className="portfolio-open">
              Open to internships and full-time roles
            </p>
            <div className="portfolio-actions">
              <a className="portfolio-button is-primary" href="#projects">
                Explore my work <ArrowDown size={16} aria-hidden="true" />
              </a>
              <button
                type="button"
                className="portfolio-button"
                onClick={triggerRobotWave}
              >
                <Sparkles size={16} aria-hidden="true" /> Say hello
              </button>
              <button
                type="button"
                className="portfolio-button portfolio-action-quiet"
                onClick={triggerRobotSpin}
              >
                Spin the robot
              </button>
              <button
                type="button"
                className="portfolio-button portfolio-action-quiet"
                aria-pressed={robotBroken}
                onClick={toggleRobotBreakApart}
              >
                {robotBroken ? "Put it back together" : "Break apart"}
              </button>
            </div>
            <div className="portfolio-socials">
              <a
                href="https://github.com/Pratheeksha26"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub"
              >
                <Github size={17} />
              </a>
              <a
                href="https://www.linkedin.com/in/pratheeksha-89b02b259"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn"
              >
                <Linkedin size={17} />
              </a>
              <a href="mailto:pratheeksha2606@gmail.com" aria-label="Email">
                <Mail size={17} />
              </a>
              <span className="portfolio-location">
                <MapPin size={14} aria-hidden="true" /> Mangalore, India
              </span>
            </div>
          </div>
          <RobotDock className="dock-hero" />
          <a className="scroll-cue" href="#about" aria-label="Scroll to About">
            <span>Scroll to explore</span>
            <ArrowDown size={15} aria-hidden="true" />
          </a>
        </section>

        <section
          id="about"
          className="portfolio-section about-section"
          data-portfolio-section
          aria-labelledby="about-title"
        >
          <RobotDock className="dock-about" />
          <div className="portfolio-copy reveal">
            <p className="portfolio-eyebrow">01 / A little about me</p>
            <h2 id="about-title" className="portfolio-heading">
              Engineering ML systems <em>end to end.</em>
            </h2>
            <div className="about-copy">
              <p>
                I&apos;m an AI/ML engineer and MCA student in Mangalore, focused
                on turning machine learning models into usable software.
              </p>
              <p>
                Across two data science internships and several independent
                builds, I&apos;ve shipped multi-modal RAG pipelines, NLP
                classification models, and full-stack web apps with Python,
                React, and modern LLM tooling.
              </p>
              <p>
                Right now I&apos;m exploring multi-agent LLM workflows and
                practical deployment pipelines—how to evaluate, serve, and
                monitor models cleanly in production. I&apos;m looking for
                internships and entry-level AI/ML engineering roles where I can
                contribute across both modeling and application code.
              </p>
            </div>
            <div className="about-facts">
              {[
                ["Current focus", "Multi-agent LLM systems & MLOps"],
                ["Experience", "2 data science internships"],
                ["Based in", "Mangalore, India"],
                ["Building with", "Python · TypeScript · React"],
              ].map(([label, value]) => (
                <article className="about-fact" key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="manifesto"
          className="portfolio-section manifesto-section"
          data-portfolio-section
          aria-label="My approach"
        >
          <div className="manifesto-inner reveal">
            <p className="portfolio-eyebrow">The way I think about building</p>
            <p className="manifesto-copy">
              {manifestoText.split(" ").map((word, index, words) => (
                <span data-manifesto-word key={`${word}-${index}`}>
                  {word}
                  {index < words.length - 1 ? " " : ""}
                </span>
              ))}
            </p>
            <RobotDock className="dock-manifesto" />
          </div>
        </section>

        <div className="portfolio-marquee" aria-hidden="true">
          <div className="marquee-track">
            {Array.from({ length: 2 }, (_, repeat) => (
              <span key={repeat}>
                RAG pipelines <i>✦</i> LLM apps <i>✦</i> ML models <i>✦</i>{" "}
                Multi-agent systems <i>✦</i> Practical AI <i>✦</i>&nbsp;
              </span>
            ))}
          </div>
        </div>

        <section
          id="projects"
          className="portfolio-section projects-section"
          data-portfolio-section
          aria-labelledby="projects-title"
        >
          <div className="section-heading reveal">
            <div>
              <p className="portfolio-eyebrow">02 / Selected work</p>
              <h2 id="projects-title" className="portfolio-heading">
                Built with <em>curiosity.</em>
              </h2>
            </div>
            <p className="section-aside">
              From retrieval systems to everyday tools—ideas shaped into working
              software.
            </p>
          </div>
          <div className="project-reel" aria-label="Project highlights">
            <div className="project-reel-track">
              {repeatedProjects.map((project, index) => {
                const info = PROJECT_INFO[project.slug];
                const duplicate = index >= PROJECTS.length;
                return (
                  <article
                    className="project-reel-card"
                    data-tilt
                    key={`${project.slug}-${index}`}
                    aria-hidden={duplicate || undefined}
                  >
                    <img
                      src={project.media?.cover}
                      alt=""
                      loading="lazy"
                      aria-hidden="true"
                    />
                    <p className="project-reel-category">{project.category}</p>
                    <h3>{project.title}</h3>
                    <p className="project-reel-summary">
                      {cleanUserText(info?.tagline ?? project.summary)}
                    </p>
                    <div className="project-reel-tags">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <div className="project-reel-links">
                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noreferrer noopener"
                          tabIndex={duplicate ? -1 : undefined}
                        >
                          <Github size={14} aria-hidden="true" /> Source
                        </a>
                      )}
                      {project.links.live && (
                        <a
                          href={project.links.live}
                          target="_blank"
                          rel="noreferrer noopener"
                          tabIndex={duplicate ? -1 : undefined}
                        >
                          Live <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      )}
                      <a
                        href={`/projects/${project.slug}`}
                        tabIndex={duplicate ? -1 : undefined}
                      >
                        Case study <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
          {includeProjectDetails && (
            <div className="project-library">
              {PROJECTS.map((project, index) => {
                const info = PROJECT_INFO[project.slug];
                const caseStudy = project.caseStudy;
                return (
                  <article
                    className="project-detail-card reveal"
                    key={project.slug}
                  >
                    <div className="project-detail-top">
                      <span className="project-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="portfolio-eyebrow">
                        {info?.year ?? project.year} · {project.category}
                      </span>
                    </div>
                    <a
                      href={`/projects/${project.slug}`}
                      className="project-cover-link"
                      aria-label={`Open ${project.title} case study`}
                    >
                      {project.media?.cover && (
                        <img
                          src={project.media.cover}
                          alt=""
                          className="project-cover"
                          loading="lazy"
                        />
                      )}
                      <span className="project-cover-arrow">
                        <ArrowUpRight size={18} aria-hidden="true" />
                      </span>
                    </a>
                    <div className="project-detail-copy">
                      <h3>{project.title}</h3>
                      {info?.tagline && (
                        <p className="project-tagline">{info.tagline}</p>
                      )}
                      <p className="project-overview">
                        {cleanUserText(info?.overview ?? project.summary)}
                      </p>
                      {includeProjectDetails && (
                        <p className="project-summary">
                          {cleanUserText(project.summary)}
                        </p>
                      )}
                      {project.role && (
                        <p className="project-meta">{project.role}</p>
                      )}
                      {info?.team && (
                        <p className="project-meta">Team: {info.team}</p>
                      )}
                      {info?.duration && (
                        <p className="project-meta">{info.duration}</p>
                      )}
                      <div className="project-tags">
                        {project.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                      {includeProjectDetails && (
                        <>
                          {info?.features && (
                            <div className="project-info-block">
                              <h4>Features</h4>
                              {info.features.map((feature) => (
                                <p key={feature.title}>
                                  <strong>{feature.title}</strong>
                                  {feature.detail && ` — ${feature.detail}`}
                                </p>
                              ))}
                            </div>
                          )}
                          {info?.challenges && (
                            <div className="project-info-block">
                              <h4>Challenges</h4>
                              {info.challenges.map((item) => (
                                <p key={item.problem}>
                                  <strong>{item.problem}</strong> —{" "}
                                  {item.solution}
                                </p>
                              ))}
                            </div>
                          )}
                          {info?.decisions && (
                            <div className="project-info-block">
                              <h4>Decisions</h4>
                              {info.decisions.map((item) => (
                                <p key={item.decision}>
                                  <strong>{item.decision}</strong> — {item.why}
                                </p>
                              ))}
                            </div>
                          )}
                          {info?.architecture?.description && (
                            <div className="project-info-block">
                              <h4>Architecture</h4>
                              <p>{info.architecture.description}</p>
                            </div>
                          )}
                          {info?.stack && (
                            <div className="project-info-block">
                              <h4>Stack & rationale</h4>
                              {info.stack.map((item) => (
                                <p key={item.name}>
                                  <strong>{item.name}</strong>
                                  {item.why && ` — ${item.why}`}
                                </p>
                              ))}
                            </div>
                          )}
                          {info?.metrics && (
                            <div className="project-info-block">
                              <h4>Metrics</h4>
                              {info.metrics.map((item) => (
                                <p key={item.label}>
                                  <strong>
                                    {item.label}: {item.value}
                                  </strong>
                                  {item.note && ` — ${item.note}`}
                                </p>
                              ))}
                            </div>
                          )}
                          {info?.timeline && (
                            <div className="project-info-block">
                              <h4>Timeline</h4>
                              {info.timeline.map((item) => (
                                <p key={`${item.date}-${item.milestone}`}>
                                  <strong>{item.date}:</strong> {item.milestone}
                                </p>
                              ))}
                            </div>
                          )}
                          {info?.learnings && (
                            <div className="project-info-block">
                              <h4>Learnings</h4>
                              {info.learnings.map((item) => (
                                <p key={item}>{cleanUserText(item)}</p>
                              ))}
                            </div>
                          )}
                          {info?.nextSteps && (
                            <div className="project-info-block">
                              <h4>Next steps</h4>
                              {info.nextSteps.map((item) => (
                                <p key={item}>{item}</p>
                              ))}
                            </div>
                          )}
                          {caseStudy && (
                            <div className="project-info-block">
                              <h4>Approach & outcome</h4>
                              <p>{cleanUserText(caseStudy.problem)}</p>
                              {caseStudy.approach.map((item) => (
                                <p key={item}>{item}</p>
                              ))}
                              <p>{cleanUserText(caseStudy.result)}</p>
                              {caseStudy.learnings && (
                                <p>{cleanUserText(caseStudy.learnings)}</p>
                              )}
                            </div>
                          )}
                        </>
                      )}
                      <div className="project-links">
                        {project.links.github && (
                          <a
                            href={project.links.github}
                            target="_blank"
                            rel="noreferrer noopener"
                          >
                            <Github size={15} aria-hidden="true" /> Source
                          </a>
                        )}
                        {project.links.live && (
                          <a
                            href={project.links.live}
                            target="_blank"
                            rel="noreferrer noopener"
                          >
                            Live project{" "}
                            <ArrowUpRight size={15} aria-hidden="true" />
                          </a>
                        )}
                        <a href={`/projects/${project.slug}`}>
                          Case study{" "}
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <section
          id="experience"
          className="portfolio-section experience-section"
          data-portfolio-section
          aria-labelledby="experience-title"
        >
          <RobotDock className="dock-experience" />
          <div className="experience-content reveal">
            <p className="portfolio-eyebrow">03 / In the field</p>
            <h2 id="experience-title" className="portfolio-heading">
              Work that <em>taught me.</em>
            </h2>
            <div className="experience-list">
              {EXPERIENCES.map((item, index) => {
                const expanded =
                  includeProjectDetails || activeExperience === index;
                return (
                  <article
                    className={`experience-card${expanded ? " is-active" : ""}`}
                    data-tilt
                    key={item.company}
                  >
                    <button
                      type="button"
                      className="experience-trigger"
                      aria-expanded={expanded}
                      onClick={() => activateExperience(index, true)}
                      onMouseEnter={() => activateExperience(index)}
                    >
                      <span className="experience-date">
                        <CalendarDays size={15} aria-hidden="true" />
                        {item.period}
                      </span>
                      <span className="experience-title">
                        <span className="experience-index">
                          0{index + 1} / {item.location}
                        </span>
                        <strong>{item.role}</strong>
                        <span className="experience-company">
                          {item.company}
                        </span>
                      </span>
                      <span className="experience-toggle" aria-hidden="true">
                        {expanded ? "−" : "+"}
                      </span>
                    </button>
                    {expanded && (
                      <div className="experience-details">
                        <p className="experience-summary">{item.summary}</p>
                        <ul>
                          {item.bullets.map((bullet) => (
                            <li key={bullet}>{cleanUserText(bullet)}</li>
                          ))}
                        </ul>
                        <div className="project-tags">
                          {item.tech.map((tech) => (
                            <span key={tech}>{tech}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="skills"
          className="portfolio-section skills-section"
          data-portfolio-section
          aria-labelledby="skills-title"
        >
          <div className="section-heading reveal">
            <div>
              <p className="portfolio-eyebrow">04 / Toolkit</p>
              <h2 id="skills-title" className="portfolio-heading">
                A growing <em>toolbox.</em>
              </h2>
            </div>
            <p className="section-aside">
              Tools I use to move from questions and experiments to useful
              products.
            </p>
          </div>
          <div className="skills-layout">
            <div className="skills-orbit-wrap reveal">
              <RobotDock className="dock-skills" />
              <SkillsOrbit />
            </div>
            <div className="skills-groups reveal">
              {SKILL_GROUPS.map((group, index) => (
                <article className="skill-group" key={group.title}>
                  <span className="skill-index">0{index + 1}</span>
                  <h3>{group.title}</h3>
                  <div className="skill-list">
                    {group.items.map((item) => (
                      <p key={item.name}>
                        {includeProjectDetails && item.usedIn ? (
                          <a href={`/projects/${item.usedIn.slug}`}>
                            {item.name} — {item.usedIn.label}
                          </a>
                        ) : (
                          item.name
                        )}
                      </p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="education"
          className="portfolio-section education-section"
          data-portfolio-section
          aria-labelledby="education-title"
        >
          <div className="education-content reveal">
            <p className="portfolio-eyebrow">05 / Foundation</p>
            <h2 id="education-title" className="portfolio-heading">
              Learning by <em>design.</em>
            </h2>
            <div className="education-grid">
              {EDUCATION.map((item, index) => (
                <article className="education-card" key={item.degree}>
                  <span className="education-index">0{index + 1}</span>
                  <p className="portfolio-eyebrow">
                    {item.period} · {item.status}
                  </p>
                  <h3>{item.degree}</h3>
                  <p>{item.institution}</p>
                  <span>{item.focus}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="hackathons"
          className="portfolio-section hackathons-section"
          data-portfolio-section
          aria-labelledby="hackathons-title"
        >
          <div className="section-heading reveal">
            <div>
              <p className="portfolio-eyebrow">06 / Under pressure</p>
              <h2 id="hackathons-title" className="portfolio-heading">
                Big ideas, <em>short clocks.</em>
              </h2>
            </div>
          </div>
          <div className="hackathon-grid">
            {HACKATHONS.map((item, index) => (
              <article
                className="hackathon-card reveal"
                key={item.projectTitle}
              >
                <span className="hackathon-index">0{index + 1}</span>
                <p className="portfolio-eyebrow">
                  {item.result}
                  {item.year ? ` · ${item.year}` : ""}
                </p>
                <h3>{item.projectTitle}</h3>
                <p className="hackathon-event">
                  {item.name} · {item.organizer}
                </p>
                <p>{item.summary}</p>
                <div className="project-tags">
                  {item.highlights.map((highlight) => (
                    <span key={highlight}>{highlight}</span>
                  ))}
                </div>
                {item.link && (
                  <a
                    className="text-link"
                    href={item.link}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    View project <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section
          id="certificates"
          className="portfolio-section certificates-section"
          data-portfolio-section
          aria-labelledby="certificates-title"
        >
          <div className="section-heading reveal">
            <div>
              <p className="portfolio-eyebrow">07 / Receipts</p>
              <h2 id="certificates-title" className="portfolio-heading">
                Curiosity, <em>certified.</em>
              </h2>
            </div>
          </div>
          <div className="certificate-grid">
            {CERTIFICATES.map((item, index) => (
              <article className="certificate-card reveal" key={item.title}>
                <span className="certificate-index">0{index + 1}</span>
                <p className="portfolio-eyebrow">
                  {item.issuer} · {item.date}
                </p>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                {item.verifyUrl && !item.verifyUrl.endsWith("-") && (
                  <a
                    className="text-link"
                    href={item.verifyUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    Verify credential{" "}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </article>
            ))}
          </div>
          <div className="awards-row">
            {AWARDS.map((item) => (
              <article className="award-item" key={item.title}>
                <Sparkles size={16} aria-hidden="true" />
                <div>
                  <h3>{item.title}</h3>
                  <p>
                    {item.issuer} · {item.year}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="portfolio-section contact-section"
          data-portfolio-section
          aria-labelledby="contact-title"
        >
          <div className="contact-copy reveal">
            <p className="portfolio-eyebrow">08 / Your move</p>
            <h2 id="contact-title" className="portfolio-heading">
              Let&apos;s make <em>something matter.</em>
            </h2>
            <p>
              Open to internships and full-time roles. The fastest way to reach
              me is email.
            </p>
            <a
              className="contact-email"
              href="mailto:pratheeksha2606@gmail.com"
            >
              pratheeksha2606@gmail.com
              <ArrowUpRight size={19} aria-hidden="true" />
            </a>
            <div className="portfolio-actions">
              <a
                className="portfolio-button is-primary"
                href="mailto:pratheeksha2606@gmail.com"
              >
                Email me <Mail size={16} aria-hidden="true" />
              </a>
              <a
                className="portfolio-button"
                href="https://github.com/Pratheeksha26"
                target="_blank"
                rel="noreferrer noopener"
              >
                GitHub <Github size={16} aria-hidden="true" />
              </a>
              <a
                className="portfolio-button"
                href="https://www.linkedin.com/in/pratheeksha-89b02b259"
                target="_blank"
                rel="noreferrer noopener"
              >
                LinkedIn <Linkedin size={16} aria-hidden="true" />
              </a>
            </div>
            {formEndpoint && (
              <form className="contact-form" onSubmit={submitContact}>
                <label>
                  Name
                  <input name="name" autoComplete="name" required />
                </label>
                <label>
                  Email
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                  />
                </label>
                <label>
                  Message
                  <textarea name="message" minLength={10} required />
                </label>
                <button
                  className="portfolio-button is-primary"
                  type="submit"
                  disabled={submitting}
                >
                  {submitting ? "Sending..." : "Send message"}
                </button>
              </form>
            )}
          </div>
          <RobotDock className="dock-contact" />
        </section>
      </main>
      <Footer />
    </div>
  );
}
