import { ArrowUpRight } from "lucide-react";
import { HACKATHONS } from "@/data/hackathons";

export function HackathonsSection() {
  return (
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
          <article className="hackathon-card reveal" key={item.projectTitle}>
            <div className="hackathon-card-inner">
              <div className="hackathon-card-head">
                <span className="hackathon-index">0{index + 1}</span>
                <p className="portfolio-eyebrow">
                  {item.result}
                  {item.year ? ` · ${item.year}` : ""}
                </p>
              </div>
              <h3>{item.projectTitle}</h3>
              <p className="hackathon-event">
                {item.name} · {item.organizer}
              </p>
              <p className="hackathon-summary">{item.summary}</p>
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
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
