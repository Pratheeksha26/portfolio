import { EDUCATION } from "@/data/education";

function WoodenClothespin({ id }: { id: string }) {
  const grainId = `wood-grain-${id}`;
  const bodyGradId = `wood-body-${id}`;
  const metalGradId = `spring-metal-${id}`;
  return (
    <svg
      className="education-clothespin"
      viewBox="0 0 80 220"
      aria-hidden="true"
    >
      <defs>
        <filter id={grainId} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.22 0.018"
            numOctaves="3"
            seed={id === "0" ? 5 : 13}
            result="noise"
          />
          <feColorMatrix
            type="matrix"
            values="
              0.28 0 0 0 0.62
              0 0.19 0 0 0.49
              0 0 0.15 0 0.42
              0 0 0 0.34 0"
            in="noise"
            result="tint"
          />
          <feBlend in="SourceGraphic" in2="tint" mode="multiply" />
        </filter>
        <linearGradient id={bodyGradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#c59c87" />
          <stop offset="14%" stopColor="#e9c8b7" />
          <stop offset="52%" stopColor="#f0d3c3" />
          <stop offset="86%" stopColor="#d9b29e" />
          <stop offset="100%" stopColor="#a77e69" />
        </linearGradient>
        <linearGradient id={metalGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#dcd7d0" />
          <stop offset="35%" stopColor="#77716a" />
          <stop offset="70%" stopColor="#46423d" />
          <stop offset="100%" stopColor="#8d877f" />
        </linearGradient>
      </defs>

      {/* Wire spring peeking on the right side edge (matching classic wooden peg profile) */}
      <path
        d="M58 92 Q69 92 69 104 L69 124 Q69 132 59 132"
        fill="none"
        stroke={`url(#${metalGradId})`}
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M59 98 L65 98 L65 126 L59 126"
        fill="none"
        stroke="#2f2a25"
        strokeWidth="2.4"
        opacity="0.65"
      />

      {/* Right back prong subtle edge */}
      <path
        d="M57 6 L64 8 L63 206 L57 208 Z"
        fill="#a37a66"
        opacity="0.9"
      />

      {/* Main solid front pale-wood face */}
      <g filter={`url(#${grainId})`}>
        <path
          d="M17 4 Q17 1 21 1 L55 1 Q59 1 59 5 L58 212 Q58 216 54 216 L22 216 Q18 216 18 212 L17 4 Z"
          fill={`url(#${bodyGradId})`}
        />
        {/* Subtle horizontal notch shadow where the jaw squeezes over the rope */}
        <path
          d="M17 104 L58.5 104 L58.5 112 L17 112 Z"
          fill="#6f4733"
          opacity="0.18"
        />
        {/* Horizontal indentation groove */}
        <path
          d="M18 112 L58 112 L58 115 L18 115 Z"
          fill="#fff3ea"
          opacity="0.32"
        />
        {/* Very subtle left edge highlight & right side shadow */}
        <rect x="19" y="2" width="4" height="212" fill="#fff6ef" opacity="0.32" />
        <rect x="54" y="2" width="4" height="212" fill="#704a38" opacity="0.22" />
      </g>

      {/* Crisp thin perimeter outline */}
      <path
        d="M17 4 Q17 1 21 1 L55 1 Q59 1 59 5 L58 212 Q58 216 54 216 L22 216 Q18 216 18 212 L17 4 Z"
        fill="none"
        stroke="#8d6552"
        strokeWidth="0.9"
        opacity="0.4"
      />

      {/* Subtle shadow at bottom lip where peg presses against the postcard */}
      <rect x="18" y="213" width="40" height="4" rx="1" fill="#3a2316" opacity="0.2" />
    </svg>
  );
}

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
        <div className="education-line-stage">
          <div className="education-rope" aria-hidden="true" />
          <div className="education-grid">
            {EDUCATION.map((item, index) => (
              <article className="education-card" key={item.degree}>
                <WoodenClothespin id={String(index)} />
                <div className="postcard-frame">
                  <div className="postcard-postmark" aria-hidden="true">
                    <span className="postcard-stamp">
                      <span>{index === 0 ? "AI·ML" : "AI"}</span>
                      <small>{index === 0 ? "2027" : "2025"}</small>
                    </span>
                    <span className="postcard-cancel">
                      <span>MANGALORE</span>
                    </span>
                  </div>
                  <div className="education-meta-row">
                    <span className="education-index">0{index + 1}</span>
                    <span className="education-period">
                      {item.period} · {item.status}
                    </span>
                  </div>
                  <h3>{item.degree}</h3>
                  <p className="education-institution">{item.institution}</p>
                  <p className="education-focus">{item.focus}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
