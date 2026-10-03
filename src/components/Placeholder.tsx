// Dashed box standing in for media Luke hasn't sent yet.
export default function Placeholder({
  label,
  className = "",
  dark = false,
}: {
  label: string;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-center rounded-2xl border-2 border-dashed p-4 text-center text-sm font-medium ${
        dark ? "border-white/25 bg-ink text-white/70" : "border-white/50 bg-black/10 text-white"
      } ${className}`}
    >
      {label}
    </div>
  );
}
