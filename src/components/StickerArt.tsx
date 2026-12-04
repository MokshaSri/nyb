import { MOTIFS, type MotifId, type PackId } from "@/lib/motifs";

type Props = { motif: MotifId; pack: PackId; c0: string; c1: string; size: number };

/** One sticker, drawn in either pack style from the same shapes. */
export default function StickerArt({ motif, pack, c0, c1, size }: Props) {
  const tones = [c0, c1];
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {MOTIFS[motif].parts.map((p, i) => {
        const c = tones[p.tone];
        if (pack === "doodle") {
          return p.kind === "fill" ? (
            <path key={i} d={p.d} fill={c} fillOpacity={0.18} stroke={c} strokeWidth={2.6} />
          ) : (
            <path key={i} d={p.d} stroke={c} strokeWidth={2.8} />
          );
        }
        // watercolour: soft wash, offset second layer, pigment edge
        return p.kind === "fill" ? (
          <g key={i}>
            <path d={p.d} fill={c} fillOpacity={0.22} transform="translate(1.8 1.6)" />
            <path d={p.d} fill={c} fillOpacity={0.55} stroke={c} strokeOpacity={0.55} strokeWidth={1.6} />
          </g>
        ) : (
          <path key={i} d={p.d} stroke={c} strokeOpacity={0.6} strokeWidth={4.6} />
        );
      })}
    </svg>
  );
}
