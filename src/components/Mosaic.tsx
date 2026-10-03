// A shard mosaic: a jittered grid of irregular quads (some split into two triangles),
// each given a faint light or dark tint. Drawn over whatever colour sits underneath,
// so the same component gives shades of green on the run-off and shades of blue on the court.
// Seeded, so server and client render identical shapes.

const TINTS = [
  { fill: "#000", opacity: 0.1 },
  { fill: "#fff", opacity: 0.05 },
  { fill: "#000", opacity: 0.2 },
  { fill: "#fff", opacity: 0.09 },
  null, // untinted
];

function seededRandom(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashSeed(text: string) {
  let h = 2166136261;
  for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}

type Pt = [number, number];

export default function Mosaic({
  cols,
  rows,
  seed,
  className = "",
}: {
  cols: number;
  rows: number;
  seed: number;
  className?: string;
}) {
  const rand = seededRandom(seed);

  // Outer border vertices only slide along the border, so the overall shape stays a rectangle
  const grid: Pt[][] = [];
  for (let r = 0; r <= rows; r++) {
    const row: Pt[] = [];
    for (let c = 0; c <= cols; c++) {
      let x = (c / cols) * 100;
      let y = (r / rows) * 100;
      const jx = (rand() - 0.5) * 0.7 * (100 / cols);
      const jy = (rand() - 0.5) * 0.7 * (100 / rows);
      if (c > 0 && c < cols) x += jx;
      if (r > 0 && r < rows) y += jy;
      row.push([x, y]);
    }
    grid.push(row);
  }

  // Pick tints so neighbouring pieces don't match
  const above: number[] = new Array(cols).fill(-1);
  let last = -1;
  const pick = (avoid: number[]) => {
    let t: number;
    do t = Math.floor(rand() * TINTS.length);
    while (avoid.includes(t));
    return t;
  };

  const shapes: { points: string; tint: (typeof TINTS)[number] }[] = [];
  const fmt = (pts: Pt[]) => pts.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(" ");

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const tl = grid[r][c], tr = grid[r][c + 1], br = grid[r + 1][c + 1], bl = grid[r + 1][c];
      if (rand() < 0.3) {
        const flip = rand() < 0.5;
        const [a, b] = flip
          ? [[tl, tr, bl], [tr, br, bl]]
          : [[tl, tr, br], [tl, br, bl]];
        const t1 = pick([last, above[c]]);
        const t2 = pick([t1]);
        shapes.push({ points: fmt(a), tint: TINTS[t1] }, { points: fmt(b), tint: TINTS[t2] });
        above[c] = t2;
        last = t2;
      } else {
        const t = pick([last, above[c]]);
        shapes.push({ points: fmt([tl, tr, br, bl]), tint: TINTS[t] });
        above[c] = t;
        last = t;
      }
    }
  }

  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-0 size-full ${className}`}
    >
      {shapes.map((s, i) =>
        s.tint ? <polygon key={i} points={s.points} fill={s.tint.fill} fillOpacity={s.tint.opacity} /> : null,
      )}
    </svg>
  );
}
