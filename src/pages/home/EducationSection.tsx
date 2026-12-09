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
  );
}
