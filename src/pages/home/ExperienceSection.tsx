import { useState } from "react";
import { CalendarDays } from "lucide-react";
import { EXPERIENCES } from "@/data/experience";
import { cleanUserText } from "@/lib/text";
import { triggerRobotCheer, triggerRobotWave } from "@/lib/stageState";
import { RobotDock } from "./RobotDock";

export function ExperienceSection({
  includeProjectDetails,
}: {
  includeProjectDetails: boolean;
}) {
  const [activeExperience, setActiveExperience] = useState(0);
  const activateExperience = (index: number, replayGesture = false) => {
    const experience = EXPERIENCES[index];
    if (!experience) return;
    if (index === activeExperience && !replayGesture) return;
    setActiveExperience(index);
    if (experience.gesture === "wave") triggerRobotWave();
    else triggerRobotCheer();
  };
  return (
    <section
      id="experience"
      className="portfolio-section experience-section"
      data-portfolio-section
      aria-labelledby="experience-title"
    >
      <RobotDock className="dock-experience" />
      <div className="experience-content reveal">
        <p className="portfolio-eyebrow">03 / In the field</p>
        <h2 id="experience-title" className="portfolio-heading">
          Work that <em>taught me.</em>
        </h2>
        <div className="experience-list">
          {EXPERIENCES.map((item, index) => {
            const isActive = activeExperience === index;
            return (
              <article
                className={`experience-card${isActive ? " is-active" : ""}`}
                key={item.company}
                onMouseEnter={() => activateExperience(index)}
              >
                <button
                  type="button"
                  className="experience-trigger"
                  aria-pressed={isActive}
                  onClick={() => activateExperience(index, true)}
                >
                  <span className="experience-meta-row">
                    <span className="experience-index">
                      0{index + 1} / {item.location}
                    </span>
                    <span className="experience-date">
                      <CalendarDays size={13} aria-hidden="true" />
                      {item.period}
                    </span>
                  </span>
                  <span className="experience-title">
                    <strong>{item.role}</strong>
                    <span className="experience-company">{item.company}</span>
                  </span>
                </button>
                <div className="experience-details">
                  <p className="experience-summary">{item.summary}</p>
                  <ul>
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{cleanUserText(bullet)}</li>
                    ))}
                  </ul>
                  <div className="project-tags">
                    {item.tech.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
