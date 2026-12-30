import { Sparkles } from "lucide-react";
import { AWARDS, CERTIFICATES } from "@/data/certificates";

export function CertificatesSection() {
  return (
    <section
      id="certificates"
      className="portfolio-section certificates-section"
      data-portfolio-section
      aria-labelledby="certificates-title"
    >
      <div className="airmail-backdrop" aria-hidden="true">
        <div className="airmail-paper-base" />
        <div className="airmail-teal-wash" />
        <div className="airmail-postmark-group">
          <svg
            className="airmail-cancel-svg"
            viewBox="0 0 360 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g stroke="#24201b" strokeWidth="1.6" opacity="0.58">
              <path d="M12 42 Q 46 28, 82 42 T 152 42 T 222 42 T 292 42" />
              <path d="M12 52 Q 46 38, 82 52 T 152 52 T 222 52 T 292 52" />
              <path d="M12 62 Q 46 48, 82 62 T 152 62 T 222 62 T 292 62" />
              <path d="M12 72 Q 46 58, 82 72 T 152 72 T 222 72 T 292 72" />
              <path d="M12 82 Q 46 68, 82 82 T 152 82 T 222 82 T 292 82" />
            </g>
            <g transform="translate(228, 62)" opacity="0.68">
              <circle
                r="38"
                stroke="#201c17"
                strokeWidth="2.4"
                strokeDasharray="16 2 8 1 22 2"
              />
              <circle r="33" stroke="#201c17" strokeWidth="1" />
            </g>
          </svg>
          <div className="airmail-stamp-box">
            <span>PLACE</span>
            <span>STAMP HERE</span>
            <small>DOMESTIC</small>
            <small>ONE CENT</small>
            <small>FOREIGN</small>
            <small>TWO CENTS</small>
          </div>
        </div>
        <div className="airmail-bottom-stamp">
          <span className="airmail-red-stamp">AIR MAIL</span>
          <div className="airmail-date-lines">
            <span>Date&nbsp;&nbsp;&nbsp;/&nbsp;&nbsp;&nbsp;/</span>
            <small>MON · TUE · WED · THU · FRI</small>
            <small>SAT · SUN · &nbsp;——</small>
          </div>
        </div>
      </div>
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
