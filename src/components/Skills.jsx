import { useState } from "react";
import { SKILLS } from "../data/portfolioData";
import InteractiveButton from "./InteractiveButton";
import SkillIcon from "./SkillIcon";

const FILTERS = [
  { id: "all", label: "All Skills" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend & DB" },
  { id: "tools", label: "Core & Workflow" },
];

export default function Skills() {
  const [filter, setFilter] = useState("all");
  const filteredSkills = filter === "all" ? SKILLS : SKILLS.filter((s) => s.category === filter);

  return (
    <section id="skills" className="scroll-mt-20 border-t py-20" style={{ borderColor: "var(--border-subtle)" }}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--accent-sage)" }}>
              02 / Technical Skills
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Tools &amp; Technologies
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <InteractiveButton
                  key={f.id}
                  data-skill-filter={f.id}
                  onClick={() => setFilter(f.id)}
                  className="skill-filter-btn rounded-xl border px-3.5 py-2 text-xs font-semibold"
                  style={{
                    backgroundColor: active ? "var(--accent-sage)" : "var(--bg-card)",
                    borderColor: active ? "var(--accent-sage)" : "var(--border-subtle)",
                    color: active ? "#070B14" : "var(--text-secondary)",
                  }}
                >
                  {f.label}
                </InteractiveButton>
              );
            })}
          </div>
        </div>

        <div id="skills-grid" className="mt-10 grid gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredSkills.map((skill, idx) => (
            <div
              key={`${filter}-${skill.name}`}
              className="settled-card skill-card-interactive animate-skill-in group flex items-center gap-3.5 rounded-2xl p-4"
              style={{ "--skill-brand": skill.brand, animationDelay: `${idx * 25}ms` }}
            >
              <div
                className="skill-logo-box flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-all duration-300"
                style={{
                  backgroundColor: `color-mix(in srgb, ${skill.brand} 12%, transparent)`,
                  borderColor: `color-mix(in srgb, ${skill.brand} 34%, transparent)`,
                  color: skill.brand,
                }}
              >
                <SkillIcon icon={skill.icon} />
              </div>
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-semibold">{skill.name}</p>
                <p className="mt-0.5 truncate font-mono text-[11px]" style={{ color: "var(--text-muted)" }}>
                  {skill.level}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
