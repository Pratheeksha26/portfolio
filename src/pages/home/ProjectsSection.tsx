import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useLocation } from "wouter";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { PROJECT_INFO } from "@/data/projectinfo";
import { PROJECTS } from "@/data/projects";
import { setCaseStudyOrigin } from "@/lib/caseStudyTransition";
import { cleanUserText } from "@/lib/text";

const preloadCaseStudy = () => {
  void import("@/pages/ProjectCaseStudy");
};

export function ProjectsSection({
  includeProjectDetails,
}: {
  includeProjectDetails: boolean;
}) {
  const [, setLocation] = useLocation();
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const reelRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollDistance, setScrollDistance] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const reducedMotion = prefersReducedMotion === true;

  const handleCaseStudyClick = (
    event: MouseEvent<HTMLAnchorElement>,
    slug: string,
  ) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    setCaseStudyOrigin(event.currentTarget);
    setLocation(`/projects/${slug}`);
  };
  const { scrollYProgress } = useScroll({
    target: scrollAreaRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -scrollDistance]);

  useEffect(() => {
    const reel = reelRef.current;
    const track = trackRef.current;
    if (!reel || !track) return;

    const measure = () => {
      const distance = Math.max(0, track.scrollWidth - reel.clientWidth);
      setScrollDistance((current) =>
        current === distance ? current : distance,
      );
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(reel);
    observer.observe(track);
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <section
      id="projects"
      className={`portfolio-section projects-section${
        reducedMotion ? " projects-section--reduced-motion" : ""
      }`}
      data-portfolio-section
      aria-labelledby="projects-title"
    >
      <div
        ref={scrollAreaRef}
        className="projects-scroll-area"
        style={
          reducedMotion
            ? undefined
            : { height: `calc(100svh + ${scrollDistance}px)` }
        }
      >
        <div className="projects-sticky">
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
          <div
            ref={reelRef}
            className="project-reel"
            role="region"
            aria-label="Project highlights"
          >
            <motion.div
              ref={trackRef}
              className="project-reel-track"
              style={{ x: reducedMotion ? 0 : x }}
            >
              {PROJECTS.map((project) => {
                const info = PROJECT_INFO[project.slug];
                const cover = info?.media?.cover ?? project.media?.cover;
                const githubUrl = info?.links?.github ?? project.links.github;
                const liveUrl = info?.links?.live ?? project.links.live;
                return (
                  <article
                    className="project-reel-card"
                    data-tilt
                    key={project.slug}
                  >
                    <img
                      src={cover}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      width={720}
                      height={400}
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
                      {githubUrl && (
                        <a
                          href={githubUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                        >
                          <Github size={14} aria-hidden="true" /> Source
                        </a>
                      )}
                      {liveUrl && (
                        <a
                          href={liveUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                        >
                          Live <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      )}
                      <a
                        href={`/projects/${project.slug}`}
                        onMouseEnter={preloadCaseStudy}
                        onFocus={preloadCaseStudy}
                        onClick={(event) =>
                          handleCaseStudyClick(event, project.slug)
                        }
                      >
                        Case study <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
      {includeProjectDetails && (
        <div className="project-library">
          {PROJECTS.map((project, index) => {
            const info = PROJECT_INFO[project.slug];
            const cover = info?.media?.cover ?? project.media?.cover;
            const githubUrl = info?.links?.github ?? project.links.github;
            const liveUrl = info?.links?.live ?? project.links.live;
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
                  onMouseEnter={preloadCaseStudy}
                  onFocus={preloadCaseStudy}
                  onClick={(event) =>
                    handleCaseStudyClick(event, project.slug)
                  }
                >
                  {cover && (
                    <img
                      src={cover}
                      alt=""
                      className="project-cover"
                      loading="lazy"
                      decoding="async"
                      width={720}
                      height={400}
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
                              <strong>{item.problem}</strong> — {item.solution}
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
                    </>
                  )}
                  <div className="project-links">
                    {githubUrl && (
                      <a
                        href={githubUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        <Github size={15} aria-hidden="true" /> Source
                      </a>
                    )}
                    {liveUrl && (
                      <a
                        href={liveUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        Live project{" "}
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    )}
                    <a
                      href={`/projects/${project.slug}`}
                      onMouseEnter={preloadCaseStudy}
                      onFocus={preloadCaseStudy}
                      onClick={(event) =>
                        handleCaseStudyClick(event, project.slug)
                      }
                    >
                      Case study <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
