import type { ReactNode } from "react";

function Arrow({ className = "" }: { className?: string }) {
  return (
    <span className={`grid size-11 place-items-center rounded-full ${className}`}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </span>
  );
}

// White pill with a court-blue arrow badge, as in the UI reference ("Join Now").
export default function PillLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-4 rounded-full bg-white py-1.5 pl-7 pr-1.5 text-base text-ink transition hover:shadow-lg sm:text-lg"
    >
      {children}
      <Arrow className="bg-court-in text-white transition group-hover:translate-x-0.5" />
    </a>
  );
}
