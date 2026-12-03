import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SKILL_GROUPS } from "@/data/skills";
import { setHoveredSkill } from "@/lib/stageState";

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="04 — Skills"
      title="Skills & tools"
      subtitle="Technologies I work with across ML pipelines, data systems, and web apps."
      data-robot-anchor="skills"
      data-robot-side="right"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SKILL_GROUPS.map((group, idx) => (
          <Reveal
            key={group.title}
            delay={Math.min(idx * 0.06, 0.2)}
            className="surface p-6 md:p-7"
          >
            <h3 className="type-eyebrow mb-4">{group.title}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.name}
                    className="inline-flex items-center"
                    onMouseEnter={() => setHoveredSkill(item.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    onFocus={() => setHoveredSkill(item.name)}
                    onBlur={() => setHoveredSkill(null)}
                  >
                    {item.usedIn ? (
                      <Link
                        href={`/projects/${item.usedIn.slug}`}
                        title={`Used in ${item.usedIn.label}`}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm bg-secondary/80 text-foreground/90 border border-border hover:border-primary/50 hover:text-primary transition-colors"
                      >
                        {Icon && (
                          <Icon
                            size={14}
                            className="text-muted-foreground shrink-0"
                            aria-hidden="true"
                          />
                        )}
                        <span>{item.name}</span>
                        <ArrowUpRight
                          size={12}
                          className="text-muted-foreground"
                          aria-hidden="true"
                        />
                      </Link>
                    ) : (
                      <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm bg-secondary/60 text-foreground/85 border border-border">
                        {Icon && (
                          <Icon
                            size={14}
                            className="text-muted-foreground shrink-0"
                            aria-hidden="true"
                          />
                        )}
                        <span>{item.name}</span>
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
