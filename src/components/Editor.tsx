"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import BingoCard from "@/components/BingoCard";
import CardStage from "@/components/CardStage";
import { DesignPanel, DetailsPanel, StickerPanel } from "@/components/panels";
import { CARD_W, createCard, loadCard, saveCard, type Card, type Sticker } from "@/lib/card";
import { confettiBurst } from "@/lib/confetti";
import { downloadCardPng, fileSlug, settle } from "@/lib/export";
import type { MotifId, PackId } from "@/lib/motifs";
import { getPreset, type Palette } from "@/lib/themes";

type Tab = "design" | "stickers" | "details";
const TABS: [Tab, string][] = [
  ["design", "Design"],
  ["stickers", "Stickers"],
  ["details", "Details"],
];

export default function Editor() {
  // Only rendered client-side (see EditorLoader), so reading localStorage here is safe.
  const [card, setCard] = useState<Card>(() => loadCard() ?? createCard());
  const [tab, setTab] = useState<Tab>("design");
  const [pack, setPack] = useState<PackId>("doodle");
  const [selected, setSelected] = useState<string | null>(null);
  const [activeCell, setActiveCell] = useState<number | null>(null);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cardH, setCardH] = useState(1400);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    saveCard(card);
  }, [card]);

  // Undo: snapshot the card after a short pause in edits (so typing isn't one step per key).
  const [canUndo, setCanUndo] = useState(false);
  const history = useRef<Card[]>([]);
  const lastSnap = useRef<Card>(card);
  const undoing = useRef(false);
  useEffect(() => {
    if (undoing.current) {
      undoing.current = false;
      lastSnap.current = card;
      return;
    }
    const t = setTimeout(() => {
      if (lastSnap.current !== card) {
        history.current = [...history.current.slice(-49), lastSnap.current];
        lastSnap.current = card;
        setCanUndo(true);
      }
    }, 600);
    return () => clearTimeout(t);
  }, [card]);
  function undo() {
    const prev = history.current.pop();
    if (!prev) return;
    undoing.current = true;
    setCard(prev);
    setSelected(null);
    setCanUndo(history.current.length > 0);
  }

  const patch = (p: Partial<Card>) => setCard((c) => ({ ...c, ...p }));
  const design = (p: Partial<Card["design"]>) => setCard((c) => ({ ...c, design: { ...c.design, ...p } }));
  const patchSticker = useCallback(
    (id: string, p: Partial<Sticker>) => setCard((c) => ({ ...c, stickers: c.stickers.map((s) => (s.id === id ? { ...s, ...p } : s)) })),
    [],
  );
  const deleteSticker = useCallback((id: string) => {
    setCard((c) => ({ ...c, stickers: c.stickers.filter((s) => s.id !== id) }));
    setSelected(null);
  }, []);

  // Delete/Backspace removes the selected sticker (unless you're typing somewhere)
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const el = e.target as HTMLElement;
      if (!selected || el.closest("input, textarea")) return;
      if (e.key === "Delete" || e.key === "Backspace") {
        e.preventDefault();
        deleteSticker(selected);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected, deleteSticker]);

  function addSticker(motif: MotifId) {
    const spots = [
      [95, 95],
      [CARD_W - 95, 95],
      [95, cardH - 95],
      [CARD_W - 95, cardH - 95],
    ];
    const [x, y] = spots[card.stickers.length % spots.length];
    const s: Sticker = { id: crypto.randomUUID(), motif, pack, tone: card.stickers.length % 4, x, y, size: 130, rot: 0 };
    setCard((c) => ({ ...c, stickers: [...c.stickers, s] }));
    setSelected(s.id);
  }

  function applyPreset(id: string) {
    const pr = getPreset(id);
    setCard((c) => ({
      ...c,
      design: { presetId: pr.id, fontId: pr.fontId, palette: { ...pr.palette, accents: [...pr.palette.accents] as Palette["accents"] } },
    }));
  }

  async function download() {
    const node = cardRef.current;
    if (!node || exporting) return;
    setError(null);
    setSelected(null);
    (document.activeElement as HTMLElement | null)?.blur();
    setExporting(true);
    try {
      await settle(); // let the card re-render without placeholders / selection
      await downloadCardPng(node, fileSlug(card.title));
      confettiBurst();
    } catch {
      setError("Couldn't make the image. Please try again.");
    } finally {
      setExporting(false);
    }
  }

  const selectedSticker = card.stickers.find((s) => s.id === selected) ?? null;

  return (
    <div className="flex flex-1 flex-col gap-5 px-4 py-5 lg:px-8">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between">
        <Link href="/" className="text-sm font-bold underline underline-offset-4">
          ← Home
        </Link>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={undo}
            disabled={!canUndo}
            className="rounded-full border-2 border-foreground px-4 py-1.5 text-sm font-bold transition hover:bg-blush disabled:opacity-40"
          >
            Undo
          </button>
          {error && <span role="alert" className="text-sm text-cranberry">{error}</span>}
          <button
            type="button"
            onClick={download}
            disabled={exporting}
            className="rounded-full bg-pine px-5 py-2 text-sm font-bold text-background shadow-[3px_3px_0_0_var(--foreground)] transition hover:-translate-y-0.5 disabled:opacity-60"
          >
            {exporting ? "Making your PNG…" : "Download PNG"}
          </button>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-start gap-6 lg:flex-row">
        <div
          className="flex min-w-0 w-full flex-1 justify-center"
          onPointerDown={() => setSelected(null)}
        >
          <CardStage onHeight={setCardH}>
            {(scale) => (
              <BingoCard
                card={card}
                rootRef={cardRef}
                exporting={exporting}
                scale={scale}
                selectedSticker={selected}
                onSelectSticker={(id) => {
                  setSelected(id);
                  setTab("stickers");
                }}
                onMoveSticker={(id, x, y) => patchSticker(id, { x, y })}
                onTitle={(title) => patch({ title })}
                onCell={(i, text) => setCard((c) => ({ ...c, cells: c.cells.map((cell, j) => (j === i ? { ...cell, text } : cell)) }))}
                onCellFocus={setActiveCell}
                onFreeText={(freeSpaceText) => patch({ freeSpaceText })}
                onThemesHeading={(themesHeading) => patch({ themesHeading })}
                onTheme={(i, v) => setCard((c) => ({ ...c, themes: c.themes.map((t, j) => (j === i ? v : t)) }))}
              />
            )}
          </CardStage>
        </div>

        <aside
          className="w-full shrink-0 rounded-2xl border-2 border-foreground bg-background p-4 shadow-[4px_4px_0_0_var(--foreground)] lg:sticky lg:top-5 lg:max-h-[calc(100vh-2.5rem)] lg:w-80 lg:overflow-y-auto"
          onPointerDown={(e) => e.stopPropagation()}
        >
          <div role="tablist" className="mb-4 flex gap-1 rounded-full border-2 border-foreground p-1">
            {TABS.map(([id, name]) => (
              <button
                key={id}
                role="tab"
                aria-selected={tab === id}
                type="button"
                onClick={() => setTab(id)}
                className={`flex-1 rounded-full px-3 py-1 text-sm font-bold transition ${tab === id ? "bg-foreground text-background" : "hover:bg-blush"}`}
              >
                {name}
              </button>
            ))}
          </div>

          {tab === "design" && (
            <DesignPanel
              card={card}
              activeCell={activeCell}
              onPreset={applyPreset}
              onFont={(fontId) => design({ fontId })}
              onColor={(key, v) => design({ palette: { ...card.design.palette, [key]: v } })}
              onAccent={(i, v) => design({ palette: { ...card.design.palette, accents: card.design.palette.accents.map((a, j) => (j === i ? v : a)) as Palette["accents"] } })}
              onCellInk={(i, ink) => setCard((c) => ({ ...c, cells: c.cells.map((cell, j) => (j === i ? { text: cell.text, ...(ink === undefined ? {} : { ink }) } : cell)) }))}
            />
          )}
          {tab === "stickers" && (
            <StickerPanel
              card={card}
              pack={pack}
              selected={selectedSticker}
              onPack={setPack}
              onAdd={addSticker}
              onChange={patchSticker}
              onFront={(id) => setCard((c) => ({ ...c, stickers: [...c.stickers.filter((s) => s.id !== id), ...c.stickers.filter((s) => s.id === id)] }))}
              onDelete={deleteSticker}
            />
          )}
          {tab === "details" && (
            <DetailsPanel
              card={card}
              onTitle={(title) => patch({ title })}
              onThemesHeading={(themesHeading) => patch({ themesHeading })}
              onTheme={(i, v) => setCard((c) => ({ ...c, themes: c.themes.map((t, j) => (j === i ? v : t)) }))}
              onFree={(freeSpace) => patch({ freeSpace })}
              onReset={() => {
                if (window.confirm("Clear the whole card and start over?")) {
                  setCard(createCard());
                  setSelected(null);
                }
              }}
            />
          )}
          <p className="mt-6 text-xs text-foreground/50">Saved automatically in this browser.</p>
        </aside>
      </div>
    </div>
  );
}
