import { useEffect, useRef } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || window.matchMedia("(pointer: coarse)").matches) return;

    const onPointerMove = (event: PointerEvent) => {
      cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
      cursor.classList.toggle(
        "is-hovering",
        Boolean(
          (event.target as Element | null)?.closest(
            "a, button, .skill-orbit-label",
          ),
        ),
      );

      const card = (event.target as Element | null)?.closest<HTMLElement>(
        "[data-tilt]",
      );
      if (
        card &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        const bounds = card.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;
        card.style.setProperty("--x", `${x * 100}%`);
        card.style.setProperty("--y", `${y * 100}%`);
        card.style.transform = `perspective(800px) rotateX(${(0.5 - y) * 10}deg) rotateY(${(x - 0.5) * 12}deg)`;
      }

      const button = (event.target as Element | null)?.closest<HTMLElement>(
        ".portfolio-button",
      );
      if (
        button &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        const bounds = button.getBoundingClientRect();
        button.style.translate = `${(event.clientX - bounds.left - bounds.width / 2) * 0.25}px ${(event.clientY - bounds.top - bounds.height / 2) * 0.35}px`;
      }
    };

    const onPointerLeave = (event: PointerEvent) => {
      const target = event.target as Element | null;
      const relatedTarget = event.relatedTarget;
      const card = target?.closest<HTMLElement>("[data-tilt]");
      const button = target?.closest<HTMLElement>(".portfolio-button");
      if (relatedTarget instanceof Node && card?.contains(relatedTarget))
        return;
      if (relatedTarget instanceof Node && button?.contains(relatedTarget))
        return;
      card?.style.removeProperty("transform");
      button?.style.removeProperty("translate");
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerout", onPointerLeave, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerout", onPointerLeave);
    };
  }, []);

  return (
    <span ref={cursorRef} className="portfolio-cursor" aria-hidden="true" />
  );
}
