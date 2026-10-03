export default function SectionHeading({
  eyebrow,
  title,
  className = "",
}: {
  eyebrow: string;
  title: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em]">
        <span aria-hidden className="size-2.5 rounded-full bg-ball" />
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight sm:text-6xl">
        {title}
      </h2>
    </div>
  );
}
