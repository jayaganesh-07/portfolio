import BrandLogo from "./BrandLogo";
import InteractiveButton from "./InteractiveButton";

export default function CoverBanner() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
      <div
        className="settled-card group relative overflow-hidden rounded-3xl border"
        style={{ borderColor: "var(--border-strong)" }}
      >
        <img
          src="/assets/cover-banner.jpg"
          alt="Midnight aurora light waves and glassmorphic geometric cover banner"
          className="h-56 w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03] sm:h-64 md:h-72"
        />

        {/* Balanced Center-Focused Atmospheric Scrim */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at center, rgba(7, 11, 20, 0.72) 0%, rgba(7, 11, 20, 0.56) 55%, rgba(7, 11, 20, 0.85) 100%)",
          }}
        />

        {/* Centered Banner Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-5 py-6 text-center sm:px-10">
          <div
            className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#F1F5F9] backdrop-blur-md"
            style={{
              backgroundColor: "rgba(16, 24, 42, 0.72)",
              borderColor: "rgba(107, 168, 229, 0.4)",
            }}
          >
            <BrandLogo className="h-4 w-4" />
            <span>Code · Design · Performance</span>
          </div>

          <h2 className="mt-3.5 max-w-2xl font-display text-2xl font-extrabold tracking-tight text-[#F1F5F9] sm:text-3xl md:text-4xl">
            Crafting Fast, Responsive Web Products
          </h2>

          <p className="mt-2 max-w-xl text-xs leading-relaxed text-[#CBD5E1] sm:text-sm">
            Full Stack Engineering with React, Tailwind CSS 4, Node.js &amp; IBM-Certified Web Foundations
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <InteractiveButton
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-[#070B14]"
              style={{ backgroundColor: "var(--accent-sage)" }}
            >
              <span>View Projects</span>
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
              </svg>
            </InteractiveButton>

            <InteractiveButton
              href="#achievements"
              className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold text-[#F1F5F9] backdrop-blur-md"
              style={{
                backgroundColor: "rgba(16, 24, 42, 0.74)",
                borderColor: "rgba(226, 180, 120, 0.45)",
              }}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--accent-sand)" }} />
              <span>IBM Certified</span>
            </InteractiveButton>
          </div>
        </div>
      </div>
    </section>
  );
}
