import { MOTIF_IDS, type MotifId, type PackId } from "@/lib/motifs";
import { FONTS, HEX, PRESETS, getPreset, type Palette } from "@/lib/themes";

export const MAX_GRID = 5;
export const CELL_COUNT = MAX_GRID * MAX_GRID; // cells are always stored for the biggest grid so switching sizes loses nothing
export const SIZES = [4, 5] as const;
export type Size = (typeof SIZES)[number];
/** Index of the free centre square, or -1 when the grid has no single centre (4x4). */
export const centerOf = (size: number) => (size % 2 === 1 ? Math.floor((size * size) / 2) : -1);
export const MAX_CELL_CHARS = 60;
export const THEME_LINES = 3;
export const CARD_W = 1000; // design width in px; the card is scaled to fit the screen
export const STORAGE_KEY = "nyb:card";

export type Cell = { text: string };

export type Sticker = {
  id: string;
  motif: MotifId;
  pack: PackId;
  tone: number; // accent index for the main colour
  x: number; // centre, in card px
  y: number;
  size: number;
  rot: number; // degrees
};

export type Design = { presetId: string; fontId: string; palette: Palette };

export type Card = {
  v: 2;
  title: string;
  size: Size;
  freeSpace: boolean;
  freeSpaceText: string;
  cells: Cell[]; // always CELL_COUNT long
  showThemes: boolean;
  themesHeading: string;
  themes: string[]; // always THEME_LINES long
  design: Design;
  stickers: Sticker[];
};

export function createCard(): Card {
  const preset = PRESETS[0];
  return {
    v: 2,
    title: "My 2027 Bingo",
    size: 5,
    freeSpace: false,
    freeSpaceText: "FREE",
    cells: Array.from({ length: CELL_COUNT }, () => ({ text: "" })),
    showThemes: true,
    themesHeading: "Main Themes 2027",
    themes: Array.from({ length: THEME_LINES }, () => ""),
    design: { presetId: preset.id, fontId: preset.fontId, palette: { ...preset.palette, accents: [...preset.palette.accents] as Palette["accents"] } },
    stickers: [],
  };
}

const str = (v: unknown, fallback: string, max = 200) => (typeof v === "string" ? v.slice(0, max) : fallback);
const num = (v: unknown, fallback: number, min: number, max: number) =>
  typeof v === "number" && Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback;
const hex = (v: unknown, fallback: string) => (typeof v === "string" && HEX.test(v) ? v : fallback);

/** Parse stored JSON defensively (v1 and v2); return null if unusable. */
export function parseCard(raw: string | null): Card | null {
  if (!raw) return null;
  try {
    const d = JSON.parse(raw) as Record<string, unknown>;
    if ((d.v !== 1 && d.v !== 2) || !Array.isArray(d.cells)) return null;
    const base = createCard();
    const preset = getPreset(str((d.design as Record<string, unknown>)?.presetId, base.design.presetId));
    const dd = (d.design ?? {}) as Record<string, unknown>;
    const pal = (dd.palette ?? {}) as Record<string, unknown>;
    const accents = Array.isArray(pal.accents) ? pal.accents : [];
    const fontId = FONTS.some((f) => f.id === dd.fontId) ? (dd.fontId as string) : preset.fontId;

    const cells = base.cells.map((_, i) => {
      const c = (d.cells as Array<Record<string, unknown>>)[i] ?? {};
      return { text: str(c.text, "", MAX_CELL_CHARS) };
    });

    const themes = Array.isArray(d.themes) ? d.themes : [];
    const stickers = (Array.isArray(d.stickers) ? d.stickers : []).flatMap((s: Record<string, unknown>) =>
      MOTIF_IDS.includes(s?.motif as MotifId) && (s.pack === "doodle" || s.pack === "watercolour")
        ? [{
            id: str(s.id, crypto.randomUUID(), 64),
            motif: s.motif as MotifId,
            pack: s.pack as PackId,
            tone: Math.floor(num(s.tone, 0, 0, 3)),
            x: num(s.x, 100, -200, CARD_W + 200),
            y: num(s.y, 100, -200, 3000),
            size: num(s.size, 120, 40, 400),
            rot: num(s.rot, 0, -360, 360),
          }]
        : [],
    );

    return {
      v: 2,
      title: str(d.title, base.title, 40),
      size: d.size === 4 ? 4 : 5,
      freeSpace: d.freeSpace === true,
      freeSpaceText: str(d.freeSpaceText, base.freeSpaceText, 12),
      cells,
      showThemes: d.showThemes !== false,
      themesHeading: str(d.themesHeading, base.themesHeading, 40),
      themes: base.themes.map((_, i) => str(themes[i], "", 70)),
      design: {
        presetId: preset.id,
        fontId,
        palette: {
          bg: hex(pal.bg, preset.palette.bg),
          ink: hex(pal.ink, preset.palette.ink),
          title: hex(pal.title, preset.palette.title),
          cellBg: hex(pal.cellBg, preset.palette.cellBg),
          free: hex(pal.free, preset.palette.free),
          accents: preset.palette.accents.map((a, i) => hex(accents[i], a)) as Palette["accents"],
        },
      },
      stickers,
    };
  } catch {
    return null;
  }
}

export function loadCard(): Card | null {
  try {
    return parseCard(localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

export function saveCard(card: Card): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(card));
  } catch {
    // storage full or unavailable (private mode): editing still works, just not persisted
  }
}
