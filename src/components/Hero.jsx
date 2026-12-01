import { useEffect, useState } from "react";
import { PROFILE } from "../data/portfolioData";
import InteractiveButton from "./InteractiveButton";

export default function Hero({ onCopy, onToast }) {
  const [typedRole, setTypedRole] = useState(PROFILE.roles[0]);
  const [specTab, setSpecTab] = useState("workspace");

  useEffect(() => {
    let roleIdx = 0;
    let charIdx = PROFILE.roles[0].length;
    let isDeleting = true;
    let timer;

    const tick = () => {
      const current = PROFILE.roles[roleIdx];
      if (isDeleting) {
        charIdx -= 1;
        setTypedRole(current.slice(0, charIdx));
        if (charIdx === 0) {
          isDeleting = false;
          roleIdx = (roleIdx + 1) % PROFILE.roles.length;
          timer = setTimeout(tick, 350);
          return;
        }
        timer = setTimeout(tick, 32);
      } else {
        charIdx += 1;
        setTypedRole(current.slice(0, charIdx));
        if (charIdx === current.length) {
          isDeleting = true;
          timer = setTimeout(tick, 2200);
          return;
        }
        timer = setTimeout(tick, 55);
      }
    };

    timer = setTimeout(tick, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative mx-auto max-w-6xl px-4 pt-12 pb-20 sm:px-6 sm:pt-14 sm:pb-24 lg:px-8">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Left Column */}
        <div className="lg:col-span-7">
          <div
            className="reveal inline-flex flex-wrap items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-secondary)",
            }}
          >
            <span className="animate-pulse-soft h-2 w-2 rounded-full" style={{ backgroundColor: "var(--accent-sage)" }} />
            <span>{PROFILE.location}</span>
            <span style={{ color: "var(--border-strong)" }}>•</span>
            <span className="font-mono" style={{ color: "var(--accent-sand)" }}>
              B.E. ECE (2021–2025)
            </span>
          </div>

          <h1 className="reveal mt-6 font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
            Hi, I&apos;m <span style={{ color: "var(--accent-sage)" }}>{PROFILE.name}</span>
          </h1>

          <div className="reveal mt-3 flex items-center gap-2 font-mono text-base sm:text-lg" style={{ color: "var(--accent-sand)" }}>
            <span>&gt;</span>
            <span id="typed-role">{typedRole}</span>
            <span className="animate-caret inline-block h-5 w-[2px]" style={{ backgroundColor: "var(--accent-sand)" }} />
          </div>

          <p className="reveal mt-5 max-w-2xl text-base leading-relaxed sm:text-[17px]" style={{ color: "var(--text-secondary)" }}>
            Motivated and detail-oriented Full Stack Developer with strong knowledge of frontend and backend web
            technologies—proficient in{" "}
            <span className="font-medium" style={{ color: "var(--text-primary)" }}>HTML5</span>,{" "}
            <span className="font-medium" style={{ color: "var(--text-primary)" }}>CSS3</span>,{" "}
            <span className="font-medium" style={{ color: "var(--text-primary)" }}>Bootstrap 5</span>,{" "}
            <span className="font-medium" style={{ color: "var(--text-primary)" }}>Tailwind CSS 4</span>,{" "}
            <span className="font-medium" style={{ color: "var(--text-primary)" }}>JavaScript (ES6)</span>,{" "}
            <span className="font-medium" style={{ color: "var(--text-primary)" }}>React.js</span>,{" "}
            <span className="font-medium" style={{ color: "var(--text-primary)" }}>Node.js</span>,{" "}
            <span className="font-medium" style={{ color: "var(--text-primary)" }}>Express.js</span>,{" "}
            <span className="font-medium" style={{ color: "var(--text-primary)" }}>MongoDB</span>,{" "}
            <span className="font-medium" style={{ color: "var(--text-primary)" }}>MySQL</span>, and version control
            with <span className="font-medium" style={{ color: "var(--text-primary)" }}>Git &amp; GitHub</span>.
          </p>

          {/* Interactive CTA Buttons */}
          <div className="reveal mt-8 flex flex-wrap items-center gap-3.5">
            <InteractiveButton
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-xl px-5 py-3 text-sm font-semibold text-[#070B14] shadow-sm"
              style={{ backgroundColor: "var(--accent-sage)" }}
            >
              <span>Explore Projects</span>
              <svg
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.2"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </InteractiveButton>

            <InteractiveButton
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold"
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border-strong)",
                color: "var(--text-primary)",
              }}
            >
              <svg className="h-4 w-4" style={{ color: "var(--accent-sand)" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                />
              </svg>
              <span>Contact Me</span>
            </InteractiveButton>

            <InteractiveButton
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              onClick={() => onToast && onToast("Downloading resume PDF...")}
              className="inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold"
              style={{
                backgroundColor: "var(--accent-sand-soft)",
                borderColor: "var(--accent-sand)",
                color: "var(--accent-sand)",
              }}
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.1">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
                />
              </svg>
              <span>Download Resume</span>
            </InteractiveButton>

            <InteractiveButton
              onClick={() => onCopy(PROFILE.email, "Email address")}
              className="inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium"
              style={{
                backgroundColor: "transparent",
                borderColor: "var(--border-subtle)",
                color: "var(--text-secondary)",
              }}
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                />
              </svg>
              <span>Copy Email</span>
            </InteractiveButton>
          </div>

          {/* Connect Pills */}
          <div className="reveal mt-8 flex flex-wrap items-center gap-3 pt-2">
            <span className="text-xs font-medium uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
              Connect:
            </span>
            <InteractiveButton
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium"
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-secondary)",
              }}
            >
              <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path
                  fillRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  clipRule="evenodd"
                />
              </svg>
              <span>{PROFILE.githubHandle}</span>
            </InteractiveButton>

            <InteractiveButton
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Update with your exact LinkedIn profile URL when deploying"
              className="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium"
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-secondary)",
              }}
            >
              <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
              <span>{PROFILE.linkedinDisplay}</span>
            </InteractiveButton>

            <InteractiveButton
              href={`tel:+91${PROFILE.phone}`}
              className="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium"
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-secondary)",
              }}
            >
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                />
              </svg>
              <span>{PROFILE.phone}</span>
            </InteractiveButton>
          </div>
        </div>

        {/* Right Column: Interactive Profile Spec Card */}
        <div className="reveal lg:col-span-5">
          <div className="settled-card overflow-hidden rounded-2xl p-6">
            <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: "var(--border-subtle)" }}>
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#E07A73]/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#DEB878]/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#5EC2B3]/80" />
                <span className="ml-2 font-mono text-xs" style={{ color: "var(--text-muted)" }}>
                  developer.profile
                </span>
              </div>

              <div
                className="inline-flex rounded-lg border p-0.5 text-[11px] font-medium"
                style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-subtle)" }}
              >
                {[
                  { id: "workspace", label: "Studio" },
                  { id: "overview", label: "Snapshot" },
                  { id: "json", label: "JSON" },
                ].map((tab) => {
                  const active = specTab === tab.id;
                  return (
                    <InteractiveButton
                      key={tab.id}
                      id={`spec-btn-${tab.id}`}
                      onClick={() => setSpecTab(tab.id)}
                      className="rounded-md px-2.5 py-1 transition-colors"
                      style={{
                        backgroundColor: active ? "var(--accent-sage-soft)" : "transparent",
                        color: active ? "var(--accent-sage)" : "var(--text-muted)",
                      }}
                    >
                      {tab.label}
                    </InteractiveButton>
                  );
                })}
              </div>
            </div>

            {specTab === "workspace" && (
              <div id="spec-workspace" className="mt-5 space-y-4">
                <div
                  className="group relative overflow-hidden rounded-xl border"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-secondary)" }}
                >
                  <img
                    src="/assets/coding-workspace.jpg"
                    alt="Minimalist full-stack developer coding workspace illustration"
                    className="h-52 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-56"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-[#070B14]/95 via-[#070B14]/70 to-transparent px-4 pt-8 pb-3">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#DEB878]">
                        Full Stack Workflow
                      </p>
                      <p className="font-display text-xs font-semibold text-[#F1F5F9]">
                        React · Tailwind 4 · Node · MongoDB
                      </p>
                    </div>
                    <span
                      className="rounded-lg border px-2 py-1 font-mono text-[10px] text-[#F1F5F9]"
                      style={{ backgroundColor: "rgba(7, 11, 20, 0.78)", borderColor: "rgba(94, 194, 179, 0.45)" }}
                    >
                      Vite + React 19
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2.5 text-center">
                  <div className="rounded-xl border px-2 py-2.5" style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-subtle)" }}>
                    <p className="font-display text-sm font-bold" style={{ color: "var(--accent-sage)" }}>
                      2+
                    </p>
                    <p className="font-mono text-[10px]" style={{ color: "var(--text-muted)" }}>
                      Live Apps
                    </p>
                  </div>
                  <div className="rounded-xl border px-2 py-2.5" style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-subtle)" }}>
                    <p className="font-display text-sm font-bold" style={{ color: "var(--accent-sand)" }}>
                      14+
                    </p>
                    <p className="font-mono text-[10px]" style={{ color: "var(--text-muted)" }}>
                      Tech Skills
                    </p>
                  </div>
                  <div className="rounded-xl border px-2 py-2.5" style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-subtle)" }}>
                    <p className="font-display text-sm font-bold" style={{ color: "var(--accent-sage)" }}>
                      3 mo
                    </p>
                    <p className="font-mono text-[10px]" style={{ color: "var(--text-muted)" }}>
                      Internship
                    </p>
                  </div>
                </div>
              </div>
            )}

            {specTab === "overview" && (
              <div id="spec-overview" className="mt-5 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border p-3.5" style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-subtle)" }}>
                    <p className="font-mono text-[11px] uppercase" style={{ color: "var(--text-muted)" }}>
                      Degree
                    </p>
                    <p className="mt-1 font-display text-sm font-semibold">B.E. ECE</p>
                    <p className="mt-0.5 text-xs" style={{ color: "var(--accent-sand)" }}>
                      GPA 7.2 · 2025
                    </p>
                  </div>
                  <div className="rounded-xl border p-3.5" style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-subtle)" }}>
                    <p className="font-mono text-[11px] uppercase" style={{ color: "var(--text-muted)" }}>
                      Internship
                    </p>
                    <p className="mt-1 font-display text-sm font-semibold">Cognifyz IT</p>
                    <p className="mt-0.5 text-xs" style={{ color: "var(--accent-sage)" }}>
                      Frontend Intern
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border p-4" style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-subtle)" }}>
                  <p className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                    Core Stack
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {["HTML5", "CSS3", "JavaScript ES6", "React.js", "Tailwind CSS 4"].map((t) => (
                      <span
                        key={t}
                        className="rounded-md px-2 py-1 font-mono text-xs"
                        style={{ backgroundColor: "var(--accent-sage-soft)", color: "var(--accent-sage)" }}
                      >
                        {t}
                      </span>
                    ))}
                    {["Bootstrap 5", "Node.js", "Express.js", "MongoDB", "MySQL"].map((t) => (
                      <span
                        key={t}
                        className="rounded-md px-2 py-1 font-mono text-xs"
                        style={{ backgroundColor: "var(--bg-card-solid)", color: "var(--text-secondary)" }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1 text-xs" style={{ color: "var(--text-secondary)" }}>
                  <span>
                    Languages: <strong style={{ color: "var(--text-primary)" }}>English, Tamil</strong>
                  </span>
                  <a href="#contact" className="font-medium hover:underline" style={{ color: "var(--accent-sage)" }}>
                    Let&apos;s talk &rarr;
                  </a>
                </div>
              </div>
            )}

            {specTab === "json" && (
              <pre
                id="spec-json"
                className="mt-5 overflow-x-auto rounded-xl border p-4 font-mono text-xs leading-relaxed"
                style={{
                  backgroundColor: "var(--bg-secondary)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-secondary)",
                }}
              >
                <code>{`{
  "name": "Jaya Ganesh R",
  "role": "Full Stack Developer",
  "location": "Chennai, India",
  "education": "KGISL Institute of Technology (7.2 GPA)",
  "internship": "Cognifyz IT Solutions (3 Months)",
  "focus": ["React.js", "Tailwind CSS 4", "Node.js", "MongoDB"],
  "languages": ["English", "Tamil"]
}`}</code>
              </pre>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
