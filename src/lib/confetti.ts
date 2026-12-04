const COLORS = ["#e8788a", "#6fa05a", "#f2c14e", "#7aa7d9", "#b58ad9"];

/** Short confetti burst on a throwaway full-screen canvas. Skipped for reduced-motion users. */
export function confettiBurst(x = innerWidth / 2, y = innerHeight / 3) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const canvas = document.createElement("canvas");
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  Object.assign(canvas.style, { position: "fixed", inset: "0", pointerEvents: "none", zIndex: "50" });
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas.remove();
  const bits = Array.from({ length: 90 }, () => {
    const a = Math.random() * Math.PI * 2;
    const v = 4 + Math.random() * 9;
    return { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 5, r: Math.random() * 6, vr: Math.random() * 0.4 - 0.2, w: 6 + Math.random() * 6, c: COLORS[(Math.random() * COLORS.length) | 0] };
  });
  let frame = 0;
  (function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const b of bits) {
      b.x += b.vx; b.y += b.vy; b.vy += 0.3; b.vx *= 0.99; b.r += b.vr;
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.r);
      ctx.fillStyle = b.c;
      ctx.fillRect(-b.w / 2, -b.w / 4, b.w, b.w / 2);
      ctx.restore();
    }
    if (++frame < 90) requestAnimationFrame(tick);
    else canvas.remove();
  })();
}
