import { ArrowUpRight, Sparkles } from "lucide-react";
import { AWARDS, CERTIFICATES } from "@/data/certificates";

export function CertificatesSection() {
  return (
    <section
      id="certificates"
      className="portfolio-section certificates-section"
      data-portfolio-section
      aria-labelledby="certificates-title"
    >
      <div className="section-heading reveal">
        <div>
          <p className="portfolio-eyebrow">07 / Receipts</p>
          <h2 id="certificates-title" className="portfolio-heading">
            Curiosity, <em>certified.</em>
          </h2>
        </div>
      </div>
      <div className="certificate-grid">
        {CERTIFICATES.map((item, index) => (
          <article className="certificate-card reveal" key={item.title}>
            <span className="certificate-index">0{index + 1}</span>
            <p className="portfolio-eyebrow">
              {item.issuer} · {item.date}
            </p>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
            {item.verifyUrl && !item.verifyUrl.endsWith("-") && (
              <a
                className="text-link"
                href={item.verifyUrl}
                target="_blank"
                rel="noreferrer noopener"
              >
                Verify credential <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </article>
        ))}
      </div>
      <div className="awards-row">
        {AWARDS.map((item) => (
          <article className="award-item" key={item.title}>
            <Sparkles size={16} aria-hidden="true" />
            <div>
              <h3>{item.title}</h3>
              <p>
                {item.issuer} · {item.year}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
