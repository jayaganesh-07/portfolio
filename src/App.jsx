import { useCallback, useEffect, useRef, useState } from "react";
import About from "./components/About";
import BrandLogo from "./components/BrandLogo";
import Contact from "./components/Contact";
import CoverBanner from "./components/CoverBanner";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import InteractiveButton from "./components/InteractiveButton";
import Navbar from "./components/Navbar";
import ProjectModal from "./components/ProjectModal";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import { PROFILE } from "./data/portfolioData";

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("jg_portfolio_theme") || "dark");
  const [activeSection, setActiveSection] = useState("about");
  const [selectedProject, setSelectedProject] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: "" });
  const toastTimer = useRef(null);

  const showToast = useCallback((message) => {
    setToast({ visible: true, message });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2400);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("jg_portfolio_theme", theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
      setShowBackToTop(scrollTop > 380);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.35 }
    );
    document.querySelectorAll("section[id]").forEach((sec) => navObserver.observe(sec));

    return () => {
      revealObserver.disconnect();
      navObserver.disconnect();
    };
  }, []);

  const handleToggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    showToast(`Switched to ${next === "dark" ? "Midnight Aurora" : "Warm Porcelain"} theme`);
  };

  const handleCopy = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} copied: ${text}`);
    } catch {
      showToast(`${label}: ${text}`);
    }
  };

  return (
    <div className="relative min-h-screen">
      {/* Top Scroll Progress Bar */}
      <div
        id="scroll-progress"
        className="fixed top-0 left-0 z-50 h-[2.5px] transition-[width] duration-75"
        style={{
          width: `${scrollProgress}%`,
          background: "linear-gradient(90deg, var(--accent-sage), var(--accent-sand))",
        }}
      />

      {/* Ambient Midnight Aurora Mesh Background */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-aurora-dots">
        <div
          className="animate-float-slow absolute -top-40 -left-32 h-[520px] w-[520px] rounded-full blur-[140px]"
          style={{ background: "var(--aurora-one)" }}
        />
        <div
          className="animate-float-reverse absolute top-1/4 -right-32 h-[480px] w-[480px] rounded-full blur-[140px]"
          style={{ background: "var(--aurora-two)" }}
        />
        <div
          className="animate-float-slow absolute -bottom-32 left-1/3 h-[440px] w-[440px] rounded-full blur-[150px]"
          style={{ background: "var(--aurora-three)" }}
        />
      </div>

      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        activeSection={activeSection}
        onToast={showToast}
      />

      <main id="top">
        <CoverBanner />
        <Hero onCopy={handleCopy} onToast={showToast} />
        <About />
        <Skills />
        <Experience onCopy={handleCopy} />
        <Projects onSelectProject={setSelectedProject} />
        <Contact onCopy={handleCopy} onToast={showToast} />
      </main>

      <footer className="border-t py-8" style={{ borderColor: "var(--border-subtle)" }}>
        <div
          className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs sm:flex-row sm:px-6 lg:px-8"
          style={{ color: "var(--text-muted)" }}
        >
          <div className="flex items-center gap-2.5">
            <BrandLogo className="h-6 w-6" />
            <p>&copy; 2026 {PROFILE.name} · Built with React, Vite &amp; Tailwind CSS 4.</p>
          </div>
          <div className="flex items-center gap-4">
            <a href="#top" className="hover:underline" style={{ color: "var(--text-secondary)" }}>
              Back to top
            </a>
            <a href={`mailto:${PROFILE.email}`} className="hover:underline" style={{ color: "var(--text-secondary)" }}>
              {PROFILE.email}
            </a>
          </div>
        </div>
      </footer>

      {/* Floating Scroll-to-Top Button */}
      <InteractiveButton
        id="back-to-top"
        aria-label="Scroll back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed right-6 bottom-6 z-30 flex h-11 w-11 items-center justify-center rounded-full border shadow-lg transition-all duration-300 ${
          showBackToTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
        style={{
          backgroundColor: "var(--bg-card-solid)",
          borderColor: "var(--border-strong)",
          color: "var(--accent-sage)",
        }}
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
        </svg>
      </InteractiveButton>

      {/* Toast Notification */}
      <div
        id="toast"
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-medium shadow-xl transition-all duration-300 ${
          toast.visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
        style={{
          backgroundColor: "var(--bg-card-solid)",
          borderColor: "var(--accent-sage)",
          color: "var(--text-primary)",
        }}
      >
        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: "var(--accent-sage)" }} />
        <span>{toast.message}</span>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
