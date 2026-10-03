import Mosaic from "@/components/Mosaic";

// Shades of green across the whole page. It sits beneath the court, whose opaque blue fill
// covers it, so it only shows on the run-off ("out") — and its pieces are independent of the
// blue court's own mosaic (see Sidelines in Court.tsx).
export default function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <Mosaic cols={4} rows={8} seed={20} />
    </div>
  );
}
