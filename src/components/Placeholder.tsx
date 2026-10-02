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
      className={`flex items-center justify-center rounded-xl border-2 border-dashed p-4 text-center text-sm font-medium ${
        dark ? "border-white/30 text-white/60" : "border-line bg-white text-muted"
      } ${className}`}
    >
      {label}
    </div>
  );
}
