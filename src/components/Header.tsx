"use client";

import Image from "next/image";
import { useState } from "react";
import { navLinks, site } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const links = navLinks.filter((l) => l.href !== "#book");

  return (
    <header className="fixed inset-x-3 top-3 z-50 mx-auto max-w-6xl rounded-2xl bg-white/95 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.35)] backdrop-blur">
      <div className="flex h-16 items-center justify-between gap-4 pl-5 pr-2.5">
        <a href="#top" className="flex shrink-0 items-center gap-2.5" onClick={() => setOpen(false)}>
          {/* TODO: swap for Luke's final logo file */}
          <Image src="/logo-placeholder.svg" alt="" width={32} height={32} priority />
          <span className="font-display text-lg font-bold uppercase tracking-tight">
            {site.name}
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition hover:text-navy"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <a
            href="#book"
            className="hidden rounded-full bg-navy px-6 py-3 text-sm font-medium text-white transition hover:brightness-125 sm:block"
          >
            Book a Hit
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line px-5 pb-3 lg:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-line py-3 font-medium last:border-0"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
