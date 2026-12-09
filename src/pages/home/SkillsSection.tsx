import { SKILL_GROUPS } from "@/data/skills";
import { RobotDock } from "./RobotDock";
import { SkillsOrbit } from "./SkillsOrbit";

export function SkillsSection({
  includeProjectDetails,
}: {
  includeProjectDetails: boolean;
}) {
  return (
    <section
      id="skills"
      className="portfolio-section skills-section"
      data-portfolio-section
      aria-labelledby="skills-title"
    >
      <div className="section-heading reveal">
        <div>
          <p className="portfolio-eyebrow">04 / Toolkit</p>
          <h2 id="skills-title" className="portfolio-heading">
            A growing <em>toolbox.</em>
          </h2>
        </div>
        <p className="section-aside">
          Tools I use to move from questions and experiments to useful products.
        </p>
      </div>
      <div className="skills-layout">
        <div className="skills-orbit-wrap reveal">
          <RobotDock className="dock-skills" />
          <SkillsOrbit />
        </div>
        <div className="skills-groups reveal">
          {SKILL_GROUPS.map((group, index) => (
            <article className="skill-group" key={group.title}>
              <span className="skill-index">0{index + 1}</span>
              <h3>{group.title}</h3>
              <div className="skill-list">
                {group.items.map((item) => (
                  <p key={item.name}>
                    {includeProjectDetails && item.usedIn ? (
                      <a href={`/projects/${item.usedIn.slug}`}>
                        {item.name} — {item.usedIn.label}
                      </a>
                    ) : (
                      item.name
                    )}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
