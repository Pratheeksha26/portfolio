import { useEffect, useRef } from "react";
import { SECTIONS } from "./sections";

export function ScrollHud() {
  const activeSectionRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLElement>(null);
  const progressValueRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const midpoint = window.innerHeight * 0.48;
        const active = SECTIONS.find((id) => {
          const section = document.getElementById(id);
          if (!section) return false;
          const bounds = section.getBoundingClientRect();
          return bounds.top <= midpoint && bounds.bottom > midpoint;
        });
        if (active && activeSectionRef.current) {
          activeSectionRef.current.textContent = active;
        }
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
        progressRef.current?.style.setProperty(
          "--scroll-progress",
          `${progress}%`,
        );
        if (progressValueRef.current) {
          progressValueRef.current.textContent = String(Math.round(progress));
        }

        const manifesto = document.getElementById("manifesto");
        const words = manifesto?.querySelectorAll<HTMLElement>(
          "[data-manifesto-word]",
        );
        if (manifesto && words?.length) {
          const bounds = manifesto.getBoundingClientRect();
          const range = Math.max(bounds.height - window.innerHeight, 1);
          const sectionProgress = Math.max(0, Math.min(1, -bounds.top / range));
          const activeWord = Math.floor(sectionProgress * words.length * 1.15);
          words.forEach((word, index) => {
            word.classList.toggle("is-lit", index <= activeWord);
            word.classList.toggle("is-current", index === activeWord);
          });
        }
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <aside className="portfolio-hud" aria-hidden="true">
      <span ref={activeSectionRef}>home</span>
      <i ref={progressRef} />
      <b ref={progressValueRef}>0</b>
    </aside>
  );
}
