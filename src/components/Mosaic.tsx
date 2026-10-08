// A shard mosaic: a jittered grid of irregular quads (some split into two triangles),
// each given a faint light or dark tint. Drawn over whatever colour sits underneath,
// so the same component gives shades of green on the run-off and shades of blue on the court.
// Seeded, so server and client render identical shapes.

type Tint = { fill: string; opacity: number } | null;

const TINTS: Tint[] = [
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

// Shapes in a 100×100 box (stretched to fit whatever they cover)
function mosaicShapes(cols: number, rows: number, seed: number, tints: Tint[]) {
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
    do t = Math.floor(rand() * tints.length);
    while (avoid.includes(t));
    return t;
  };

  const shapes: { points: string; tint: Tint }[] = [];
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
        shapes.push({ points: fmt(a), tint: tints[t1] }, { points: fmt(b), tint: tints[t2] });
        above[c] = t2;
        last = t2;
      } else {
        const t = pick([last, above[c]]);
        shapes.push({ points: fmt([tl, tr, br, bl]), tint: tints[t] });
        above[c] = t;
        last = t;
      }
    }
  }

  return shapes;
}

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
  const shapes = mosaicShapes(cols, rows, seed, TINTS);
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

// White with shards of one colour at varying strengths, for filling text (background-clip: text).
// Tennis-ball yellow (--color-ball) unless another colour is given.
const shardTints = (fill: string): Tint[] => [
  { fill, opacity: 1 },
  { fill, opacity: 0.35 },
  { fill, opacity: 0.7 },
  { fill, opacity: 0.15 },
  null, // pure white
];

// The same mosaic as a CSS background-image value (stretched with background-size: 100% 100%)
export function ballMosaicImage(cols: number, rows: number, seed: number, fill = "#d9f04a") {
  const polygons = mosaicShapes(cols, rows, seed, shardTints(fill))
    .map((s) =>
      s.tint ? `<polygon points='${s.points}' fill='${s.tint.fill}' fill-opacity='${s.tint.opacity}'/>` : "",
    )
    .join("");
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'><rect width='100' height='100' fill='#fff'/>${polygons}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

// A mosaic of opaque shards in the given shades, as a CSS background-image value
export function shadeMosaicImage(cols: number, rows: number, seed: number, shades: string[]) {
  const polygons = mosaicShapes(cols, rows, seed, shades.map((fill) => ({ fill, opacity: 1 })))
    .map((s) => (s.tint ? `<polygon points='${s.points}' fill='${s.tint.fill}'/>` : ""))
    .join("");
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'><rect width='100' height='100' fill='${shades[0]}'/>${polygons}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

// Wimbledon-green shades for enamel-like mosaics (scoreboard tiles, booking ticket)
export const GREEN_SHADES = ["#164a2e", "#1f5a3a", "#256b44", "#123f27", "#1b5236"];
