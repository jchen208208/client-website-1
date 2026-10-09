import Image from "next/image";
import type { ReactNode } from "react";
import { credit, navLinks, site } from "@/lib/site";
import logoMark from "../../assets/logo-mark.svg";

const mailto = `mailto:${site.email}`;

// Icons from Lucide (ISC licence), drawn in the current text colour
const socials = [
  {
    href: site.instagram,
    label: "Instagram",
    icon: (
      <>
        <rect width="20" height="20" x="2" y="2" rx="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <path d="M17.5 6.5h.01" />
      </>
    ),
  },
  {
    href: site.linkedin,
    label: "LinkedIn",
    icon: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
  {
    href: mailto,
    label: "Email",
    icon: (
      <>
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </>
    ),
  },
];

const profiles = [
  { href: site.utr, label: "UTR Profile" },
  { href: site.itf, label: "ITF Profile" },
  { href: site.linkedin, label: "LinkedIn" },
];

const linkClass = "text-white/90 transition hover:text-ball";

// Opens in a new tab, with a small ↗ to say so
function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`group inline-flex items-center gap-1 ${linkClass}`}>
      {children}
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-3.5 opacity-60 transition group-hover:translate-x-px group-hover:-translate-y-px group-hover:opacity-100"
      >
        <path d="M7 17 17 7M8 7h9v9" />
      </svg>
    </a>
  );
}

function Column({ title, className = "", children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/65">{title}</h3>
      <ul className="mt-3 space-y-2 text-sm">{children}</ul>
    </div>
  );
}

// In the run-off past the far baseline: Luke's links and contact details, with the site credit
// kept to small print on the very last line.
export default function Footer() {
  return (
    <footer className="relative z-10 pb-6 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/30 py-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)_auto]">
          <div className="col-span-2 lg:col-span-1">
            <a href="#top" className="inline-flex items-center gap-2.5">
              <Image src={logoMark} alt="" className="h-9 w-auto brightness-0 invert" />
              <span className="font-display text-base font-bold uppercase">{site.name}</span>
            </a>
            <p className="mt-3 max-w-xs text-sm text-white/80">
              High-intensity hitting sessions with Luke Adrian, a varsity college player and Tennis Canada
              certified coach.
            </p>
            <div className="mt-4 flex gap-2">
              {socials.map((s) => {
                const external = s.href.startsWith("http");
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                    className="grid size-11 place-items-center rounded-full border border-white/45 bg-white/10 transition hover:bg-white/20 hover:text-ball"
                  >
                    <svg
                      aria-hidden
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-5"
                    >
                      {s.icon}
                    </svg>
                  </a>
                );
              })}
            </div>
          </div>

          <Column title="Explore">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
          </Column>

          <Column title="Player Profiles">
            {profiles.map((p) => (
              <li key={p.label}>
                <ExternalLink href={p.href}>{p.label}</ExternalLink>
              </li>
            ))}
          </Column>

          <Column title="Contact" className="col-span-2 lg:col-span-1">
            <li>
              <a href={mailto} className={`${linkClass} [overflow-wrap:anywhere]`}>
                {site.email}
              </a>
            </li>
            <li>
              <ExternalLink href={site.instagram}>{site.instagramHandle}</ExternalLink>
            </li>
          </Column>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 border-t border-white/30 pt-5 text-sm sm:flex-row">
          <p className="text-white/85">
            © {new Date().getFullYear()} {site.name}
          </p>
          {/* Small and muted so it doesn't compete with Luke's own details */}
          <p className="text-xs text-white/55">
            Website by{" "}
            <a
              href={credit.href}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 transition hover:text-white hover:underline"
            >
              {credit.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
