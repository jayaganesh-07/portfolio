import { useState } from "react";
import { CODE_REFERENCES } from "../data/portfolioData";
import InteractiveButton from "./InteractiveButton";

const PILLARS = [
  {
    title: "Full Stack Foundation",
    description:
      "Strong command of both frontend interfaces (React.js, Tailwind CSS 4, ES6 JavaScript) and backend architecture (Node.js, Express.js, MongoDB, MySQL).",
    accent: "sage",
    iconPath: "M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z",
  },
  {
    title: "Responsive UI Precision",
    description:
      "Focused on mobile-first CSS Grid & Flexbox layouts, reusable React components, purposeful animations, and clean DOM interactions.",
    accent: "sand",
    iconPath: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  },
  {
    title: "Problem-Solving Mindset",
    description:
      "Passionate about learning new technologies, maintaining clean version control via Git & GitHub, and delivering reliable software solutions in collaborative teams.",
    accent: "sage",
    iconPath:
      "M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18",
  },
];

export default function About() {
  const [codeTab, setCodeTab] = useState("react");

  return (
    <section id="about" className="scroll-mt-20 border-t py-20" style={{ borderColor: "var(--border-subtle)" }}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="reveal max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--accent-sage)" }}>
            01 / About Me
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Crafting clean, scalable &amp; responsive web experiences
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PILLARS.map((item, idx) => (
            <div
              key={item.title}
              className="reveal settled-card rounded-2xl p-6"
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: item.accent === "sand" ? "var(--accent-sand-soft)" : "var(--accent-sage-soft)",
                  color: item.accent === "sand" ? "var(--accent-sand)" : "var(--accent-sage)",
                }}
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                  <path strokeLinecap="round" strokeLinejoin="round" d={item.iconPath} />
                </svg>
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Coding Reference Visual & Interactive Architecture Card */}
        <div className="reveal mt-8 grid items-stretch gap-6 lg:grid-cols-12">
          <div className="settled-card group relative overflow-hidden rounded-2xl lg:col-span-6">
            <img
              src="/assets/tech-visual.jpg"
              alt="Isometric full-stack web architecture and UI components visual"
              className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-72 lg:h-full"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070B14]/95 via-[#070B14]/75 to-transparent p-5">
              <span
                className="inline-block rounded-md px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F1F5F9]"
                style={{ backgroundColor: "rgba(94, 194, 179, 0.25)" }}
              >
                Architecture Visual
              </span>
              <h3 className="mt-2 font-display text-lg font-bold text-[#F1F5F9]">
                From Component UI to Data Persistence
              </h3>
              <p className="mt-1 text-xs text-[#A3B2C7]">
                Connecting responsive React &amp; Tailwind interfaces with REST APIs, MongoDB, and MySQL.
              </p>
            </div>
          </div>

          <div className="settled-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5" style={{ borderColor: "var(--border-subtle)" }}>
                <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
                  code.reference
                </span>
                <div className="flex gap-1.5">
                  {[
                    { id: "react", label: "React UI" },
                    { id: "node", label: "Node API" },
                    { id: "data", label: "Data Engine" },
                  ].map((tab) => {
                    const active = codeTab === tab.id;
                    return (
                      <InteractiveButton
                        key={tab.id}
                        data-code-tab={tab.id}
                        onClick={() => setCodeTab(tab.id)}
                        className="rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium"
                        style={{
                          backgroundColor: active ? "var(--accent-sage-soft)" : "var(--bg-secondary)",
                          borderColor: active ? "var(--accent-sage)" : "var(--border-subtle)",
                          color: active ? "var(--accent-sage)" : "var(--text-secondary)",
                        }}
                      >
                        {tab.label}
                      </InteractiveButton>
                    );
                  })}
                </div>
              </div>

              <pre
                id="code-ref-pre"
                className="mt-4 overflow-x-auto rounded-xl border p-4 font-mono text-xs leading-relaxed"
                style={{
                  backgroundColor: "var(--bg-secondary)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-secondary)",
                }}
              >
                <code>{CODE_REFERENCES[codeTab]}</code>
              </pre>
            </div>

            <div className="mt-4 flex items-center justify-between border-t pt-3.5 text-xs" style={{ borderColor: "var(--border-subtle)", color: "var(--text-muted)" }}>
              <span>Clean, modular &amp; Git-versioned</span>
              <a href="#projects" className="font-medium hover:underline" style={{ color: "var(--accent-sage)" }}>
                See in action &rarr;
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
