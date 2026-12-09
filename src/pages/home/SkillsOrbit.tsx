import { useEffect, useRef } from "react";
import { SKILL_GROUPS } from "@/data/skills";

export function SkillsOrbit() {
  const orbitRef = useRef<HTMLDivElement>(null);
  const skills = SKILL_GROUPS.flatMap((group) =>
    group.items.map((item) => item.name),
  );

  useEffect(() => {
    const orbit = orbitRef.current;
    if (!orbit) return;

    const tags = Array.from(
      orbit.querySelectorAll<HTMLElement>(".skill-orbit-label"),
    );
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let frame = 0;
    let active = false;

    const renderOrbit = (time: number) => {
      const radius = Math.min(orbit.clientWidth * 0.4, 230);
      tags.forEach((tag, index) => {
        const y = 1 - (2 * (index + 0.5)) / tags.length;
        const ringRadius = Math.sqrt(1 - y * y);
        const angle = index * 2.4 + (reducedMotion ? 0 : time * 0.00025);
        const depth = Math.sin(angle) * ringRadius;
        tag.style.transform = `translate(-50%, -50%) translate(${Math.cos(angle) * ringRadius * radius}px, ${y * radius}px) scale(${0.75 + depth * 0.25})`;
        tag.style.opacity = String(0.6 + depth * 0.4);
        tag.style.zIndex = depth > 0 ? "4" : "0";
      });
      if (active && !reducedMotion) {
        frame = window.requestAnimationFrame(renderOrbit);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      window.cancelAnimationFrame(frame);
      if (active) {
        if (reducedMotion) renderOrbit(0);
        else frame = window.requestAnimationFrame(renderOrbit);
      }
    });

    observer.observe(orbit);
    return () => {
      active = false;
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div id="orbit" className="skills-orbit" ref={orbitRef}>
      <div className="skills-orbit-core" aria-hidden="true" />
      <div
        className="skills-orbit-ring skills-orbit-ring-outer"
        aria-hidden="true"
      />
      <div
        className="skills-orbit-ring skills-orbit-ring-inner"
        aria-hidden="true"
      />
      {skills.map((skill, index) => (
        <span className="skill-orbit-label" key={`${skill}-${index}`}>
          {skill}
        </span>
      ))}
    </div>
  );
}
