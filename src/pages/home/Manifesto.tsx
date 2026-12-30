import { RobotDock } from "./RobotDock";

export function Manifesto({ manifestoText }: { manifestoText: string }) {
  return (
    <>
      <section
        id="manifesto"
        className="portfolio-section manifesto-section"
        data-portfolio-section
        aria-label="My approach"
      >
        <div className="manifesto-journal-backdrop" aria-hidden="true" />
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
    </>
  );
}
