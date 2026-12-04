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
  stretch?: number; // font-stretch %, for fonts with a width axis
  titleTracking?: number; // letter-spacing for the title only, in em
};

export const FONTS: FontDef[] = [
  { id: "instrument", name: "Instrument Serif", cssVar: "--font-instrument-serif", italicCells: true, scale: 1 },
  { id: "playfair", name: "Playfair Display", cssVar: "--font-playfair", italicCells: true, scale: 0.85 },
  { id: "noto", name: "Noto Serif Ethiopic Condensed", cssVar: "--font-noto-ethiopic", italicCells: false, scale: 1.05, stretch: 75, titleTracking: -0.04 },
  { id: "lora", name: "Lora", cssVar: "--font-lora", italicCells: true, scale: 0.88 },
  { id: "dmserif", name: "DM Serif Display", cssVar: "--font-dm-serif", italicCells: true, scale: 0.9 },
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
    palette: { bg: "#f7efe0", ink: "#3a2a22", title: "#c4572f", cellBg: "#fbf5ea", free: "#e3a72f", accents: ["#c4572f", "#2f5d50", "#9c2f3f", "#b8841f"] },
  },
  {
    id: "sage",
    name: "Sage Garden",
    fontId: "noto",
    palette: { bg: "#c1ddcb", ink: "#3a2438", title: "#b0306a", cellBg: "#d3e8da", free: "#f2d36b", accents: ["#4f9a6a", "#2f7fa8", "#e0457b", "#7a2250"] },
  },
  {
    id: "champagne",
    name: "Champagne Gold",
    fontId: "playfair",
    palette: { bg: "#f6ecd3", ink: "#4a3b1f", title: "#b8862b", cellBg: "#fbf4e2", free: "#e6c36a", accents: ["#b8862b", "#2f6b5e", "#9c3a4a", "#3d4a6b"] },
  },
  {
    id: "blush",
    name: "Blush Party",
    fontId: "lora",
    palette: { bg: "#fde6e4", ink: "#5a2d3c", title: "#d6567a", cellBg: "#fff6f5", free: "#f7b99d", accents: ["#d6567a", "#3f8a8a", "#d2703f", "#7a5a9a"] },
  },
  {
    id: "berry",
    name: "Berry Wine",
    fontId: "playfair",
    palette: { bg: "#f3dbe2", ink: "#4a1730", title: "#9b1d4f", cellBg: "#fbeef2", free: "#e8a9bd", accents: ["#9b1d4f", "#5a2a7a", "#c25a3a", "#2f6f6a"] },
  },
  {
    id: "magic",
    name: "Mid-Century Magic",
    fontId: "dmserif",
    palette: { bg: "#f4ead2", ink: "#2a3b33", title: "#1f5a45", cellBg: "#fbf5e4", free: "#f2c230", accents: ["#1f5a45", "#e8664f", "#2f6fb0", "#c9951a"] },
  },
  {
    id: "greens",
    name: "Greens & Greys",
    fontId: "lora",
    palette: { bg: "#e9ebdc", ink: "#2f3432", title: "#2d5a46", cellBg: "#f5f6ea", free: "#d8dca0", accents: ["#2d5a46", "#2a6f9c", "#6a6f6c", "#8a5a2f"] },
  },
  {
    id: "nature",
    name: "Back to Nature",
    fontId: "noto",
    palette: { bg: "#f1e6d2", ink: "#3b2518", title: "#8a4a28", cellBg: "#faf3e4", free: "#d4a05a", accents: ["#8a4a28", "#c08a1f", "#5f7f5a", "#4a6a7a"] },
  },
  {
    id: "cozy",
    name: "Warm & Cozy",
    fontId: "instrument",
    palette: { bg: "#f6e3c8", ink: "#3d2218", title: "#c4572f", cellBg: "#fcf1de", free: "#f0b93f", accents: ["#c4572f", "#d46a8a", "#b8841f", "#2f7a6f"] },
  },
  {
    id: "calm",
    name: "Cool & Calm",
    fontId: "playfair",
    palette: { bg: "#e3eaf0", ink: "#33404d", title: "#4a6fa0", cellBg: "#f2f6f9", free: "#d8cdea", accents: ["#4a6fa0", "#7d63a8", "#6f9482", "#33404d"] },
  },
];

export function getPreset(id: string): Preset {
  return PRESETS.find((p) => p.id === id) ?? PRESETS[0];
}

export const HEX = /^#[0-9a-fA-F]{6}$/;
