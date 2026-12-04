"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { CARD_W } from "@/lib/card";

type Props = { children: (scale: number) => ReactNode; onHeight: (h: number) => void };

/** Shows the fixed-width card scaled down to fit the available space. */
export default function CardStage({ children, onHeight }: Props) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);
  const [height, setHeight] = useState(1400);

  useEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    const ro = new ResizeObserver(() => {
      setScale(Math.min(1, o.clientWidth / CARD_W));
      setHeight(i.offsetHeight);
      onHeight(i.offsetHeight);
    });
    ro.observe(o);
    ro.observe(i);
    return () => ro.disconnect();
  }, [onHeight]);

  return (
    <div ref={outer} className="w-full" style={{ maxWidth: CARD_W }}>
      <div
        className="overflow-hidden rounded-2xl border-2 border-foreground shadow-[6px_6px_0_0_var(--foreground)]"
        style={{ width: CARD_W * scale + 4, height: height * scale + 4 }}
      >
        <div ref={inner} style={{ width: CARD_W, transform: `scale(${scale})`, transformOrigin: "top left" }}>
          {children(scale)}
        </div>
      </div>
    </div>
  );
}
