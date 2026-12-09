export function RobotDock({ className = "" }: { className?: string }) {
  const mode = className.includes("manifesto")
    ? "scrub"
    : className.includes("about")
      ? "flip"
      : className.includes("hero")
        ? "look"
        : className.includes("experience")
          ? "idle"
          : className.includes("skills")
            ? "spin"
            : className.includes("contact")
              ? "wave"
              : "idle";

  return (
    <div
      className={`robot-dock ${className}`}
      data-robot-dock
      data-mode={mode}
      aria-hidden="true"
    />
  );
}
