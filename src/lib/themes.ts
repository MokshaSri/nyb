export type Palette = {
  bg: string; // card background
  ink: string; // grid lines, free-square text, theme heading
  title: string;
  cellBg: string;
  free: string; // free-square background
  accents: [string, string, string, string]; // cycling text colours
};

export type FontDef = {
  id: string;
  name: string;
  cssVar: string;
  italicCells: boolean;
  scale: number; // size correction so fonts look equally big
};

export const FONTS: FontDef[] = [
  { id: "instrument", name: "Instrument Serif", cssVar: "--font-instrument-serif", italicCells: true, scale: 1 },
  { id: "playfair", name: "Playfair Display", cssVar: "--font-playfair", italicCells: true, scale: 0.85 },
  { id: "caveat", name: "Caveat", cssVar: "--font-caveat", italicCells: false, scale: 1.3 },
  { id: "patrick", name: "Patrick Hand", cssVar: "--font-patrick", italicCells: false, scale: 1.05 },
  { id: "fredoka", name: "Fredoka", cssVar: "--font-fredoka", italicCells: false, scale: 0.9 },
  { id: "gloria", name: "Gloria Hallelujah", cssVar: "--font-gloria", italicCells: false, scale: 0.8 },
];

export function getFont(id: string): FontDef {
  return FONTS.find((f) => f.id === id) ?? FONTS[0];
}

export type Preset = { id: string; name: string; fontId: string; palette: Palette };

export const PRESETS: Preset[] = [
  {
    id: "hearth",
    name: "Hearth",
    fontId: "instrument",
    palette: { bg: "#f7efe0", ink: "#3a2a22", title: "#c4572f", cellBg: "#fbf5ea", free: "#e3a72f", accents: ["#c4572f", "#2f5d50", "#9c2f3f", "#3a2a22"] },
  },
  {
    id: "sage",
    name: "Sage Garden",
    fontId: "caveat",
    palette: { bg: "#c1ddcb", ink: "#3a2438", title: "#b0306a", cellBg: "#d3e8da", free: "#f2d36b", accents: ["#4f9a6a", "#2f7fa8", "#e0457b", "#7a2250"] },
  },
  {
    id: "confetti",
    name: "Confetti Pop",
    fontId: "fredoka",
    palette: { bg: "#fff4e8", ink: "#2b2350", title: "#ff4f7b", cellBg: "#ffffff", free: "#ffd166", accents: ["#ff4f7b", "#3b82f6", "#f08a00", "#7c4dff"] },
  },
  {
    id: "midnight",
    name: "Midnight Sparkle",
    fontId: "playfair",
    palette: { bg: "#1c1b3a", ink: "#f3e9d2", title: "#f5c451", cellBg: "#26264d", free: "#3d3a78", accents: ["#f5c451", "#9ad1ff", "#ff9ec4", "#c3b5ff"] },
  },
  {
    id: "champagne",
    name: "Champagne Gold",
    fontId: "playfair",
    palette: { bg: "#f6ecd3", ink: "#4a3b1f", title: "#b8862b", cellBg: "#fbf4e2", free: "#e6c36a", accents: ["#b8862b", "#6b5a3a", "#8c6a2a", "#4a3b1f"] },
  },
  {
    id: "blush",
    name: "Blush Party",
    fontId: "patrick",
    palette: { bg: "#fde6e4", ink: "#5a2d3c", title: "#d6567a", cellBg: "#fff6f5", free: "#f7b99d", accents: ["#d6567a", "#8e4a6b", "#d2703f", "#5a2d3c"] },
  },
];

export function getPreset(id: string): Preset {
  return PRESETS.find((p) => p.id === id) ?? PRESETS[0];
}

export const HEX = /^#[0-9a-fA-F]{6}$/;
