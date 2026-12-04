import Link from "next/link";

const CELLS: { text: string; bg: string; fg: string }[] = [
  { text: "Run 5K", bg: "bg-blush", fg: "text-cranberry" },
  { text: "Learn to sew", bg: "bg-pine", fg: "text-background" },
  { text: "Read 10 books", bg: "bg-mustard", fg: "text-foreground" },
  { text: "Host a dinner", bg: "bg-terracotta", fg: "text-background" },
  { text: "Say yes", bg: "bg-background", fg: "text-pine" },
  { text: "Journal", bg: "bg-blush", fg: "text-terracotta" },
  { text: "Try pottery", bg: "bg-cranberry", fg: "text-background" },
  { text: "Rest more", bg: "bg-mustard", fg: "text-foreground" },
  { text: "Travel", bg: "bg-pine", fg: "text-background" },
];

type IconProps = { size: number };

function Starburst({ size }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 0l2.2 8L21 3.5 16 10l8 2-8 2 5 6.5L14.2 16 12 24l-2.2-8L3 20.5 8 14l-8-2 8-2L3 3.5 9.8 8Z" />
    </svg>
  );
}

function Sparkle({ size }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 0c.6 6.5 5 11 12 12-7 1-11.4 5.5-12 12-.6-6.5-5-11-12-12 7-1 11.4-5.5 12-12Z" />
    </svg>
  );
}

function Heart({ size }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 21s-9-5.7-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.3-9 12-9 12Z" />
    </svg>
  );
}

function Coupe({ size }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 4h16c0 5-3.5 8-8 8s-8-3-8-8Z" fill="currentColor" fillOpacity=".25" />
      <path d="M12 12v8M8 21h8" />
      <circle cx="10" cy="7" r=".6" fill="currentColor" />
      <circle cx="14" cy="8" r=".6" fill="currentColor" />
    </svg>
  );
}

function PartyHat({ size }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 3 4.5 21h15Z" fill="currentColor" fillOpacity=".25" />
      <path d="M8 13.5h8M6.2 18h11.6" />
      <circle cx="12" cy="3" r="1.4" fill="currentColor" />
    </svg>
  );
}

function Squiggle({ size }: IconProps) {
  return (
    <svg width={size} height={size / 3} viewBox="0 0 48 16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden>
      <path d="M3 8c4-8 8-8 12 0s8 8 12 0 8-8 12 0 4 4 6 2" />
    </svg>
  );
}

function Dot({ size }: IconProps) {
  return <span className="block rounded-full bg-current" style={{ width: size, height: size }} aria-hidden />;
}

function Arch({ size }: IconProps) {
  return <span className="block rounded-t-full bg-current" style={{ width: size * 1.6, height: size }} aria-hidden />;
}

const ICONS = { Starburst, Sparkle, Heart, Coupe, PartyHat, Squiggle, Dot, Arch };

// pos: Tailwind position classes; r: rotation in deg; hide: hidden on small screens
const DECOR: {
  icon: keyof typeof ICONS;
  size: number;
  color: string;
  pos: string;
  r: number;
  hide?: boolean;
  delay?: number;
}[] = [
  { icon: "Starburst", size: 64, color: "text-mustard", pos: "left-[6%] top-[8%]", r: 0 },
  { icon: "Sparkle", size: 30, color: "text-terracotta", pos: "left-[20%] top-[22%]", r: 10, hide: true, delay: 1 },
  { icon: "Heart", size: 34, color: "text-cranberry", pos: "left-[4%] top-[40%]", r: -14, delay: 2 },
  { icon: "Coupe", size: 56, color: "text-pine", pos: "left-[11%] bottom-[24%]", r: -12, hide: true },
  { icon: "Dot", size: 14, color: "text-terracotta", pos: "left-[28%] bottom-[10%]", r: 0, hide: true },
  { icon: "Squiggle", size: 66, color: "text-mustard", pos: "left-[5%] bottom-[8%]", r: -8 },
  { icon: "Arch", size: 36, color: "text-blush", pos: "right-[24%] top-[6%]", r: 0 },
  { icon: "Starburst", size: 36, color: "text-terracotta", pos: "right-[9%] top-[14%]", r: 12, delay: 1 },
  { icon: "Sparkle", size: 26, color: "text-mustard", pos: "right-[4%] top-[34%]", r: -8, hide: true, delay: 3 },
  { icon: "PartyHat", size: 54, color: "text-cranberry", pos: "right-[7%] top-[50%]", r: 16, hide: true },
  { icon: "Heart", size: 28, color: "text-terracotta", pos: "right-[22%] bottom-[22%]", r: 12, hide: true, delay: 2 },
  { icon: "Dot", size: 56, color: "text-cranberry/90", pos: "right-[8%] bottom-[10%]", r: 0 },
  { icon: "Sparkle", size: 38, color: "text-pine", pos: "right-[26%] bottom-[8%]", r: 0, delay: 0.5 },
  { icon: "Dot", size: 12, color: "text-pine", pos: "right-[14%] top-[28%]", r: 0, hide: true },
  { icon: "Starburst", size: 40, color: "text-pine", pos: "left-[24%] bottom-[28%]", r: -10, hide: true, delay: 1.5 },
];

export default function Home() {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-6 py-16 text-center">
      {DECOR.map((d, i) => {
        const Icon = ICONS[d.icon];
        return (
          <span
            key={i}
            className={`drift absolute ${d.pos} ${d.color} ${d.hide ? "hidden sm:block" : ""}`}
            style={{ ["--r" as string]: `${d.r}deg`, animationDelay: `${d.delay ?? 0}s` }}
            aria-hidden
          >
            <Icon size={d.size} />
          </span>
        );
      })}

      <p className="mb-5 rounded-full border-2 border-foreground px-4 py-1 text-xs font-bold uppercase tracking-[0.25em]">
        2027 edition
      </p>

      <div
        className="mb-8 grid w-48 -rotate-3 grid-cols-3 gap-1.5 rounded-3xl border-2 border-foreground bg-background p-2 shadow-[5px_5px_0_0_var(--foreground)]"
        aria-hidden
      >
        {CELLS.map((c) => (
          <div
            key={c.text}
            className={`flex aspect-square items-center justify-center rounded-xl p-1 font-serif text-[13px] italic leading-[1.05] ${c.bg} ${c.fg}`}
          >
            {c.text}
          </div>
        ))}
      </div>

      <h1 className="font-serif text-6xl leading-[0.95] sm:text-8xl">
        New Years <em className="text-terracotta">Bingo</em>
        <span aria-hidden> 🥂</span>
      </h1>
      <p className="mt-5 max-w-md text-lg">
        Make your card, dress it up,{" "}
        <strong className="font-bold">and who knows what the new year holds?</strong>
      </p>

      <Link
        href="/build"
        className="mt-9 rounded-full bg-pine px-9 py-3.5 text-base font-bold tracking-wide text-background shadow-[4px_4px_0_0_var(--foreground)] transition hover:-translate-y-0.5 hover:shadow-[4px_6px_0_0_var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta"
      >
        Make my bingo
      </Link>

      <p className="mt-12 font-serif text-lg italic text-foreground/70">made with ♥ for fresh starts</p>
    </main>
  );
}
