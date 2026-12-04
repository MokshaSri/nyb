export type PackId = "doodle" | "watercolour";
export const PACKS: { id: PackId; name: string }[] = [
  { id: "doodle", name: "Doodle" },
  { id: "watercolour", name: "Watercolour" },
];

export type Part = { d: string; kind: "fill" | "line"; tone: 0 | 1 };

const r1 = (n: number) => Math.round(n * 10) / 10;
const pt = (cx: number, cy: number, r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return [r1(cx + r * Math.cos(a)), r1(cy + r * Math.sin(a))] as const;
};

function star(cx: number, cy: number, R: number, r: number, n: number) {
  const pts = Array.from({ length: n * 2 }, (_, i) => pt(cx, cy, i % 2 ? r : R, -90 + (i * 180) / n));
  return "M" + pts.map((p) => p.join(" ")).join("L") + "Z";
}

function rays(cx: number, cy: number, from: number, to: number, n: number) {
  return Array.from({ length: n }, (_, i) => {
    const a = -90 + (i * 360) / n;
    const [x1, y1] = pt(cx, cy, from, a);
    const [x2, y2] = pt(cx, cy, to, a);
    return `M${x1} ${y1}L${x2} ${y2}`;
  }).join("");
}

function circle(cx: number, cy: number, r: number) {
  return `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
}

function snowTicks() {
  return Array.from({ length: 6 }, (_, i) => {
    const a = -90 + i * 60;
    const [bx, by] = pt(32, 32, 17, a);
    const [x1, y1] = pt(bx, by, 7, a - 45);
    const [x2, y2] = pt(bx, by, 7, a + 45);
    return `M${x1} ${y1}L${bx} ${by}L${x2} ${y2}`;
  }).join("");
}

export type MotifId =
  | "star" | "sparkle" | "heart" | "burst" | "coupe" | "hat" | "confetti"
  | "streamer" | "firework" | "leaf" | "balloon" | "gift" | "snowflake";

export const MOTIFS: Record<MotifId, { name: string; parts: Part[] }> = {
  star: { name: "Star", parts: [{ d: star(32, 33, 27, 12, 5), kind: "fill", tone: 0 }] },
  sparkle: {
    name: "Sparkle",
    parts: [
      { d: "M26 8C28 26 36 34 54 36 36 38 28 46 26 62 24 46 16 38 2 36 16 34 24 26 26 8Z", kind: "fill", tone: 0 },
      { d: "M52 6c.5 4 2.5 6 6 6.5-3.5.5-5.5 2.5-6 6-.5-3.5-2.5-5.5-6-6 3.5-.5 5.5-2.5 6-6.5Z", kind: "fill", tone: 1 },
    ],
  },
  heart: { name: "Heart", parts: [{ d: "M32 56C14 44 6 32 6 22a13 13 0 0 1 26-4 13 13 0 0 1 26 4c0 10-8 22-26 34Z", kind: "fill", tone: 0 }] },
  burst: {
    name: "Starburst",
    parts: [
      { d: star(32, 32, 28, 12, 8), kind: "fill", tone: 0 },
      { d: circle(32, 32, 5), kind: "fill", tone: 1 },
    ],
  },
  coupe: {
    name: "Champagne",
    parts: [
      { d: "M12 10h40c0 16-9 26-20 26S12 26 12 10Z", kind: "fill", tone: 0 },
      { d: "M32 36v19M20 57h24", kind: "line", tone: 1 },
      { d: "M26 17h.01M34 23h.01M38 14h.01", kind: "line", tone: 1 },
    ],
  },
  hat: {
    name: "Party hat",
    parts: [
      { d: "M32 10 12 56h40Z", kind: "fill", tone: 0 },
      { d: "M21 38c8 5 14 5 22 0M16 50c11 5 21 5 32 0", kind: "line", tone: 1 },
      { d: circle(32, 9, 5), kind: "fill", tone: 1 },
    ],
  },
  confetti: {
    name: "Confetti",
    parts: [
      { d: "M12 14l7 5M44 8l-2 8M50 30l8 3M10 40l8-3M30 50l-3 8M40 44l7 6", kind: "line", tone: 0 },
      { d: "M24 10h.01M56 18h.01M8 28h.01M34 30h.01M22 28h.01M52 52h.01M18 56h.01", kind: "line", tone: 1 },
      { d: "M28 18l8 3-4 7Z", kind: "fill", tone: 0 },
    ],
  },
  streamer: {
    name: "Streamers",
    parts: [
      { d: "M4 22c6-14 12-14 18 0s12 14 18 0 12-10 20-2", kind: "line", tone: 0 },
      { d: "M4 44c6-14 12-14 18 0s12 14 18 0 12-10 20-2", kind: "line", tone: 1 },
    ],
  },
  firework: {
    name: "Firework",
    parts: [
      { d: rays(32, 32, 10, 26, 8), kind: "line", tone: 0 },
      { d: circle(32, 32, 4), kind: "fill", tone: 1 },
      { d: "M32 3h.01M59 14h.01M5 14h.01M60 50h.01M4 50h.01M32 61h.01", kind: "line", tone: 1 },
    ],
  },
  leaf: {
    name: "Pine sprig",
    parts: [
      { d: "M32 6C50 20 52 40 32 58 12 40 14 20 32 6Z", kind: "fill", tone: 0 },
      { d: "M32 20v38M32 32l-9-7M32 42l-10-8M32 32l9-7M32 42l10-8", kind: "line", tone: 1 },
    ],
  },
  balloon: {
    name: "Balloon",
    parts: [
      { d: "M32 5c12 0 18 10 18 20 0 12-10 20-18 22-8-2-18-10-18-22C14 15 20 5 32 5Z", kind: "fill", tone: 0 },
      { d: "M28 52h8l-4-5Z", kind: "fill", tone: 1 },
      { d: "M32 52c-5 4 5 7 0 11", kind: "line", tone: 1 },
    ],
  },
  gift: {
    name: "Gift",
    parts: [
      { d: "M10 28h44v28H10Z", kind: "fill", tone: 0 },
      { d: "M7 18h50v10H7Z", kind: "fill", tone: 1 },
      { d: "M32 18v38", kind: "line", tone: 1 },
      { d: "M32 18c-12-14-22-2-12 0M32 18c12-14 22-2 12 0", kind: "line", tone: 1 },
    ],
  },
  snowflake: {
    name: "Snowflake",
    parts: [
      { d: rays(32, 32, 0, 27, 6), kind: "line", tone: 0 },
      { d: snowTicks(), kind: "line", tone: 1 },
    ],
  },
};

export const MOTIF_IDS = Object.keys(MOTIFS) as MotifId[];
