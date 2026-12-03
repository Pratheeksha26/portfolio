import { useRef, useState, type ReactNode } from "react";
import { Link } from "wouter";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, Image as ImageIcon } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { PROJECTS, type Project, type ProjectCategory } from "@/data/projects";
import { cn } from "@/lib/utils";
import { setHoveredProject } from "@/lib/stageState";
import { useGraphicsTier } from "@/lib/3d";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "AI/ML",
  "Full-Stack",
  "Mobile",
];

function ProjectMedia({ project }: { project: Project }) {
  if (project.links.demoVideo) {
    return (
      <video
        src={project.links.demoVideo}
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover rounded-lg border border-border"
      />
    );
  }

  if (project.media?.cover) {
    return (
      <img
        src={project.media.cover}
        alt={`${project.title} preview`}
        loading="lazy"
        decoding="async"
        width={1200}
        height={675}
        className="w-full h-full object-cover rounded-lg border border-border"
      />
    );
  }

  return (
    <div
      className="w-full h-full min-h-[200px] rounded-lg border border-dashed border-border bg-secondary/40 flex flex-col items-center justify-center p-6 text-center"
      aria-label={`Media placeholder for ${project.title}`}
    >
      <ImageIcon size={24} className="text-muted-foreground mb-2" aria-hidden="true" />
      <p className="text-xs font-mono text-muted-foreground">
        TODO(pratheeksha): Add screenshot or demo video
      </p>
      <p className="text-xs text-muted-foreground/80 mt-1">
        {project.title}
      </p>
    </div>
  );
}

function TiltProjectCard({
  slug,
  children,
}: {
  slug: string;
  children: ReactNode;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const tier = useGraphicsTier();
  const isInteractive =
    !prefersReducedMotion &&
    tier !== "off" &&
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: fine)").matches;

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);
  const [hovered, setHovered] = useState(false);

  const rotateX = useSpring(rotateXRaw, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 260, damping: 24 });
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${spotX}% ${spotY}%, hsl(188 86% 53% / 0.12), transparent 65%)`;

  const publishRobotRow = () => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const normY = (rect.top + rect.height * 0.5) / Math.max(window.innerHeight, 1);
    setHoveredProject(slug, normY);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!isInteractive || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(rect.width, 1);
    const py = (e.clientY - rect.top) / Math.max(rect.height, 1);
    spotX.set(px * 100);
    spotY.set(py * 100);
    rotateYRaw.set((px - 0.5) * 10); // max ±5deg
    rotateXRaw.set((0.5 - py) * 8); // max ±4deg
  };

  const handleLeave = () => {
    setHovered(false);
    rotateXRaw.set(0);
    rotateYRaw.set(0);
    setHoveredProject(null, null);
  };

  return (
    <motion.article
      ref={cardRef}
      style={
        isInteractive
          ? {
              transformPerspective: 1000,
              rotateX,
              rotateY,
            }
          : undefined
      }
      onMouseEnter={() => {
        setHovered(true);
        publishRobotRow();
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleLeave}
      onFocus={publishRobotRow}
      onBlur={() => setHoveredProject(null, null)}
      className="surface relative overflow-hidden p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center will-change-transform"
    >
      {isInteractive && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className={cn(
            "pointer-events-none absolute inset-0 transition-opacity duration-300",
            hovered ? "opacity-100" : "opacity-0"
          )}
        />
      )}
      {children}
    </motion.article>
  );
}

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");

  const filtered =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  const featured = filtered.filter((p) => p.featured);
  const others = filtered.filter((p) => !p.featured);

  return (
    <Section
      id="projects"
      eyebrow="02 — Projects"
      title="Selected work"
      subtitle="End-to-end AI/ML systems, retrieval pipelines, and full-stack applications."
      data-robot-anchor="projects"
      data-robot-side="right"
    >
      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-2 mb-10" role="group" aria-label="Filter projects by category">
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={active}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-colors border",
                active
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card/60 text-muted-foreground border-border hover:text-foreground hover:border-primary/40"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Featured Projects */}
      {featured.length > 0 && (
        <div className="space-y-6 mb-14">
          {featured.map((project, idx) => (
            <Reveal key={project.slug} delay={Math.min(idx * 0.08, 0.2)}>
              <TiltProjectCard slug={project.slug}>
              <div className="lg:col-span-5 aspect-video w-full relative z-10">
                <ProjectMedia project={project} />
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between space-y-4 relative z-10">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-muted-foreground mb-2">
                    <span className="text-primary">{project.year}</span>
                    {project.role && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{project.role}</span>
                      </>
                    )}
                    {project.status === "live" && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Live
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-bold text-foreground tracking-tight mb-3">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="hover:text-primary transition-colors"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full text-xs font-mono bg-secondary text-foreground/85 border border-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                  >
                    View case study
                    <ArrowUpRight size={15} />
                  </Link>

                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary transition-colors"
                    >
                      <ExternalLink size={14} />
                      Live
                    </a>
                  )}

                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Github size={14} />
                      Code
                    </a>
                  )}
                </div>
              </div>
              </TiltProjectCard>
            </Reveal>
          ))}
        </div>
      )}

      {/* Other Projects Compact List */}
      {others.length > 0 && (
        <div>
          <h3 className="type-eyebrow mb-4">More projects</h3>
          <div className="divide-y divide-border surface overflow-hidden">
            {others.map((project) => (
              <div
                key={project.slug}
                onMouseEnter={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  setHoveredProject(
                    project.slug,
                    (rect.top + rect.height * 0.5) / Math.max(window.innerHeight, 1)
                  );
                }}
                onMouseLeave={() => setHoveredProject(null, null)}
                onFocus={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  setHoveredProject(
                    project.slug,
                    (rect.top + rect.height * 0.5) / Math.max(window.innerHeight, 1)
                  );
                }}
                onBlur={() => setHoveredProject(null, null)}
                className="p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-secondary/35 transition-colors"
              >
                <div className="space-y-1.5 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-base md:text-lg font-semibold text-foreground hover:text-primary transition-colors"
                    >
                      {project.title}
                    </Link>
                    <span className="text-xs font-mono text-muted-foreground">
                      {project.year}
                    </span>
                  </div>
                  <p className="type-small">{project.summary}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-full text-xs font-mono bg-secondary/80 text-muted-foreground border border-border"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline py-2"
                  >
                    Case study
                    <ArrowUpRight size={14} />
                  </Link>
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${project.title} source code on GitHub`}
                      className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
                    >
                      <Github size={15} />
                      <span>Code</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </Section>
  );
}
