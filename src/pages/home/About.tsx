import { RobotDock } from "./RobotDock";

export function About() {
  return (
    <section
      id="about"
      className="portfolio-section about-section"
      data-portfolio-section
      aria-labelledby="about-title"
    >
      <RobotDock className="dock-about" />
      <div className="portfolio-copy reveal">
        <p className="portfolio-eyebrow">01 / A little about me</p>
        <div className="about-ribbon-wrap">
          <h2 id="about-title" className="portfolio-heading about-heading-ribbon">
            Engineering ML systems <em>end to end.</em>
          </h2>
        </div>
        <div className="about-copy">
          <p>
            I&apos;m an AI/ML engineer and MCA student in Mangalore, focused on
            turning machine learning models into usable software.
          </p>
          <p>
            Across two data science internships and several independent builds,
            I&apos;ve shipped multi-modal RAG pipelines, NLP classification
            models, and full-stack web apps with Python, React, and modern LLM
            tooling.
          </p>
          <p>
            Right now I&apos;m exploring multi-agent LLM workflows and practical
            deployment pipelines—how to evaluate, serve, and monitor models
            cleanly in production. I&apos;m looking for internships and
            entry-level AI/ML engineering roles where I can contribute across
            both modeling and application code.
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
  );
}
