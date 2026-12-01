import { useState } from "react";
import { CERTIFICATIONS, EDUCATION, INTERNSHIP } from "../data/portfolioData";
import InteractiveButton from "./InteractiveButton";

function IbmStripedBadge() {
  return (
    <svg className="h-8 w-20" viewBox="0 0 120 46" aria-label="IBM">
      <defs>
        <mask id="ibm-stripes">
          <rect width="120" height="46" fill="black" />
          {[1, 7, 13, 19, 25, 31, 37, 43].map((y) => (
            <rect key={y} x="0" y={y} width="120" height="3.2" fill="white" />
          ))}
        </mask>
      </defs>
      <text
        x="60"
        y="37"
        textAnchor="middle"
        fill="currentColor"
        mask="url(#ibm-stripes)"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontWeight="900"
        fontSize="44"
        letterSpacing="4"
      >
        IBM
      </text>
    </svg>
  );
}

export default function Experience({ onCopy }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="experience" className="scroll-mt-20 border-t py-20" style={{ borderColor: "var(--border-subtle)" }}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="reveal">
          <p className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--accent-sage)" }}>
            03 / Journey
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Internship, Achievements &amp; Education
          </h2>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Internship Highlight */}
          <div className="reveal lg:col-span-6">
            <h3 className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--accent-sage)" }} />
              Internship Experience
            </h3>

            <div className="settled-card rounded-2xl p-6">
              <div>
                <span
                  className="inline-block rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium"
                  style={{ backgroundColor: "var(--accent-sage-soft)", color: "var(--accent-sage)" }}
                >
                  {INTERNSHIP.period}
                </span>
                <h4 className="mt-3 font-display text-xl font-bold">{INTERNSHIP.role}</h4>
                <p className="mt-0.5 text-sm font-medium" style={{ color: "var(--accent-sand)" }}>
                  {INTERNSHIP.company}
                </p>
              </div>

              <p className="mt-4 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {INTERNSHIP.description}
              </p>

              <InteractiveButton
                id="intern-toggle-btn"
                onClick={() => setExpanded((prev) => !prev)}
                className="mt-5 inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold"
                style={{
                  backgroundColor: "var(--bg-secondary)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
              >
                <span>{expanded ? "Hide Key Takeaways" : "View Key Takeaways"}</span>
                <svg
                  className="h-3.5 w-3.5 transition-transform duration-300"
                  style={{ transform: expanded ? "rotate(180deg)" : "rotate(0deg)" }}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </InteractiveButton>

              {expanded && (
                <div className="mt-4 space-y-2 border-t pt-4 text-sm" style={{ borderColor: "var(--border-subtle)", color: "var(--text-secondary)" }}>
                  {INTERNSHIP.takeaways.map((point) => (
                    <div key={point} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: "var(--accent-sage)" }} />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Education Timeline */}
          <div className="reveal lg:col-span-6">
            <h3 className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--accent-sand)" }} />
              Academic Background
            </h3>

            <div className="relative space-y-5 pl-6">
              <div
                className="pointer-events-none absolute top-2 bottom-2 left-[7px] w-[1.5px]"
                style={{ backgroundColor: "var(--border-subtle)" }}
              />

              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="settled-card relative rounded-2xl p-6">
                  <span
                    className="absolute top-7 -left-[23px] h-3.5 w-3.5 rounded-full border-2"
                    style={{
                      backgroundColor: "var(--bg-primary)",
                      borderColor: edu.accent === "sand" ? "var(--accent-sand)" : "var(--accent-sage)",
                    }}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="font-mono text-xs"
                      style={{ color: edu.accent === "sand" ? "var(--accent-sand)" : "var(--accent-sage)" }}
                    >
                      {edu.period}
                    </span>
                    <span
                      className="rounded-md px-2.5 py-0.5 font-mono text-xs font-medium"
                      style={{
                        backgroundColor: edu.accent === "sand" ? "var(--accent-sage-soft)" : "var(--accent-sand-soft)",
                        color: edu.accent === "sand" ? "var(--accent-sage)" : "var(--accent-sand)",
                      }}
                    >
                      {edu.badge}
                    </span>
                  </div>
                  <h4 className="mt-2 font-display text-lg font-bold">{edu.degree}</h4>
                  <p className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>
                    {edu.school}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Achievement · IBM Certification */}
        <div id="achievements" className="reveal mt-10 scroll-mt-24">
          <h3 className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--accent-sage)" }} />
            Recent Achievement &amp; Verified Certificate
          </h3>

          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="settled-card relative overflow-hidden rounded-2xl p-6 sm:p-8"
              style={{ borderColor: "var(--border-strong)" }}
            >
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <div
                      className="rounded-xl border px-3 py-2"
                      style={{
                        backgroundColor: "var(--accent-sage-soft)",
                        borderColor: "var(--border-strong)",
                        color: "var(--accent-sage)",
                      }}
                    >
                      <IbmStripedBadge />
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold"
                        style={{ backgroundColor: "var(--accent-sage-soft)", color: "var(--accent-sage)" }}
                      >
                        Verified · {cert.courseCode}
                      </span>
                      <span
                        className="rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium"
                        style={{ backgroundColor: "var(--accent-sand-soft)", color: "var(--accent-sand)" }}
                      >
                        {cert.date}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-display text-xl font-bold sm:text-2xl">{cert.title}</h4>
                    <p className="mt-1 text-sm font-medium" style={{ color: "var(--accent-sage)" }}>
                      {cert.provider} · Issued by {cert.issuer}
                    </p>
                    <p className="mt-1 text-xs" style={{ color: "var(--text-muted)" }}>
                      Authorized by {cert.signatory}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 md:flex-col md:items-end">
                  <InteractiveButton
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold text-[#070B14]"
                    style={{ backgroundColor: "var(--accent-sage)" }}
                  >
                    <span>Verify Certificate</span>
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                  </InteractiveButton>

                  <InteractiveButton
                    onClick={() => onCopy(cert.credentialId, "Certificate ID")}
                    className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-medium"
                    style={{
                      backgroundColor: "var(--bg-secondary)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                      />
                    </svg>
                    <span className="font-mono">ID: {cert.credentialId.slice(0, 10)}…</span>
                  </InteractiveButton>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
