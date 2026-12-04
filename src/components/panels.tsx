"use client";

import StickerArt from "@/components/StickerArt";
import { SIZES, THEME_LINES, centerOf, type Size, type Card, type Sticker } from "@/lib/card";
import { MOTIF_IDS, MOTIFS, PACKS, type MotifId, type PackId } from "@/lib/motifs";
import { FONTS, PRESETS } from "@/lib/themes";

const field = "rounded-lg border-2 border-foreground/70 bg-white/60 px-3 py-1.5 text-sm outline-none focus-visible:border-terracotta";
const chip = (on: boolean) =>
  `rounded-xl border-2 px-3 py-2 text-left text-sm font-bold transition ${on ? "border-foreground bg-blush" : "border-foreground/30 hover:border-foreground/70"}`;

function Label({ children }: { children: React.ReactNode }) {
  return <h3 className="mb-2 mt-5 text-xs font-bold uppercase tracking-[0.2em] text-foreground/60 first:mt-0">{children}</h3>;
}

/* ---------- Design ---------- */

type DesignProps = {
  card: Card;
  onPreset: (id: string) => void;
  onFont: (id: string) => void;
};

export function DesignPanel({ card, onPreset, onFont }: DesignProps) {
  return (
    <div>
      <Label>Colour theme</Label>
      <div className="grid grid-cols-2 gap-2">
        {PRESETS.map((pr) => (
          <button key={pr.id} type="button" aria-label={`${pr.name} colours`} aria-pressed={card.design.presetId === pr.id} className={chip(card.design.presetId === pr.id) + " !p-2"} onClick={() => onPreset(pr.id)}>
            <span className="flex overflow-hidden rounded-md border border-foreground/30">
              {pr.palette.accents.map((c, i) => (
                <span key={i} className="h-7 flex-1" style={{ background: c }} />
              ))}
            </span>
          </button>
        ))}
      </div>

      <Label>Font</Label>
      <div className="grid gap-1.5">
        {FONTS.map((f) => (
          <button key={f.id} type="button" className={chip(card.design.fontId === f.id)} style={{ fontFamily: `var(${f.cssVar})`, fontWeight: 400, fontStretch: f.stretch ? `${f.stretch}%` : undefined }} onClick={() => onFont(f.id)}>
            <span className="text-lg">{f.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- Stickers ---------- */

type StickerProps = {
  card: Card;
  pack: PackId;
  selected: Sticker | null;
  onPack: (p: PackId) => void;
  onAdd: (m: MotifId) => void;
  onChange: (id: string, patch: Partial<Sticker>) => void;
  onFront: (id: string) => void;
  onDelete: (id: string) => void;
};

export function StickerPanel({ card, pack, selected, onPack, onAdd, onChange, onFront, onDelete }: StickerProps) {
  const { accents } = card.design.palette;
  return (
    <div>
      <Label>Style</Label>
      <div className="flex gap-2">
        {PACKS.map((p) => (
          <button key={p.id} type="button" className={chip(pack === p.id) + " flex-1 text-center"} onClick={() => onPack(p.id)}>
            {p.name}
          </button>
        ))}
      </div>

      <Label>Add a sticker</Label>
      <div className="grid grid-cols-4 gap-2">
        {MOTIF_IDS.map((m) => (
          <button
            key={m}
            type="button"
            aria-label={`Add ${MOTIFS[m].name}`}
            title={MOTIFS[m].name}
            onClick={() => onAdd(m)}
            className="flex aspect-square items-center justify-center rounded-xl border-2 border-foreground/30 p-1 transition hover:border-foreground/70 hover:bg-blush/60"
            style={{ background: card.design.palette.bg }}
          >
            <StickerArt motif={m} pack={pack} c0={accents[0]} c1={accents[1]} size={44} />
          </button>
        ))}
      </div>

      <Label>Selected sticker</Label>
      {selected ? (
        <div className="grid gap-3 text-sm">
          <label className="grid gap-1 font-bold">
            Size
            <input type="range" min={48} max={320} value={selected.size} onChange={(e) => onChange(selected.id, { size: +e.target.value })} className="accent-pine" />
          </label>
          <label className="grid gap-1 font-bold">
            Rotate
            <input type="range" min={-180} max={180} value={selected.rot} onChange={(e) => onChange(selected.id, { rot: +e.target.value })} className="accent-pine" />
          </label>
          <div className="flex items-center gap-2">
            <span className="font-bold">Colour</span>
            {accents.map((c, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Colour ${i + 1}`}
                onClick={() => onChange(selected.id, { tone: i })}
                className={`size-7 rounded-full border-2 ${selected.tone === i ? "border-foreground ring-2 ring-foreground/40" : "border-foreground/30"}`}
                style={{ background: c }}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button type="button" className={chip(false) + " flex-1 text-center"} onClick={() => onFront(selected.id)}>
              Bring to front
            </button>
            <button type="button" className={chip(false) + " flex-1 text-center text-cranberry"} onClick={() => onDelete(selected.id)}>
              Delete
            </button>
          </div>
        </div>
      ) : (
        <p className="text-sm text-foreground/60">Click a sticker on the card to resize, recolour or delete it. Drag to move. Delete key removes it too.</p>
      )}
    </div>
  );
}

/* ---------- Details ---------- */

type DetailsProps = {
  card: Card;
  onTitle: (v: string) => void;
  onShowThemes: (on: boolean) => void;
  onThemesHeading: (v: string) => void;
  onTheme: (i: number, v: string) => void;
  onSize: (s: Size) => void;
  onFree: (on: boolean) => void;
  onReset: () => void;
};

export function DetailsPanel({ card, onTitle, onShowThemes, onThemesHeading, onTheme, onSize, onFree, onReset }: DetailsProps) {
  return (
    <div>
      <Label>Title</Label>
      <input className={field + " w-full"} value={card.title} maxLength={40} onChange={(e) => onTitle(e.target.value)} />

      <Label>Main themes</Label>
      <label className="mb-3 flex cursor-pointer items-center gap-2 text-sm font-bold">
        <input type="checkbox" checked={card.showThemes} onChange={(e) => onShowThemes(e.target.checked)} className="size-4 accent-pine" />
        Show main themes (up to {THEME_LINES})
      </label>
      {card.showThemes && (
        <>
          <input aria-label="Themes heading" className={field + " mb-2 w-full"} value={card.themesHeading} maxLength={40} onChange={(e) => onThemesHeading(e.target.value)} />
          {Array.from({ length: THEME_LINES }, (_, i) => (
            <input key={i} className={field + " mb-2 w-full"} placeholder={`Theme ${i + 1}`} value={card.themes[i]} maxLength={70} onChange={(e) => onTheme(i, e.target.value)} />
          ))}
          <p className="text-xs text-foreground/60">Leave them all empty and the section is left off the download.</p>
        </>
      )}

      <Label>Grid size</Label>
      <div role="group" aria-label="Grid size" className="flex gap-2">
        {SIZES.map((n) => (
          <button key={n} type="button" aria-pressed={card.size === n} className={chip(card.size === n) + " flex-1 text-center"} onClick={() => onSize(n)}>
            {n}×{n}
          </button>
        ))}
      </div>

      <Label>Card</Label>
      <label className={`flex items-center gap-2 text-sm font-bold ${centerOf(card.size) < 0 ? "opacity-50" : "cursor-pointer"}`}>
        <input type="checkbox" checked={card.freeSpace && centerOf(card.size) >= 0} disabled={centerOf(card.size) < 0} onChange={(e) => onFree(e.target.checked)} className="size-4 accent-pine" />
        Free centre square
      </label>
      {centerOf(card.size) < 0 && <p className="mt-1 text-xs text-foreground/60">4×4 has no single centre square.</p>}
      <button type="button" onClick={onReset} className={chip(false) + " mt-4 text-cranberry"}>
        Start over
      </button>
    </div>
  );
}
