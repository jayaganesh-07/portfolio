export default function SkillIcon({ icon }) {
  switch (icon) {
    case "html":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3 2l1.64 18.29L12 22l7.36-1.71L21 2H3zm14.31 5.95H8.95l.2 2.29h7.96l-.6 6.72L12 18.23l-4.51-1.27-.31-3.44h2.25l.16 1.75 2.41.65 2.41-.65.25-2.79H7.12l-.59-6.64h10.98l-.2 2.15z" />
        </svg>
      );
    case "css":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3 2l1.64 18.29L12 22l7.36-1.71L21 2H3zm14.12 5.95l-.59 6.64-.25 2.35L12 18.23l-4.28-1.29-.29-3.25h2.25l.15 1.63 2.17.61 2.17-.61.23-2.55H7.22l-.2-2.25h7.6l.21-2.32H6.81l-.2-2.25h10.51z" />
        </svg>
      );
    case "tailwind":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35C13.38 10.84 14.52 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.16 14.48 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35C8.38 16.84 9.52 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.16 9.48 12 7 12z" />
        </svg>
      );
    case "bootstrap":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6.5 3A3.5 3.5 0 003 6.5v11A3.5 3.5 0 006.5 21h11a3.5 3.5 0 003.5-3.5v-11A3.5 3.5 0 0017.5 3h-11zm2.8 4.5h3.55c1.73 0 2.86.84 2.86 2.22 0 .97-.59 1.72-1.48 1.97v.06c1.13.21 1.88 1.01 1.88 2.14 0 1.58-1.22 2.61-3.15 2.61H9.3V7.5zm1.8 3.69h1.45c.93 0 1.49-.44 1.49-1.17 0-.74-.54-1.13-1.45-1.13H11.1v2.3zm0 3.92h1.63c1.02 0 1.62-.45 1.62-1.24 0-.79-.61-1.22-1.67-1.22H11.1v2.46z" />
        </svg>
      );
    case "js":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3 3h18v18H3V3zm10.95 14.37c0 1.1-.64 1.7-1.57 1.7-.77 0-1.29-.4-1.56-.97l1.33-.8c.15.27.32.45.64.45.32 0 .52-.13.52-.62v-3.36h1.64v3.6zm4.58 1.7c-1.36 0-2.25-.65-2.68-1.5l1.33-.77c.35.57.8.98 1.6.98.67 0 1.1-.33 1.1-.8 0-.55-.44-.75-1.18-1.07l-.4-.17c-1.16-.5-1.94-1.12-1.94-2.43 0-1.21.92-2.13 2.36-2.13 1.02 0 1.76.36 2.29 1.29l-1.25.8c-.28-.5-.58-.7-1.04-.7-.47 0-.77.3-.77.7 0 .49.3.69 1 .99l.4.17c1.37.59 2.15 1.19 2.15 2.54 0 1.45-1.14 2.2-2.97 2.2z" />
        </svg>
      );
    case "react":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case "node":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2zm0 2.3l6.5 3.75v7.5L12 19.3l-6.5-3.75v-7.5L12 4.3zm-1.2 4.2v4.9c0 .75-.38 1.1-1.05 1.1-.45 0-.8-.2-1.02-.55l-1.35.8c.46.88 1.32 1.4 2.42 1.4 1.62 0 2.68-.98 2.68-2.6V8.5h-1.68zm5.35 2.3c-.64-.16-.96-.35-.96-.7 0-.34.33-.58.88-.58.56 0 .92.22 1.12.66l1.3-.76c-.41-.86-1.28-1.32-2.42-1.32-1.45 0-2.48.84-2.48 2.02 0 1.15.72 1.72 2.08 2.07.76.2 1.05.4 1.05.78 0 .41-.39.67-1.02.67-.7 0-1.15-.3-1.42-.85l-1.33.77c.44.95 1.38 1.5 2.73 1.5 1.6 0 2.66-.82 2.66-2.1 0-1.15-.68-1.8-2.19-2.16z" />
        </svg>
      );
    case "express":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4-8 4 8M5.2 13.5h5.6M14 9l6 6M20 9l-6 6" />
        </svg>
      );
    case "mongo":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.26 2.1c-.16-.2-.36-.2-.52 0C9.1 5.45 7 9.25 7 13.15c0 3.3 2.04 5.95 4.46 6.82v1.93h1.08v-1.93c2.42-.87 4.46-3.52 4.46-6.82 0-3.9-2.1-7.7-4.74-11.05zm-.26 16.3c-.2-.1-.32-.3-.32-.53V6.9c0-.2.14-.32.32-.32s.32.12.32.32v10.97c0 .23-.12.43-.32.53z" />
        </svg>
      );
    case "mysql":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <ellipse cx="12" cy="6" rx="7" ry="2.8" />
          <path d="M5 6v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6" />
          <path d="M5 12v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-6" />
        </svg>
      );
    case "grid":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" />
          <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" />
          <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" />
          <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" />
        </svg>
      );
    case "storage":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2H6a2 2 0 00-2 2z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h8M8 14h5" />
        </svg>
      );
    case "git":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
          <path
            fillRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
            clipRule="evenodd"
          />
        </svg>
      );
    case "vercel":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 3L22 20H2L12 3z" />
        </svg>
      );
    default:
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 000 18M12 3a14.5 14.5 0 010 18" />
        </svg>
      );
  }
}
