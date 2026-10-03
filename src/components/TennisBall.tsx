// The site's tennis ball: the same drawing as the cursor (--cursor-ball in globals.css),
// cropped to the ball. Decorative; size and spacing come from className.
export default function TennisBall({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="2 2 28 28" className={`shrink-0 ${className}`}>
      <circle cx="16" cy="16" r="13" fill="#d9f04a" stroke="#a3b82a" strokeWidth="1.5" />
      <path
        d="M6.5 7.5C12 11 12 21 6.5 24.5M25.5 7.5C20 11 20 21 25.5 24.5"
        fill="none"
        stroke="#fff"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

// The ball in front of a label, in an items-center flex row. Archivo's capitals sit (within
// 0.01em) in the middle of the line box, so centring on the line centres the ball on the text.
export function LabelBall() {
  return <TennisBall className="size-3.5" />;
}
