"use client";

import type { PointerEvent, RefObject } from "react";
import StickerArt from "@/components/StickerArt";
import { CARD_W, MAX_CELL_CHARS, centerOf, THEME_LINES, type Card, type Sticker } from "@/lib/card";
import { getFont } from "@/lib/themes";

/** Blend two #rrggbb colours; t = share of b. */
function mix(a: string, b: string, t: number) {
  const ch = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
  return "#" + [0, 1, 2].map((i) => Math.round(ch(a, i) * (1 - t) + ch(b, i) * t).toString(16).padStart(2, "0")).join("");
}

/** Corner-to-corner diagonal wash: lighter top-left, richer in the theme colour bottom-right. */
function cardBackground(bg: string, tint: string) {
  return `linear-gradient(135deg, ${mix(bg, "#ffffff", 0.55)} 0%, ${bg} 40%, ${mix(bg, tint, 0.3)} 100%)`;
}

/** Font size in card px: shrinks with text length and long words. */
function cellFontPx(text: string, scale: number, size: number) {
  const longest = Math.max(0, ...text.split(/\s+/).map((w) => w.length));
  let px = text.length <= 8 ? 46 : text.length <= 16 ? 38 : text.length <= 28 ? 31 : text.length <= 44 ? 26 : 22;
  if (longest > 11) px = Math.min(px, 22);
  else if (longest > 8) px = Math.min(px, 28);
  // bigger squares on smaller grids, so text can grow
  return Math.round(px * scale * (size === 4 ? 1.2 : 1));
}

function titlePx(len: number, scale: number) {
  return Math.round((len <= 16 ? 108 : len <= 26 ? 80 : 58) * scale);
}

type Props = {
  card: Card;
  rootRef: RefObject<HTMLDivElement | null>;
  exporting: boolean;
  scale: number; // on-screen scale, needed to turn pointer movement into card px
  selectedSticker: string | null;
  onSelectSticker: (id: string) => void;
  onMoveSticker: (id: string, x: number, y: number) => void;
  onTitle: (v: string) => void;
  onCell: (i: number, text: string) => void;
  onFreeText: (v: string) => void;
  onThemesHeading: (v: string) => void;
  onTheme: (i: number, v: string) => void;
};

