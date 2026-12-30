import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useLenis } from "lenis/react";
import { Link, useRoute } from "wouter";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  FileText,
  Github,
  Play,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { PROJECTS, getProjectDetails } from "@/data/projects";
import { consumeCaseStudyOrigin } from "@/lib/caseStudyTransition";
import { cn } from "@/lib/utils";
import NotFound from "@/pages/not-found";
import {
  getMetaDescription,
  getSocialImageUrl,
  SITE_DESCRIPTION,
  SITE_TITLE,
  SITE_URL,
} from "@/data/site";

interface OutlineItem {
  id: string;
  label: string;
}

export default function ProjectCaseStudy() {
  const [, params] = useRoute("/projects/:slug");
  const slug = params?.slug ?? "";
  const project = slug ? getProjectDetails(slug) : undefined;

  const [activeSection, setActiveSection] = useState<string>("");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const lenis = useLenis();
  const [entryOrigin] = useState(() => consumeCaseStudyOrigin());

  const info = project?.info;

  // Determine prev / next projects
  const { prevProject, nextProject } = useMemo(() => {
    const idx = PROJECTS.findIndex((p) => p.slug === slug);
    if (idx === -1) return { prevProject: undefined, nextProject: undefined };
    return {
      prevProject: idx > 0 ? PROJECTS[idx - 1] : undefined,
      nextProject: idx < PROJECTS.length - 1 ? PROJECTS[idx + 1] : undefined,
    };
  }, [slug]);

  const overviewText = info?.overview;
  const featuresList = info?.features;
  const stackList = info?.stack;
  const learnings = info?.learnings;
  const hasArchitecture = Boolean(
    info?.architecture?.description || info?.architecture?.diagram,
  );
  const architectureDiagram = info?.architecture?.diagram;

  // Build dynamic "On this page" outline from rendered sections
  const outline = useMemo<OutlineItem[]>(() => {
    const items: OutlineItem[] = [];
    if (overviewText) items.push({ id: "overview", label: "Overview" });
    if (featuresList?.length)
      items.push({ id: "features", label: "Key features" });
    if (hasArchitecture)
      items.push({ id: "architecture", label: "Architecture" });
    if (info?.challenges?.length)
      items.push({ id: "challenges", label: "Challenges & solutions" });
    if (info?.decisions?.length)
      items.push({ id: "decisions", label: "Decisions" });
    if (stackList?.length) items.push({ id: "stack", label: "Stack" });
    if (info?.metrics?.length) items.push({ id: "results", label: "Results" });
    if (info?.gallery?.length) items.push({ id: "gallery", label: "Gallery" });
    if (info?.timeline?.length)
      items.push({ id: "timeline", label: "Timeline" });
    if (learnings?.length)
      items.push({ id: "learnings", label: "What I learned" });
    if (info?.nextSteps?.length)
      items.push({ id: "next-steps", label: "What's next" });
    return items;
  }, [
    overviewText,
    featuresList,
    hasArchitecture,
    info?.challenges,
    info?.decisions,
    stackList,
    info?.metrics,
    info?.gallery,
    info?.timeline,
    learnings,
    info?.nextSteps,
  ]);

  // Reset scroll immediately on route change (synced with Lenis to avoid momentum fight).
  useEffect(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [slug, lenis]);

  // Keep the document metadata aligned with the active client-side route.
  useEffect(() => {
    const descriptionMeta = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );
    const canonicalLink = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    const ogTitle = document.querySelector<HTMLMetaElement>(
      'meta[property="og:title"]',
    );
    const ogDescription = document.querySelector<HTMLMetaElement>(
      'meta[property="og:description"]',
    );
    const ogImage = document.querySelector<HTMLMetaElement>(
      'meta[property="og:image"]',
    );
    const twitterTitle = document.querySelector<HTMLMetaElement>(
      'meta[name="twitter:title"]',
    );
    const twitterDescription = document.querySelector<HTMLMetaElement>(
      'meta[name="twitter:description"]',
    );
    const twitterImage = document.querySelector<HTMLMetaElement>(
      'meta[name="twitter:image"]',
    );
    if (project) {
      const title = `${project.title} — Pratheeksha`;
      const description = getMetaDescription(
        info?.tagline ?? info?.overview ?? project.summary,
      );
      const canonical = `${SITE_URL}/projects/${project.slug}`;
      const image = getSocialImageUrl(project.media?.cover);

      document.title = title;
      descriptionMeta?.setAttribute("content", description);
      canonicalLink?.setAttribute("href", canonical);
      ogTitle?.setAttribute("content", title);
      ogDescription?.setAttribute("content", description);
      ogImage?.setAttribute("content", image);
      twitterTitle?.setAttribute("content", title);
      twitterDescription?.setAttribute("content", description);
      twitterImage?.setAttribute("content", image);
    }

    return () => {
      const defaultImage = getSocialImageUrl();
      document.title = SITE_TITLE;
      descriptionMeta?.setAttribute("content", SITE_DESCRIPTION);
      canonicalLink?.setAttribute("href", `${SITE_URL}/`);
      ogTitle?.setAttribute("content", SITE_TITLE);
      ogDescription?.setAttribute("content", SITE_DESCRIPTION);
      ogImage?.setAttribute("content", defaultImage);
      twitterTitle?.setAttribute("content", SITE_TITLE);
      twitterDescription?.setAttribute("content", SITE_DESCRIPTION);
      twitterImage?.setAttribute("content", defaultImage);
    };
  }, [slug, project, info?.tagline, info?.overview]);

  // Scroll-spy via IntersectionObserver
  useEffect(() => {
    if (outline.length === 0) return;
    setActiveSection(outline[0].id);

    const els = outline
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0.1, 0.35] },
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [outline]);

  if (!project) {
    return <NotFound />;
  }

  const gallery = info?.gallery ?? [];
  const activeLightbox =
    lightboxIndex !== null ? gallery[lightboxIndex] : undefined;

  const clampedOrigin = useMemo(() => {
    if (!entryOrigin || typeof window === "undefined") return "50% 32%";
    const x = Math.min(Math.max(entryOrigin.x, 0), window.innerWidth);
    const y = Math.min(Math.max(entryOrigin.y, 0), window.innerHeight);
    return `${Math.round(x)}px ${Math.round(y)}px`;
  }, [entryOrigin]);
  const animateEntry = !prefersReducedMotion;

  return (
    <div className="min-h-screen font-sans selection:bg-primary/30 selection:text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-full focus:bg-primary focus:text-primary-foreground focus:text-sm focus:font-medium"
      >
        Skip to content
      </a>
      <Navbar />

      <motion.div
        key={slug}
        style={{
          transformOrigin: clampedOrigin,
          willChange: animateEntry ? "transform, opacity" : "auto",
        }}
        initial={
          animateEntry
            ? entryOrigin
              ? { opacity: 0, scale: 0.86 }
              : { opacity: 0, scale: 0.96 }
            : false
        }
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: entryOrigin ? 0.34 : 0.24,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="bg-background"
      >
        <main
          id="main-content"
          className="mx-auto max-w-6xl px-4 sm:px-6 pt-32 pb-24"
        >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Content */}
          <div className="lg:col-span-9 max-w-4xl">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
            >
              <ArrowLeft size={15} />
              Back to projects
            </Link>

            <header className="mb-10">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-muted-foreground mb-3">
                <span className="text-primary">{project.year}</span>
                {project.role && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{project.role}</span>
                  </>
                )}
                {info?.duration && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{info.duration}</span>
                  </>
                )}
                {info?.team && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Team: {info.team}</span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
              </div>

              <h1 className="type-h2 text-foreground mb-3">{project.title}</h1>
              <p className="type-body text-muted-foreground mb-6">
                {info?.tagline ?? project.summary}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-mono bg-secondary text-foreground/90 border border-border"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
                  >
                    <ExternalLink size={15} />
                    Live demo
                  </a>
                )}
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-border bg-card/60 text-foreground text-sm font-medium hover:border-primary/50 hover:text-primary transition-colors"
                  >
                    <Github size={15} />
                    View source
                  </a>
                )}
                {info?.links?.demoVideo && (
                  <a
                    href={info.links.demoVideo}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-border bg-card/60 text-foreground text-sm font-medium hover:border-primary/50 hover:text-primary transition-colors"
                  >
                    <Play size={15} />
                    Demo video
                  </a>
                )}
                {info?.links?.paper && (
                  <a
                    href={info.links.paper}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-border bg-card/60 text-foreground text-sm font-medium hover:border-primary/50 hover:text-primary transition-colors"
                  >
                    <FileText size={15} />
                    Paper
                  </a>
                )}
                {info?.links?.other?.map((item) => (
                  <a
                    key={item.url}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-border bg-card/60 text-foreground text-sm font-medium hover:border-primary/50 hover:text-primary transition-colors"
                  >
                    <ExternalLink size={15} />
                    {item.label}
                  </a>
                ))}
              </div>
            </header>

            {/* Cover Media */}
            {project.links.demoVideo ? (
              <div className="mb-10 aspect-video w-full">
                <video
                  src={project.links.demoVideo}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover rounded-xl border border-border"
                />
              </div>
            ) : project.media?.cover ? (
              <div className="mb-10 w-full">
                <img
                  src={project.media.cover}
                  alt={`${project.title} cover`}
                  decoding="async"
                  width={1200}
                  height={675}
                  className="w-full h-auto object-contain rounded-xl border border-border bg-card/40"
                />
              </div>
            ) : null}

            <div className="space-y-8">
              {/* Overview */}
              {overviewText && (
                <section
                  id="overview"
                  className="surface p-6 md:p-8 scroll-mt-24"
                >
                  <h2 className="type-eyebrow mb-3">Overview</h2>
                  <p className="type-body text-foreground/85">{overviewText}</p>
                </section>
              )}

              {/* Key Features */}
              {featuresList && featuresList.length > 0 && (
                <section
                  id="features"
                  className="surface p-6 md:p-8 scroll-mt-24"
                >
                  <h2 className="type-eyebrow mb-4">Key features</h2>
                  <ul className="space-y-4">
                    {featuresList.map((feat) => (
                      <li key={feat.title} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0"
                        />
                        <div>
                          <p className="text-base font-medium text-foreground">
                            {feat.title}
                          </p>
                          {feat.detail && (
                            <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                              {feat.detail}
                            </p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Architecture */}
              {hasArchitecture && (
                <section
                  id="architecture"
                  className="surface p-6 md:p-8 scroll-mt-24"
                >
                  <h2 className="type-eyebrow mb-4">Architecture</h2>
                  {info?.architecture?.description && (
                    <p className="type-body text-foreground/85 mb-4">
                      {info.architecture.description}
                    </p>
                  )}
                  {architectureDiagram && (
                    <img
                      src={architectureDiagram}
                      alt={`${project.title} system architecture diagram`}
                      loading="lazy"
                      decoding="async"
                      width={1200}
                      height={675}
                      className="w-full rounded-xl border border-border bg-card"
                    />
                  )}
                </section>
              )}

              {/* Challenges & Solutions */}
              {info?.challenges && info.challenges.length > 0 && (
                <section
                  id="challenges"
                  className="surface p-6 md:p-8 scroll-mt-24"
                >
                  <h2 className="type-eyebrow mb-4">
                    Challenges &amp; solutions
                  </h2>
                  <div className="space-y-5">
                    {info.challenges.map((item) => (
                      <div
                        key={item.problem}
                        className="rounded-lg border border-border bg-secondary/35 p-4 space-y-2"
                      >
                        <p className="text-sm font-medium text-foreground">
                          <span className="font-mono text-xs text-primary mr-2">
                            Challenge:
                          </span>
                          {item.problem}
                        </p>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          <span className="font-mono text-xs text-foreground/80 mr-2">
                            Solution:
                          </span>
                          {item.solution}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Decisions */}
              {info?.decisions && info.decisions.length > 0 && (
                <section
                  id="decisions"
                  className="surface p-6 md:p-8 scroll-mt-24"
                >
                  <h2 className="type-eyebrow mb-4">Engineering decisions</h2>
                  <div className="space-y-4">
                    {info.decisions.map((item) => (
                      <div key={item.decision} className="space-y-1">
                        <p className="text-base font-medium text-foreground">
                          {item.decision}
                        </p>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {item.why}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Stack */}
              {stackList && stackList.length > 0 && (
                <section id="stack" className="surface p-6 md:p-8 scroll-mt-24">
                  <h2 className="type-eyebrow mb-4">Stack</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {stackList.map((tech) => (
                      <div
                        key={tech.name}
                        className="rounded-lg border border-border bg-secondary/40 px-4 py-3"
                      >
                        <p className="text-sm font-mono font-medium text-foreground">
                          {tech.name}
                        </p>
                        {tech.why && (
                          <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                            {tech.why}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Results & Metrics */}
              {info?.metrics && info.metrics.length > 0 && (
                <section
                  id="results"
                  className="surface p-6 md:p-8 scroll-mt-24"
                >
                  <h2 className="type-eyebrow mb-4">Results</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
                    {info.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-lg border border-border bg-secondary/40 p-4"
                      >
                        <div className="text-2xl font-bold text-primary font-mono">
                          {m.value}
                        </div>
                        <div className="text-xs font-medium text-foreground mt-1">
                          {m.label}
                        </div>
                        {m.note && (
                          <div className="text-[11px] text-muted-foreground mt-0.5">
                            {m.note}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Gallery */}
              {gallery.length > 0 && (
                <section
                  id="gallery"
                  className="surface p-6 md:p-8 scroll-mt-24"
                >
                  <h2 className="type-eyebrow mb-4">Gallery</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {gallery.map((img, idx) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        className="group text-left rounded-xl overflow-hidden border border-border bg-secondary/30 hover:border-primary/50 transition-colors focus-visible:outline-none"
                      >
                        <img
                          src={img.src}
                          alt={img.alt}
                          loading="lazy"
                          decoding="async"
                          width={800}
                          height={450}
                          className="w-full h-auto object-contain bg-card/40"
                        />
                        {img.caption && (
                          <p className="px-3 py-2 text-xs text-muted-foreground">
                            {img.caption}
                          </p>
                        )}
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {/* Timeline */}
              {info?.timeline && info.timeline.length > 0 && (
                <section
                  id="timeline"
                  className="surface p-6 md:p-8 scroll-mt-24"
                >
                  <h2 className="type-eyebrow mb-4">Timeline</h2>
                  <ol className="space-y-3 border-l border-border ml-2 pl-5">
                    {info.timeline.map((item) => (
                      <li key={`${item.date}-${item.milestone}`}>
                        <span className="text-xs font-mono text-primary block">
                          {item.date}
                        </span>
                        <span className="text-sm text-foreground/90">
                          {item.milestone}
                        </span>
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              {/* What I Learned */}
              {learnings && learnings.length > 0 && (
                <section
                  id="learnings"
                  className="surface p-6 md:p-8 scroll-mt-24"
                >
                  <h2 className="type-eyebrow mb-3">What I learned</h2>
                  <ul className="space-y-2">
                    {learnings.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm md:text-base text-muted-foreground leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* What's Next */}
              {info?.nextSteps && info.nextSteps.length > 0 && (
                <section
                  id="next-steps"
                  className="surface p-6 md:p-8 scroll-mt-24"
                >
                  <h2 className="type-eyebrow mb-3">What&apos;s next</h2>
                  <ul className="space-y-2">
                    {info.nextSteps.map((step) => (
                      <li
                        key={step}
                        className="flex items-start gap-3 text-sm md:text-base text-muted-foreground leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-primary/70 shrink-0"
                        />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            {/* Next / Previous Project */}
            {(prevProject || nextProject) && (
              <nav
                aria-label="Adjacent projects"
                className="mt-12 pt-8 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {prevProject ? (
                  <Link
                    href={`/projects/${prevProject.slug}`}
                    className="surface p-5 flex items-center gap-3 hover:border-primary/50 transition-colors"
                  >
                    <ArrowLeft
                      size={16}
                      className="text-muted-foreground shrink-0"
                    />
                    <div>
                      <div className="text-xs font-mono text-muted-foreground">
                        Previous project
                      </div>
                      <div className="text-sm font-semibold text-foreground mt-0.5">
                        {prevProject.title}
                      </div>
                    </div>
                  </Link>
                ) : (
                  <div />
                )}

                {nextProject && (
                  <Link
                    href={`/projects/${nextProject.slug}`}
                    className="surface p-5 flex items-center justify-end gap-3 text-right hover:border-primary/50 transition-colors"
                  >
                    <div>
                      <div className="text-xs font-mono text-muted-foreground">
                        Next project
                      </div>
                      <div className="text-sm font-semibold text-foreground mt-0.5">
                        {nextProject.title}
                      </div>
                    </div>
                    <ArrowRight
                      size={16}
                      className="text-muted-foreground shrink-0"
                    />
                  </Link>
                )}
              </nav>
            )}
          </div>

          {/* Sticky Desktop Scroll-Spy Outline */}
          {outline.length > 0 && (
            <aside
              aria-label="On this page"
              className="hidden lg:block lg:col-span-3 sticky top-28"
            >
              <p className="type-eyebrow mb-3">On this page</p>
              <nav>
                <ul className="space-y-1 border-l border-border">
                  {outline.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className={cn(
                            "block pl-3.5 py-1.5 text-sm transition-colors -ml-px border-l-2",
                            isActive
                              ? "border-primary text-primary font-medium"
                              : "border-transparent text-muted-foreground hover:text-foreground",
                          )}
                        >
                          {item.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </aside>
          )}
        </div>
      </main>

      {/* Gallery Lightbox */}
      <Dialog
        open={lightboxIndex !== null}
        onOpenChange={(open) => {
          if (!open) setLightboxIndex(null);
        }}
      >
        <DialogContent className="max-w-4xl bg-card border-border p-3 sm:p-4">
          <DialogTitle className="sr-only">
            {activeLightbox?.alt ?? "Project image"}
          </DialogTitle>
          <DialogDescription className="sr-only">
            {activeLightbox?.caption ?? "Enlarged project screenshot"}
          </DialogDescription>
          {activeLightbox && (
            <figure className="space-y-2">
              <img
                src={activeLightbox.src}
                alt={activeLightbox.alt}
                decoding="async"
                width={1200}
                height={675}
                className="w-full max-h-[75vh] object-contain rounded-lg"
              />
              {activeLightbox.caption && (
                <figcaption className="text-xs text-muted-foreground text-center">
                  {activeLightbox.caption}
                </figcaption>
              )}
            </figure>
          )}
        </DialogContent>
      </Dialog>

        <Footer />
      </motion.div>
    </div>
  );
}
