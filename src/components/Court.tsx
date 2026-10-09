import type { ReactNode } from "react";
import Mosaic, { hashSeed } from "@/components/Mosaic";

// The page background is one vertical tennis court. Each zone draws the
// markings for its own slice, so lines stay aligned whatever the content height.
// Alleys are 12.5% of the doubles width (true to a real court) on large screens,
// narrowed on small screens so the singles lines stay clear of the text.
// Vertically each zone simply stretches to fit its section.

const COURT_BOX =
  "absolute inset-y-0 left-1/2 w-[calc(100%-1.5rem)] max-w-[90rem] -translate-x-1/2";
const V_LINE = "absolute inset-y-0 w-[var(--court-line)] bg-white";
const H_LINE = "absolute h-[var(--court-line)] bg-white";
// Text can cross the centre line on narrow screens, so it's softened there
const CENTER_LINE = `${V_LINE} left-1/2 -translate-x-1/2 opacity-40 lg:opacity-100`;

type CrossLine = "baseline" | "service";

function CrossMarking({ kind, edge }: { kind: CrossLine; edge: "top" | "bottom" }) {
  const pos = edge === "top" ? "top-0" : "bottom-0";
  return (
    <>
      <div
        className={`${H_LINE} ${pos} ${kind === "baseline" ? "inset-x-0" : "inset-x-[8%] lg:inset-x-[12.5%]"}`}
      />
      {kind === "baseline" && (
        // Centre mark, pointing into the court
        <div className={`${pos} absolute left-1/2 h-4 w-[var(--court-line)] -translate-x-1/2 bg-white sm:h-6`} />
      )}
    </>
  );
}

function Sidelines({ seed, rows = 2 }: { seed: number; rows?: number }) {
  return (
    <>
      {/* Playing surface between the doubles sidelines, with its own mosaic of blue shades.
          Each zone has its own pattern; zone edges are court lines or the net, so seams read as part of the court. */}
      <div className="absolute inset-0 bg-court-in bg-(image:--grain)">
        <Mosaic cols={3} rows={rows} seed={seed} />
      </div>
      <div className={`${V_LINE} left-0`} />
      <div className={`${V_LINE} right-0`} />
      <div className={`${V_LINE} left-[8%] lg:left-[12.5%]`} />
      <div className={`${V_LINE} right-[8%] lg:right-[12.5%]`} />
    </>
  );
}

export function CourtZone({
  id,
  sidelines = false,
  centerLine = false,
  top,
  bottom,
  className = "py-20 lg:py-28",
  contentClassName = "px-[11%] lg:px-[calc(var(--u)*14.5)]",
  children,
}: {
  id?: string;
  sidelines?: boolean;
  centerLine?: boolean;
  top?: CrossLine;
  bottom?: CrossLine;
  className?: string;
  /** Horizontal inset of the content; the default keeps it inside the singles lines */
  contentClassName?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`relative ${className}`}>
      <div aria-hidden className={`pointer-events-none ${COURT_BOX}`}>
        {sidelines && <Sidelines seed={hashSeed(id ?? "zone")} />}
        {centerLine && <div className={CENTER_LINE} />}
        {top && <CrossMarking kind={top} edge="top" />}
        {bottom && <CrossMarking kind={bottom} edge="bottom" />}
      </div>
      <div className={`relative z-10 mx-auto w-[calc(100%-1.5rem)] max-w-[90rem] text-white ${contentClassName}`}>
        {children}
      </div>
    </section>
  );
}

export function Net() {
  return (
    <div aria-hidden className="relative h-24 sm:h-32">
      <div className={COURT_BOX}>
        <Sidelines seed={7} rows={1} />
        <div className={CENTER_LINE} />
        {/* Net runs past the doubles sidelines out to the posts */}
        <div className="absolute inset-x-[-0.5rem] top-1/2 h-4 -translate-y-1/2 sm:inset-x-[-4%] sm:h-5">
          <div className="absolute inset-0 bg-court-dark bg-[repeating-linear-gradient(45deg,transparent_0_5px,rgba(0,0,0,0.35)_5px_6px),repeating-linear-gradient(-45deg,transparent_0_5px,rgba(0,0,0,0.35)_5px_6px)] shadow-[0_6px_14px_rgba(0,0,0,0.25)]" />
          <div className="absolute inset-x-0 top-0 h-1 bg-white" />
          <div className="absolute -left-1 top-1/2 size-4 -translate-y-1/2 rounded-full bg-ink ring-2 ring-white/70 sm:size-5" />
          <div className="absolute -right-1 top-1/2 size-4 -translate-y-1/2 rounded-full bg-ink ring-2 ring-white/70 sm:size-5" />
        </div>
      </div>
    </div>
  );
}
