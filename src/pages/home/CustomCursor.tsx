import { useEffect, useRef } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const onPointerMove = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const isFormControl = Boolean(
        target?.closest("input, textarea, select, [contenteditable='true']"),
      );
      cursor.classList.toggle("is-hidden", isFormControl);
      cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
      cursor.classList.toggle(
        "is-hovering",
        !isFormControl &&
          Boolean(target?.closest("a, button, .skill-orbit-label")),
      );
      if (isFormControl) return;

      const card = target?.closest<HTMLElement>("[data-tilt]");
      if (card) {
        const bounds = card.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;
        card.style.setProperty("--x", `${x * 100}%`);
        card.style.setProperty("--y", `${y * 100}%`);
        card.style.transform = `perspective(800px) rotateX(${(0.5 - y) * 10}deg) rotateY(${(x - 0.5) * 12}deg)`;
      }

      const button = target?.closest<HTMLElement>(".portfolio-button");
      if (button) {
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

    const coarsePointer = window.matchMedia("(pointer: coarse)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let active = false;
    const disableCursor = () => {
      if (active) {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerout", onPointerLeave);
        active = false;
      }
      cursor.classList.add("is-disabled");
      cursor.classList.remove("is-hovering", "is-hidden");
    };
    const enableCursor = () => {
      if (active) return;
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerout", onPointerLeave, { passive: true });
      active = true;
      cursor.classList.remove("is-disabled");
    };
    const syncCursor = () => {
      if (coarsePointer.matches || reducedMotion.matches) disableCursor();
      else enableCursor();
    };

    syncCursor();
    coarsePointer.addEventListener("change", syncCursor);
    reducedMotion.addEventListener("change", syncCursor);
    return () => {
      coarsePointer.removeEventListener("change", syncCursor);
      reducedMotion.removeEventListener("change", syncCursor);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerout", onPointerLeave);
    };
  }, []);

  return (
    <span ref={cursorRef} className="portfolio-cursor" aria-hidden="true" />
  );
}