export default function BingoCard({ rootRef, ...p }: Props) {
  const { card, exporting } = p;
  const { palette } = card.design;
  const font = getFont(card.design.fontId);

  const hasThemes = card.themes.some((t) => t.trim());
  const showThemes = card.showThemes && (!exporting || hasThemes);

  function focusCell(i: number) {
    document.getElementById(`cell-${i}`)?.focus();
  }

  function down(e: PointerEvent<HTMLDivElement>, s: Sticker) {
    e.stopPropagation();
    p.onSelectSticker(s.id);
    const card = e.currentTarget.parentElement;
    const { clientX: sx, clientY: sy } = e;
    const move = (ev: globalThis.PointerEvent) => {
      const h = card?.offsetHeight ?? 1400;
      const x = Math.min(CARD_W, Math.max(0, s.x + (ev.clientX - sx) / p.scale));
      const y = Math.min(h, Math.max(0, s.y + (ev.clientY - sy) / p.scale));
      p.onMoveSticker(s.id, Math.round(x), Math.round(y));
    };
    const end = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
  }

  return (
    <div
      ref={rootRef}
      data-exporting={exporting}
      className="relative"
      style={{
        width: CARD_W,
        padding: 48,
        background: cardBackground(palette.bg, palette.title),
        color: palette.ink,
        fontFamily: `var(${font.cssVar}), serif`,
        fontStretch: font.stretch ? `${font.stretch}%` : undefined,
        ["--focus" as string]: palette.title,
      }}
    >
      <input
        aria-label="Card title"
        className="card-input w-full bg-transparent text-center outline-none focus-visible:underline focus-visible:decoration-4 focus-visible:underline-offset-8"
        style={{ color: palette.title, fontSize: titlePx(card.title.length, font.scale), lineHeight: 1.15, marginBottom: 28, letterSpacing: font.titleTracking ? `${font.titleTracking}em` : undefined }}
        value={card.title}
        maxLength={40}
        placeholder="Your title"
        onChange={(e) => p.onTitle(e.target.value)}
      />

      <div className="grid" style={{ gridTemplateColumns: `repeat(${card.size}, minmax(0, 1fr))`, gap: 12 }}>
        {card.cells.slice(0, card.size * card.size).map((cell, i) => {
          const isFree = card.freeSpace && i === centerOf(card.size);
          const text = isFree ? card.freeSpaceText : cell.text;
          const placeholder = isFree ? "" : "type here";
          const color = isFree ? palette.ink : palette.accents[i % 4];
          return (
            <div
              key={i}
              className="flex aspect-square items-center justify-center focus-within:outline-4 focus-within:outline-(--focus)"
              style={{
                background: isFree ? palette.free : palette.cellBg,
                border: `3px solid ${palette.ink}`,
                borderRadius: 16,
                padding: 10,
              }}
            >
              {/* A hidden copy of the text sizes the box so textarea + text stay vertically centred. */}
              <div
                className="grid w-full text-center [&>*]:[grid-area:1/1]"
                style={{
                  color,
                  fontSize: cellFontPx(text || placeholder, font.scale, card.size),
                  lineHeight: 1.1,
                  fontStyle: font.italicCells && !isFree ? "italic" : "normal",
                  fontWeight: isFree ? 700 : 400,
                }}
              >
                <span aria-hidden className="invisible whitespace-pre-wrap break-words">
                  {(text || placeholder) + "\n"}
                </span>
                <textarea
                  id={`cell-${i}`}
                  aria-label={isFree ? "Free space" : `Square ${i + 1}`}
                  className="card-input h-full w-full resize-none overflow-hidden break-words bg-transparent text-center outline-none"
                  rows={1}
                  value={text}
                  maxLength={isFree ? 12 : MAX_CELL_CHARS}
                  placeholder={placeholder}
                  onChange={(e) => (isFree ? p.onFreeText(e.target.value) : p.onCell(i, e.target.value))}
                  onKeyDown={(e) => {
                    // Enter jumps to the next square; Shift+Enter inserts a newline
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      focusCell((i + 1) % (card.size * card.size));
                    }
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {showThemes && (
        <div style={{ marginTop: 36 }}>
          <input
            aria-label="Themes heading"
            className="card-input w-full bg-transparent outline-none focus-visible:underline focus-visible:decoration-2 focus-visible:underline-offset-4"
            style={{ color: palette.title, fontSize: Math.round(48 * font.scale), lineHeight: 1.2 }}
            value={card.themesHeading}
            maxLength={40}
            placeholder="Main themes"
            onChange={(e) => p.onThemesHeading(e.target.value)}
          />
          {Array.from({ length: THEME_LINES }, (_, i) => {
            if (exporting && !card.themes[i].trim()) return null;
            return (
              <div key={i} className="flex items-baseline gap-3" style={{ fontSize: Math.round(34 * font.scale), marginTop: 6 }}>
                <span aria-hidden style={{ color: palette.accents[i % 4] }}>
                  {i + 1}.
                </span>
                <input
                  aria-label={`Theme ${i + 1}`}
                  className="card-input min-w-0 flex-1 bg-transparent outline-none focus-visible:underline focus-visible:underline-offset-4"
                  style={{ color: palette.accents[i % 4] }}
                  value={card.themes[i]}
                  maxLength={70}
                  placeholder="add a theme"
                  onChange={(e) => p.onTheme(i, e.target.value)}
                />
              </div>
            );
          })}
        </div>
      )}

      {/* Stickers sit above everything; they take pointer events, the layer itself doesn't. */}
      {card.stickers.map((s) => {
        const selected = !exporting && p.selectedSticker === s.id;
        return (
          <div
            key={s.id}
            role="img"
            aria-label={`${s.motif} sticker`}
            className="absolute touch-none select-none"
            style={{
              left: s.x - s.size / 2,
              top: s.y - s.size / 2,
              width: s.size,
              height: s.size,
              transform: `rotate(${s.rot}deg)`,
              cursor: "grab",
            }}
            onPointerDown={(e) => down(e, s)}
          >
            <StickerArt
              motif={s.motif}
              pack={s.pack}
              c0={palette.accents[s.tone % 4]}
              c1={palette.accents[(s.tone + 1) % 4]}
              size={s.size}
            />
            {selected && (
              <div
                data-export-hide
                className="pointer-events-none absolute -inset-2 rounded-xl border-4 border-dashed"
                style={{ borderColor: palette.title }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
