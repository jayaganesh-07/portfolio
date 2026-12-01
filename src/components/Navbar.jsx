import { useState } from "react";
import { PROFILE } from "../data/portfolioData";
import BrandLogo from "./BrandLogo";
import InteractiveButton from "./InteractiveButton";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ theme, onToggleTheme, activeSection, onToast }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      id="navbar"
      className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-300"
      style={{ backgroundColor: "var(--glass-bg)", borderColor: "var(--border-subtle)" }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#top" className="group flex items-center gap-3 focus:outline-none">
          <div className="transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
            <BrandLogo className="h-9 w-9 drop-shadow-sm" />
          </div>
          <div className="hidden sm:block">
            <p className="font-display text-sm font-semibold leading-none tracking-tight">{PROFILE.name}</p>
            <p className="mt-1 flex items-center gap-1.5 font-mono text-[11px]" style={{ color: "var(--text-muted)" }}>
              <span
                className="animate-pulse-soft inline-block h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: "var(--accent-sage)" }}
              />
              Available for roles
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="rounded-lg px-3 py-1.5 text-sm font-medium transition-colors"
                style={{
                  color: isActive ? "var(--accent-sage)" : "var(--text-secondary)",
                  backgroundColor: isActive ? "var(--accent-sage-soft)" : "transparent",
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <InteractiveButton
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFileName}
            onClick={() => onToast && onToast("Downloading resume PDF...")}
            className="hidden h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-medium lg:inline-flex"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
              color: "var(--accent-sand)",
            }}
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.1">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
              />
            </svg>
            <span>Resume</span>
          </InteractiveButton>

          <InteractiveButton
            id="theme-toggle"
            aria-label="Toggle color theme"
            title="Switch between Midnight Aurora and Warm Porcelain theme"
            onClick={onToggleTheme}
            className="flex h-9 items-center gap-2 rounded-xl border px-3 text-xs font-medium"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-secondary)",
            }}
          >
            {theme === "dark" ? (
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z"
                />
              </svg>
            ) : (
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"
                />
              </svg>
            )}
            <span className="hidden sm:inline">{theme === "dark" ? "Aurora" : "Porcelain"}</span>
          </InteractiveButton>

          <InteractiveButton
            href="#contact"
            className="hidden items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-[#070B14] sm:inline-flex"
            style={{ backgroundColor: "var(--accent-sage)" }}
          >
            <span>Reach Out</span>
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </InteractiveButton>

          <InteractiveButton
            id="mobile-menu-btn"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border md:hidden"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </InteractiveButton>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="border-t px-4 py-3 md:hidden"
          style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-subtle)" }}
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium"
                style={{ color: "var(--text-primary)" }}
              >
                {item.label}
              </a>
            ))}
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              onClick={() => {
                setMobileOpen(false);
                if (onToast) onToast("Downloading resume PDF...");
              }}
              className="mt-1 rounded-lg px-3 py-2 text-sm font-semibold"
              style={{ color: "var(--accent-sand)" }}
            >
              Download Resume (PDF)
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
