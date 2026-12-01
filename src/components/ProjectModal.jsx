import { useEffect, useState } from "react";
import InteractiveButton from "./InteractiveButton";

export default function ProjectModal({ project, onClose }) {
  const [coverage, setCoverage] = useState(500000);
  const [tier, setTier] = useState(1);

  useEffect(() => {
    if (!project) return undefined;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const monthlyPremium = Math.round((coverage / 100000) * 90 * tier);

  return (
    <div
      id="project-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
    >
      <div className="settled-card max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b pb-4" style={{ borderColor: "var(--border-subtle)" }}>
          <div>
            <span className="font-mono text-xs uppercase tracking-wider" style={{ color: "var(--accent-sage)" }}>
              {project.tags.join(" · ")}
            </span>
            <h3 id="modal-title" className="mt-1 font-display text-2xl font-bold">
              {project.title} — {project.subtitle}
            </h3>
          </div>
          <InteractiveButton
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border"
            style={{
              backgroundColor: "var(--bg-secondary)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-secondary)",
            }}
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </InteractiveButton>
        </div>

        <div className="mt-5 space-y-5 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          <div className="overflow-hidden rounded-xl border" style={{ borderColor: "var(--border-subtle)" }}>
            <img src={project.image} alt={project.imageAlt} className="h-44 w-full object-cover" />
          </div>

          <p>{project.summary}</p>

          <div>
            <h4 className="mb-2.5 font-display text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
              Key Engineering Highlights
            </h4>
            <ul className="space-y-2">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: "var(--accent-sage)" }} />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {project.hasCalculator && (
            <div className="rounded-xl border p-4" style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-subtle)" }}>
              <p className="font-mono text-xs uppercase tracking-wider" style={{ color: "var(--accent-sand)" }}>
                Interactive Preview · SafeLife Premium Estimator
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="calc-coverage" className="mb-1 block text-xs" style={{ color: "var(--text-muted)" }}>
                    Coverage Amount (₹)
                  </label>
                  <input
                    id="calc-coverage"
                    type="range"
                    min="100000"
                    max="2000000"
                    step="100000"
                    value={coverage}
                    onChange={(e) => setCoverage(Number(e.target.value))}
                    className="w-full"
                    style={{ accentColor: "var(--accent-sage)" }}
                  />
                  <p id="calc-coverage-val" className="mt-1 font-mono text-xs" style={{ color: "var(--text-primary)" }}>
                    ₹{coverage.toLocaleString("en-IN")}
                  </p>
                </div>
                <div>
                  <label htmlFor="calc-tier" className="mb-1 block text-xs" style={{ color: "var(--text-muted)" }}>
                    Plan Tier
                  </label>
                  <select
                    id="calc-tier"
                    value={tier}
                    onChange={(e) => setTier(Number(e.target.value))}
                    className="w-full rounded-lg border px-2.5 py-1.5 text-xs"
                    style={{
                      backgroundColor: "var(--bg-card-solid)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-primary)",
                    }}
                  >
                    <option value={1}>Standard Shield (1.0x)</option>
                    <option value={1.35}>Family Plus (1.35x)</option>
                    <option value={1.75}>Comprehensive Pro (1.75x)</option>
                  </select>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between border-t pt-3" style={{ borderColor: "var(--border-subtle)" }}>
                <span className="text-xs" style={{ color: "var(--text-secondary)" }}>
                  Estimated Monthly Premium:
                </span>
                <span id="calc-result" className="font-mono text-base font-bold" style={{ color: "var(--accent-sage)" }}>
                  ₹{monthlyPremium.toLocaleString("en-IN")} / mo
                </span>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 border-t pt-4" style={{ borderColor: "var(--border-subtle)" }}>
            <InteractiveButton
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-[#070B14]"
              style={{ backgroundColor: "var(--accent-sage)" }}
            >
              <span>Visit Live Deployment</span>
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
              </svg>
            </InteractiveButton>
          </div>
        </div>
      </div>
    </div>
  );
}
