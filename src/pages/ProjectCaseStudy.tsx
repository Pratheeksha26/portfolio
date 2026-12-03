import { useEffect, useState } from "react";
import { Link, useRoute } from "wouter";
import { ArrowLeft, ExternalLink, Github, Image as ImageIcon } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getProjectBySlug } from "@/data/projects";
import NotFound from "@/pages/not-found";

function ArchitectureDiagram({ src, title }: { src?: string; title: string }) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-secondary/40 p-8 text-center">
        <ImageIcon size={24} className="text-muted-foreground mx-auto mb-2" aria-hidden="true" />
        <p className="text-xs font-mono text-muted-foreground">
          TODO(pratheeksha): Export Excalidraw architecture diagram to{" "}
          <code>{src ?? "/diagrams/<slug>.svg"}</code>
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={`${title} system architecture diagram`}
      loading="lazy"
      decoding="async"
      width={1200}
      height={675}
      onError={() => setHasError(true)}
      className="w-full rounded-xl border border-border bg-card"
    />
  );
}

export default function ProjectCaseStudy() {
  const [, params] = useRoute("/projects/:slug");
  const project = params?.slug ? getProjectBySlug(params.slug) : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0 });
    if (project) {
      document.title = `${project.title} — Pratheeksha`;
    }
    return () => {
      document.title = "Pratheeksha — AI/ML Engineer";
    };
  }, [params?.slug, project]);

  if (!project) {
    return <NotFound />;
  }

  const cs = project.caseStudy;

  return (
    <div className="min-h-screen font-sans selection:bg-primary/30 selection:text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-full focus:bg-primary focus:text-primary-foreground focus:text-sm focus:font-medium"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="mx-auto max-w-4xl px-4 sm:px-6 pt-32 pb-24">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft size={15} />
          Back to projects
        </Link>

        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-muted-foreground mb-3">
            <span className="text-primary">{project.year}</span>
            {project.role && (
              <>
                <span aria-hidden="true">·</span>
                <span>{project.role}</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
          </div>

          <h1 className="type-h2 text-foreground mb-4">{project.title}</h1>
          <p className="type-body text-muted-foreground mb-6">{project.summary}</p>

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
                className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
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
                className="inline-flex items-center gap-2 h-10 px-5 rounded-full border border-border bg-card/60 text-foreground text-sm font-medium hover:border-primary/50 hover:text-primary transition-colors"
              >
                <Github size={15} />
                View source
              </a>
            )}
          </div>
        </header>

        {/* Cover Media */}
        <div className="mb-12 aspect-video w-full">
          {project.links.demoVideo ? (
            <video
              src={project.links.demoVideo}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover rounded-xl border border-border"
            />
          ) : project.media?.cover ? (
            <img
              src={project.media.cover}
              alt={`${project.title} cover`}
              loading="lazy"
              decoding="async"
              width={1200}
              height={675}
              className="w-full h-full object-cover rounded-xl border border-border"
            />
          ) : (
            <div className="w-full h-full rounded-xl border border-dashed border-border bg-secondary/40 flex flex-col items-center justify-center p-8 text-center">
              <ImageIcon size={28} className="text-muted-foreground mb-2" aria-hidden="true" />
              <p className="text-xs font-mono text-muted-foreground">
                TODO(pratheeksha): Add cover screenshot or demo video for {project.title}
              </p>
            </div>
          )}
        </div>

        {/* Case Study Sections */}
        {cs && (
          <div className="space-y-10">
            <section className="surface p-6 md:p-8">
              <h2 className="type-eyebrow mb-3">Problem</h2>
              <p className="type-body text-foreground/85">{cs.problem}</p>
            </section>

            <section className="surface p-6 md:p-8">
              <h2 className="type-eyebrow mb-4">Approach</h2>
              <ul className="space-y-3">
                {cs.approach.map((step) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-base text-foreground/85 leading-relaxed"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="surface p-6 md:p-8">
              <h2 className="type-eyebrow mb-4">Architecture</h2>
              <ArchitectureDiagram
                src={project.media?.architecture}
                title={project.title}
              />
            </section>

            <section className="surface p-6 md:p-8">
              <h2 className="type-eyebrow mb-4">Stack</h2>
              <div className="flex flex-wrap gap-2">
                {cs.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-full text-xs font-mono bg-secondary text-foreground border border-border"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            <section className="surface p-6 md:p-8">
              <h2 className="type-eyebrow mb-3">Result</h2>
              <p className="type-body text-foreground/85">{cs.result}</p>
            </section>

            {cs.learnings && (
              <section className="surface p-6 md:p-8">
                <h2 className="type-eyebrow mb-3">What I learned</h2>
                <p className="type-body text-muted-foreground">{cs.learnings}</p>
              </section>
            )}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
