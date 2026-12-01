export default function BrandLogo({ className = "h-9 w-9" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="brandAuroraGrad" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--accent-sage)" />
          <stop offset="100%" stopColor="var(--accent-sand)" />
        </linearGradient>
      </defs>
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        rx="16"
        fill="var(--bg-secondary)"
        stroke="url(#brandAuroraGrad)"
        strokeWidth="3"
      />
      <path
        d="M24 23L15 32L24 41"
        stroke="var(--accent-sage)"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M40 23L49 32L40 41"
        stroke="var(--accent-sand)"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M32 19L36.5 32L32 45L27.5 32L32 19Z" fill="url(#brandAuroraGrad)" />
    </svg>
  );
}
