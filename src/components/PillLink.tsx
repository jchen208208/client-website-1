import type { ReactNode } from "react";

function Arrow({ className = "" }: { className?: string }) {
  return (
    <span className={`grid size-8 place-items-center rounded-full ${className}`}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </span>
  );
}

// Pill button with a round arrow badge, as in the UI reference ("Join Now").
export default function PillLink({
  href,
  children,
  variant = "navy",
}: {
  href: string;
  children: ReactNode;
  variant?: "navy" | "light";
}) {
  const styles =
    variant === "navy"
      ? { pill: "bg-navy text-white", arrow: "bg-white text-navy" }
      : { pill: "bg-white text-ink", arrow: "bg-navy text-white" };

  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-3 rounded-full py-1.5 pl-5 pr-1.5 text-sm font-medium transition hover:shadow-lg ${styles.pill}`}
    >
      {children}
      <Arrow className={`transition group-hover:translate-x-0.5 ${styles.arrow}`} />
    </a>
  );
}
