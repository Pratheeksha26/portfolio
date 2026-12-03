import { AWARDS, CERTIFICATES } from "@/data/certificates";
import { EDUCATION } from "@/data/education";
import { EXPERIENCES } from "@/data/experience";
import { HACKATHONS } from "@/data/hackathons";
import { PROJECT_INFO } from "@/data/projectinfo";
import { PROJECTS } from "@/data/projects";
import { SKILL_GROUPS } from "@/data/skills";
import { Footer } from "@/components/layout/Footer";
import { cleanUserText } from "@/lib/text";

export function PlainView() {
  return (
    <main className="relative z-10 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl space-y-24">
        <section id="home" aria-label="Hero">
          <p className="type-eyebrow">AI / ML engineer · Mangalore, India</p>
          <h1 className="type-display mt-5">Pratheeksha</h1>
          <p className="type-body mt-6">I build LLM apps, RAG pipelines, and ML models.</p>
          <p className="type-small mt-4">Open to internships and full-time roles</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="film-button film-button-primary" href="#projects">View projects</a>
            {__RESUME_AVAILABLE__ && <a className="film-button" href="/resume.pdf" target="_blank" rel="noreferrer">Resume</a>}
            <a className="film-button" href="https://github.com/Pratheeksha26" target="_blank" rel="noreferrer">GitHub</a>
            <a className="film-button" href="https://www.linkedin.com/in/pratheeksha-89b02b259" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="film-button" href="mailto:pratheeksha2606@gmail.com">Email</a>
          </div>
        </section>

        <section id="about" aria-label="About">
          <p className="type-eyebrow">01 — About</p>
          <h2 className="type-h2 mt-4">Engineering ML systems end to end</h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="space-y-5 type-body">
              <p>I&apos;m an AI/ML engineer and MCA student in Mangalore, focused on turning machine learning models into usable software.</p>
              <p>Across two data science internships and several independent builds, I&apos;ve shipped multi-modal RAG pipelines, NLP classification models, and full-stack web apps with Python, React, and modern LLM tooling.</p>
              <p>Right now I&apos;m exploring multi-agent LLM workflows and practical deployment pipelines—how to evaluate, serve, and monitor models cleanly in production. I&apos;m looking for internships and entry-level AI/ML engineering roles where I can contribute across both modeling and application code.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[["Current focus","Multi-agent LLM systems & MLOps","Collaborative retrieval agents, evaluation, and model serving."],["Location","Mangalore, India","Open to remote or on-site engineering teams."],["Experience","2 Internships","Sabudh Foundation & Zephyr Technologies (NLP & RAG)."],["Daily tools","Python · TypeScript · React · PyTorch · Pinecone · Ollama",""]].map(([label,value,note]) => (
                <article key={label} className="surface p-5"><p className="type-eyebrow">{label}</p><p className="mt-3 text-lg font-semibold">{value}</p>{note && <p className="type-small mt-2">{note}</p>}</article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" aria-label="Projects">
          <p className="type-eyebrow">02 — Projects</p>
          <h2 className="type-h2 mt-4">Selected projects</h2>
          <div className="mt-8 space-y-12">
            {PROJECTS.map((project) => {
              const info = PROJECT_INFO[project.slug];
              return (
                <article key={project.slug} className="surface p-6">
                  <p className="type-eyebrow">{project.year} · {project.category}</p>
                  <h3 className="type-h3 mt-3">{project.title}</h3>
                  {info?.tagline && <p className="mt-3 text-primary">{info.tagline}</p>}
                  <p className="type-body mt-4">{cleanUserText(info?.overview ?? project.summary)}</p>
                  <p className="type-small mt-3">{project.summary}</p>
                  {project.role && <p className="type-small mt-2">{project.role}</p>}
                  {info?.team && <p className="type-small mt-2">Team: {info.team}</p>}
                  {info?.duration && <p className="type-small mt-1">{info.duration}</p>}
                  <div className="mt-3 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="film-chip">{tag}</span>)}</div>
                  {info?.features && <ul className="mt-5 list-disc space-y-2 pl-5">{info.features.map((feature) => <li key={feature.title}><strong>{feature.title}</strong>{feature.detail ? ` — ${feature.detail}` : ""}</li>)}</ul>}
                  {info?.challenges && <div className="mt-5 space-y-2">{info.challenges.map((item) => <p key={item.problem}><strong>{item.problem}</strong> — {item.solution}</p>)}</div>}
                  {info?.decisions && <div className="mt-5 space-y-2">{info.decisions.map((item) => <p key={item.decision}><strong>{item.decision}</strong> — {item.why}</p>)}</div>}
                  {info?.architecture?.description && <p className="mt-5 type-small">{info.architecture.description}</p>}
                  {info?.stack && <p className="mt-5 type-small">{info.stack.map((item) => `${item.name}${item.why ? ` — ${item.why}` : ""}`).join(" · ")}</p>}
                  {info?.metrics && <p className="mt-5 type-small">{info.metrics.map((item) => `${item.label}: ${item.value}${item.note ? ` (${item.note})` : ""}`).join(" · ")}</p>}
                  {info?.timeline && <p className="mt-5 type-small">{info.timeline.map((item) => `${item.date}: ${item.milestone}`).join(" · ")}</p>}
                  {info?.gallery && <div className="mt-5 grid gap-3 sm:grid-cols-2">{info.gallery.map((item) => <figure key={item.src} className="rounded-xl border border-border p-3"><img src={item.src} alt={item.alt} className="w-full rounded-lg" />{item.caption && <figcaption className="mt-2 type-small">{item.caption}</figcaption>}</figure>)}</div>}
                  {info?.learnings && <p className="mt-5 type-small">{info.learnings.join(" ")}</p>}
                  {info?.nextSteps && <p className="mt-5 type-small">{info.nextSteps.join(" · ")}</p>}
                  {project.caseStudy && <p className="mt-5 type-small">{cleanUserText(project.caseStudy.problem)} {project.caseStudy.approach.join(" ")} {cleanUserText(project.caseStudy.result)} {cleanUserText(project.caseStudy.learnings)}</p>}
                  <div className="mt-5 flex flex-wrap gap-3"><a className="film-button" href={`/projects/${project.slug}`}>View case study</a>{project.links.github && <a className="film-button" href={project.links.github} target="_blank" rel="noreferrer">GitHub</a>} {project.links.live && <a className="film-button" href={project.links.live} target="_blank" rel="noreferrer">Live</a>}</div>
                </article>
              );
            })}
          </div>
        </section>

        <section id="experience" aria-label="Experience">
          <p className="type-eyebrow">03 — Experience</p><h2 className="type-h2 mt-4">Experience</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">{EXPERIENCES.map((item) => <article key={item.company} className="surface p-6"><p className="type-eyebrow">{item.period}</p><h3 className="type-h3 mt-3">{item.role}</h3><p className="type-small mt-2">{item.company} · {item.location}</p><p className="mt-4">{item.summary}</p><ul className="mt-4 list-disc space-y-2 pl-5">{item.bullets.map((bullet) => <li key={bullet}>{cleanUserText(bullet)}</li>)}</ul><p className="type-small mt-4">{item.tech.join(" · ")}</p></article>)}</div>
        </section>

        <section id="skills" aria-label="Skills">
          <p className="type-eyebrow">04 — Skills</p><h2 className="type-h2 mt-4">Toolkit</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">{SKILL_GROUPS.map((group) => <article key={group.title} className="surface p-6"><h3 className="type-h3">{group.title}</h3><div className="mt-4 flex flex-wrap gap-2">{group.items.map((item) => item.usedIn ? <a key={item.name} className="film-chip" href={`/projects/${item.usedIn.slug}`}>{item.name} — {item.usedIn.label}</a> : <span key={item.name} className="film-chip">{item.name}</span>)}</div></article>)}</div>
        </section>

        <section id="education" aria-label="Education">
          <p className="type-eyebrow">05 — Education</p><h2 className="type-h2 mt-4">Education</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">{EDUCATION.map((item) => <article key={item.degree} className="surface p-6"><p className="type-eyebrow">{item.period} · {item.status}</p><h3 className="type-h3 mt-3">{item.degree}</h3><p className="type-small mt-2">{item.institution}</p><p className="mt-4">{item.focus}</p></article>)}</div>
        </section>

        <section id="hackathons" aria-label="Hackathons">
          <p className="type-eyebrow">06 — Hackathons</p><h2 className="type-h2 mt-4">Hackathons</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">{HACKATHONS.map((item) => <article key={item.projectTitle} className="surface p-6"><p className="type-eyebrow">{item.result}{item.year ? ` · ${item.year}` : ""}</p><h3 className="type-h3 mt-3">{item.projectTitle}</h3><p className="type-small mt-2">{item.name} · {item.organizer}</p><p className="mt-4">{item.summary}</p><p className="type-small mt-4">{item.highlights.join(" · ")}</p>{item.link && <a className="mt-4 inline-block text-primary" href={item.link} target="_blank" rel="noreferrer">Repository</a>}</article>)}</div>
        </section>

        <section id="certificates" aria-label="Certificates">
          <p className="type-eyebrow">07 — Certificates</p><h2 className="type-h2 mt-4">Certificates & awards</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">{CERTIFICATES.map((item) => <article key={item.title} className="surface p-6"><p className="type-eyebrow">{item.issuer} · {item.date}</p><h3 className="type-h3 mt-3">{item.title}</h3><p className="mt-4">{item.summary}</p>{item.verifyUrl && !item.verifyUrl.endsWith("-") && <a className="mt-4 inline-block text-primary" href={item.verifyUrl} target="_blank" rel="noreferrer">Verify credential</a>}</article>)}</div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">{AWARDS.map((item) => <article key={item.title} className="surface p-5"><h3 className="text-lg font-semibold">{item.title}</h3><p className="type-small mt-1">{item.issuer} · {item.year}</p></article>)}</div>
        </section>

        <section id="contact" aria-label="Contact">
          <p className="type-eyebrow">08 — Contact</p><h2 className="type-h2 mt-4">Get in touch</h2>
          <p className="type-body mt-5">Open to internships and full-time roles. The fastest way to reach me is email.</p>
          <div className="mt-7 flex flex-wrap gap-3"><a className="film-button film-button-primary" href="mailto:pratheeksha2606@gmail.com">pratheeksha2606@gmail.com</a><a className="film-button" href="https://github.com/Pratheeksha26" target="_blank" rel="noreferrer">GitHub</a><a className="film-button" href="https://www.linkedin.com/in/pratheeksha-89b02b259" target="_blank" rel="noreferrer">LinkedIn</a></div>
        </section>
      </div>
      <Footer />
    </main>
  );
}
