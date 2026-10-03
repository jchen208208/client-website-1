import { LabelBall } from "@/components/TennisBall";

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
      <p className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em]">
        <LabelBall />
        {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-3xl font-bold uppercase leading-none sm:text-5xl">
        {title}
      </h2>
    </div>
  );
}
