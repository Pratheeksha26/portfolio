import { useEffect, useState } from "react";

export function PortfolioLoader() {
  const [progress, setProgress] = useState(0);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(100);
      setComplete(true);
      return;
    }

    const timer = window.setInterval(() => {
      setProgress((current) => {
        const next = Math.min(100, current + 4);
        if (next === 100) {
          window.clearInterval(timer);
          window.setTimeout(() => setComplete(true), 250);
        }
        return next;
      });
    }, 45);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      className={`portfolio-loader${complete ? " is-done" : ""}`}
      role="status"
      aria-label={
        complete ? "Portfolio loaded" : `Loading portfolio ${progress}%`
      }
      aria-hidden={complete}
    >
      <span>{progress}</span>
      <i style={{ transform: `scaleX(${progress / 100})` }} />
    </div>
  );
}
