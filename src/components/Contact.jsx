import { useState } from "react";
import { PROFILE } from "../data/portfolioData";
import InteractiveButton from "./InteractiveButton";

const TOPICS = [
  { id: "Full-Time / Junior Developer Role", label: "Job Opportunity" },
  { id: "Freelance / Web Project", label: "Project Collaboration" },
  { id: "General Inquiry", label: "Say Hello" },
];

export default function Contact({ onCopy, onToast }) {
  const [topic, setTopic] = useState(TOPICS[0].id);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [feedback, setFeedback] = useState({ text: "Opens your email client or confirms locally", tone: "muted" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFeedback({ text: "Please fill out your name, email, and message.", tone: "sand" });
      return;
    }

    const subject = encodeURIComponent(`[Portfolio] ${topic} — from ${name.trim()}`);
    const body = encodeURIComponent(`Name: ${name.trim()}\nEmail: ${email.trim()}\nTopic: ${topic}\n\n${message.trim()}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;

    setFeedback({ text: "Draft opened in your email client. Thank you for reaching out!", tone: "sage" });
    onToast("Ready to send via your email app");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section id="contact" className="scroll-mt-20 border-t py-20" style={{ borderColor: "var(--border-subtle)" }}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="reveal max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--accent-sage)" }}>
            05 / Reach Out
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Let&apos;s build something together
          </h2>
          <p className="mt-3 text-base" style={{ color: "var(--text-secondary)" }}>
            I&apos;m eager to contribute my Full Stack &amp; Frontend skills in a dynamic engineering team. Reach out
            directly via email, phone, or the message form below.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="reveal space-y-4 lg:col-span-5">
            {/* Email Card */}
            <div className="settled-card flex items-center justify-between gap-4 rounded-2xl p-5">
              <div className="flex min-w-0 items-center gap-3.5">
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: "var(--accent-sage-soft)", color: "var(--accent-sage)" }}
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                    />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase" style={{ color: "var(--text-muted)" }}>
                    Email
                  </p>
                  <a href={`mailto:${PROFILE.email}`} className="block truncate text-sm font-semibold hover:underline">
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <InteractiveButton
                onClick={() => onCopy(PROFILE.email, "Email")}
                className="shrink-0 rounded-lg border px-3 py-1.5 text-xs font-medium"
                style={{
                  backgroundColor: "var(--bg-secondary)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-secondary)",
                }}
              >
                Copy
              </InteractiveButton>
            </div>

            {/* Phone Card */}
            <div className="settled-card flex items-center justify-between gap-4 rounded-2xl p-5">
              <div className="flex items-center gap-3.5">
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: "var(--accent-sand-soft)", color: "var(--accent-sand)" }}
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase" style={{ color: "var(--text-muted)" }}>
                    Phone
                  </p>
                  <a href={`tel:+91${PROFILE.phone}`} className="text-sm font-semibold hover:underline">
                    {PROFILE.phoneFormatted}
                  </a>
                </div>
              </div>
              <InteractiveButton
                onClick={() => onCopy(PROFILE.phone, "Phone number")}
                className="shrink-0 rounded-lg border px-3 py-1.5 text-xs font-medium"
                style={{
                  backgroundColor: "var(--bg-secondary)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-secondary)",
                }}
              >
                Copy
              </InteractiveButton>
            </div>

            {/* Location & Profiles Card */}
            <div className="settled-card rounded-2xl p-5">
              <div className="flex items-center gap-3.5">
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: "var(--accent-sage-soft)", color: "var(--accent-sage)" }}
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase" style={{ color: "var(--text-muted)" }}>
                    Location
                  </p>
                  <p className="text-sm font-semibold">{PROFILE.fullLocation}</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5 border-t pt-4" style={{ borderColor: "var(--border-subtle)" }}>
                <InteractiveButton
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                >
                  GitHub (@{PROFILE.githubHandle})
                </InteractiveButton>
                <InteractiveButton
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                >
                  LinkedIn (Jaya Ganesh)
                </InteractiveButton>
              </div>
            </div>

            {/* Resume Download Card */}
            <div className="settled-card flex flex-wrap items-center justify-between gap-3 rounded-2xl p-5">
              <div>
                <p className="font-mono text-[11px] uppercase" style={{ color: "var(--text-muted)" }}>
                  Curriculum Vitae
                </p>
                <p className="mt-0.5 text-sm font-semibold">Jaya Ganesh R — Resume (PDF)</p>
              </div>
              <div className="flex items-center gap-2">
                <InteractiveButton
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border px-3 py-1.5 text-xs font-medium"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                >
                  View
                </InteractiveButton>
                <InteractiveButton
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  onClick={() => onToast("Downloading resume PDF...")}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-[#070B14]"
                  style={{ backgroundColor: "var(--accent-sand)" }}
                >
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
                    />
                  </svg>
                  <span>Download</span>
                </InteractiveButton>
              </div>
            </div>
          </div>

          <div className="reveal lg:col-span-7">
            <form id="contact-form" onSubmit={handleSubmit} className="settled-card rounded-2xl p-6 sm:p-8" noValidate>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-bold">Send a Message</h3>
                <span className="font-mono text-xs" style={{ color: "var(--accent-sage)" }}>
                  Replies within 24 hrs
                </span>
              </div>

              <div className="mt-5">
                <label className="block text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
                  Inquiry Topic
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {TOPICS.map((item) => {
                    const active = topic === item.id;
                    return (
                      <InteractiveButton
                        key={item.id}
                        onClick={() => setTopic(item.id)}
                        className="rounded-lg border px-3 py-1.5 text-xs font-medium"
                        style={{
                          backgroundColor: active ? "var(--accent-sage-soft)" : "var(--bg-secondary)",
                          borderColor: active ? "var(--accent-sage)" : "var(--border-subtle)",
                          color: active ? "var(--accent-sage)" : "var(--text-secondary)",
                        }}
                      >
                        {item.label}
                      </InteractiveButton>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="sender-name" className="block text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
                    Your Name
                  </label>
                  <input
                    id="sender-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Karthik S"
                    className="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--accent-sage)]"
                    style={{
                      backgroundColor: "var(--bg-secondary)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-primary)",
                    }}
                  />
                </div>

                <div>
                  <label htmlFor="sender-email" className="block text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
                    Your Email
                  </label>
                  <input
                    id="sender-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--accent-sage)]"
                    style={{
                      backgroundColor: "var(--bg-secondary)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-primary)",
                    }}
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="sender-message" className="block text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
                  Message
                </label>
                <textarea
                  id="sender-message"
                  rows="4"
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the role, project, or timeline..."
                  className="mt-1.5 w-full resize-none rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--accent-sage)]"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <InteractiveButton
                  id="submit-btn"
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-[#070B14]"
                  style={{ backgroundColor: "var(--accent-sage)" }}
                >
                  <span>Send Message</span>
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                  </svg>
                </InteractiveButton>

                <p
                  id="form-feedback"
                  className="text-xs font-medium"
                  style={{
                    color:
                      feedback.tone === "sage"
                        ? "var(--accent-sage)"
                        : feedback.tone === "sand"
                          ? "var(--accent-sand)"
                          : "var(--text-muted)",
                  }}
                >
                  {feedback.text}
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
