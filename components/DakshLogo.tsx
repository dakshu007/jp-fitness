/** Dakshesh developer mark (client-supplied logo). */
export default function DakshLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="daksh-bg" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#2E6FD6" />
          <stop offset="1" stopColor="#0E2C6B" />
        </linearGradient>
        <linearGradient id="daksh-ice" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#BFE9FF" />
          <stop offset="1" stopColor="#5AA8EC" />
        </linearGradient>
        <linearGradient id="daksh-snow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#DCEFFF" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="100" height="100" rx="26" fill="url(#daksh-bg)" />
      <path
        fillRule="evenodd"
        fill="url(#daksh-ice)"
        d="M28 30 H50 C71 30 82 41 82 55 C82 69 71 80 50 80 H28 Z M43 44 H50 C60 44 64.5 49 64.5 55 C64.5 61 60 66 50 66 H43 Z"
      />
      <path fill="url(#daksh-snow)" d="M30 30 L37 30 L33.5 41 Z" />
      <path fill="url(#daksh-snow)" d="M45 30 L52 30 L48.5 43 Z" />
      <path fill="url(#daksh-snow)" d="M60 31 L66 31 L63 39 Z" />
      <g fill="url(#daksh-snow)">
        <rect x="24" y="24" width="52" height="10" rx="5" />
        <circle cx="31" cy="26" r="7" />
        <circle cx="43" cy="22" r="9" />
        <circle cx="56" cy="24" r="8" />
        <circle cx="68" cy="27" r="6" />
      </g>
      <g fill="#EAF6FF">
        <path d="M80 18 L81.4 21.6 L85 23 L81.4 24.4 L80 28 L78.6 24.4 L75 23 L78.6 21.6 Z" />
        <path d="M20 64 L21 66.6 L23.6 67.6 L21 68.6 L20 71.2 L19 68.6 L16.4 67.6 L19 66.6 Z" />
      </g>
    </svg>
  );
}
