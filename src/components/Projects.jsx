import { useState } from "react";
import { PROFILE, PROJECTS } from "../data/portfolioData";
import InteractiveButton from "./InteractiveButton";

const PROJECT_FILTERS = [
  { id: "all", label: `All (${PROJECTS.length})` },
  { id: "react", label: "React.js" },
  { id: "javascript", label: "JavaScript & Data" },
];

export default function Projects({ onSelectProject }) {
  const [filter, setFilter] = useState("all");
  const visibleProjects = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="scroll-mt-20 border-t py-20" style={{ borderColor: "var(--border-subtle)" }}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--accent-sage)" }}>
              04 / Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Featured Projects
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {PROJECT_FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <InteractiveButton
                  key={f.id}
                  data-project-filter={f.id}
                  onClick={() => setFilter(f.id)}
                  className="project-filter-btn rounded-xl border px-3.5 py-2 text-xs font-semibold"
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

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, idx) => {
            const isSand = project.accent === "sand";
            return (
              <article
                key={project.id}
                data-project-category={project.category}
                className="project-card reveal is-visible settled-card group flex flex-col overflow-hidden rounded-2xl"
                style={{ transitionDelay: `${idx * 90}ms` }}
              >
                {/* Photographic Cover Header */}
                <div className="relative h-56 overflow-hidden border-b" style={{ borderColor: "var(--border-subtle)" }}>
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(7, 11, 20, 0.45) 0%, rgba(7, 11, 20, 0.28) 45%, rgba(7, 11, 20, 0.92) 100%)",
                    }}
                  />

                  <div className="relative z-10 flex h-full flex-col justify-between p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="rounded-full border px-3 py-1 font-mono text-[11px] backdrop-blur-md"
                        style={{
                          backgroundColor: "rgba(16, 24, 42, 0.78)",
                          borderColor: "rgba(148, 163, 184, 0.3)",
                          color: isSand ? "var(--accent-sand)" : "var(--accent-sage)",
                        }}
                      >
                        {project.badge}
                      </span>
                      <span
                        className="rounded-full border px-2.5 py-1 font-mono text-[11px] text-[#F1F5F9] backdrop-blur-md"
                        style={{
                          backgroundColor: "rgba(7, 11, 20, 0.72)",
                          borderColor: "rgba(148, 163, 184, 0.25)",
                        }}
                      >
                        {project.metaRight}
                      </span>
                    </div>

                    <div>
                      <p className="font-mono text-xs uppercase tracking-wider text-[#A3B2C7]">
                        {project.indexLabel}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-bold text-[#F1F5F9]">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p
                      className="text-sm font-medium"
                      style={{ color: isSand ? "var(--accent-sand)" : "var(--accent-sage)" }}
                    >
                      {project.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                      {project.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border px-2.5 py-1 font-mono text-xs"
                          style={{ borderColor: "var(--border-subtle)", color: "var(--text-secondary)" }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t pt-5" style={{ borderColor: "var(--border-subtle)" }}>
                    <InteractiveButton
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-[#070B14]"
                      style={{ backgroundColor: isSand ? "var(--accent-sand)" : "var(--accent-sage)" }}
                    >
                      <span>Live Demo</span>
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                      </svg>
                    </InteractiveButton>

                    <InteractiveButton
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold"
                      style={{
                        backgroundColor: "var(--bg-secondary)",
                        borderColor: "var(--border-strong)",
                        color: "var(--text-primary)",
                      }}
                    >
                      <span>{project.hasCalculator ? "Case Study & Estimator" : "Case Study"}</span>
                    </InteractiveButton>

                    <InteractiveButton
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium"
                      style={{
                        backgroundColor: "transparent",
                        borderColor: "var(--border-subtle)",
                        color: "var(--text-secondary)",
                      }}
                    >
                      <span>GitHub</span>
                    </InteractiveButton>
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
