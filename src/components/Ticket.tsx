import type { ReactNode } from "react";

// A Grand Slam match ticket printed on cream letter paper, notched and perforated where the stub tears off
const PAPER = [
  "radial-gradient(120% 90% at 20% 0%, rgb(255 255 255 / 0.55), transparent 60%)",
  "linear-gradient(170deg, #fbf6e9, #f1e8d2)",
].join(", ");

// Barcode-style strip for the stub: bars of varying width
const BARCODE = "repeating-linear-gradient(90deg, #14110e 0 2px, transparent 2px 4px, #14110e 4px 5px, transparent 5px 8px, #14110e 8px 11px, transparent 11px 13px)";

const DETAILS = [
  ["Court", "Centre"],
  ["Session", "1 hr"],
  ["Seat", "Open"],
];

export default function Ticket({ children, stub }: { children: ReactNode; stub: ReactNode }) {
  return (
    <div className="drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)]">
      <div
        className="ticket-notches grid grid-rows-[1fr_5rem] text-[#14110e] md:grid-cols-[1fr_13rem] md:grid-rows-1"
        style={{ backgroundImage: PAPER }}
      >
        <div className="relative p-5 sm:p-7">
          {/* Printed inner frame, like the border on a match ticket */}
          <div aria-hidden className="pointer-events-none absolute inset-2 border border-[#14110e]/35">
            <div className="absolute inset-0.5 border border-[#1f5a3a]/50" />
          </div>
          <div className="relative">
            <div className="mb-5 flex items-end justify-between gap-4 border-b-2 border-double border-[#14110e]/45 pb-3">
              <p className="font-display text-xs font-bold uppercase tracking-[0.22em]">
                Centre Court · Admit One
              </p>
              <p className="hidden font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#1f5a3a] sm:block">
                Hit with Luke
              </p>
            </div>
            {children}
            <dl className="mt-6 grid grid-cols-3 gap-2 border-t border-[#14110e]/30 pt-3 text-center">
              {DETAILS.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-[#14110e]/70">{k}</dt>
                  <dd className="font-display text-sm font-bold uppercase text-[#2a64a8]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="relative flex flex-col justify-center gap-3 border-t-2 border-dashed border-[#14110e]/50 bg-[#14110e]/[0.06] px-5 py-3 md:border-l-2 md:border-t-0 md:py-5">
          <p className="hidden text-center font-display text-[0.625rem] font-bold uppercase tracking-[0.25em] text-[#14110e]/70 md:block">
            Admit One · No. 0001
          </p>
          {stub}
          <div aria-hidden className="hidden h-9 md:block" style={{ backgroundImage: BARCODE }} />
        </div>
      </div>
    </div>
  );
}
