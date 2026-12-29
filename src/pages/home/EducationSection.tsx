import { EDUCATION } from "@/data/education";

export function EducationSection() {
  return (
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
              <div className="education-meta-row">
                <span className="education-index">0{index + 1}</span>
                <span className="education-period">
                  {item.period} · {item.status}
                </span>
              </div>
              <h3>{item.degree}</h3>
              <p className="education-institution">{item.institution}</p>
              <p className="education-focus">{item.focus}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
