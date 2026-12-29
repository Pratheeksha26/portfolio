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
      <div className="receipts-spread">
        <div className="certificate-ledger">
          <p className="ledger-kicker">Official Registry · Verified Credentials</p>
          {CERTIFICATES.map((item, index) => (
            <article className="certificate-row reveal" key={item.title}>
              <div className="certificate-row-meta">
                <span className="certificate-index">No. 0{index + 1}</span>
                <span className="certificate-issuer">{item.issuer}</span>
                <span className="certificate-date">{item.date}</span>
              </div>
              <div className="certificate-row-body">
                <h3>{item.title}</h3>
                <p className="certificate-summary">{item.summary}</p>
              </div>
              {item.verifyUrl && !item.verifyUrl.endsWith("-") && (
                <a
                  className="certificate-verify"
                  href={item.verifyUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Verify <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </article>
          ))}
        </div>
        <aside className="awards-wrap" aria-label="Honors and distinctions">
          <p className="awards-heading">Honors &amp; Distinctions</p>
          <div className="awards-row">
            {AWARDS.map((item) => (
              <article className="award-item" key={item.title}>
                <Sparkles size={15} aria-hidden="true" />
                <div>
                  <h3>{item.title}</h3>
                  <p>
                    {item.issuer} · {item.year}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
