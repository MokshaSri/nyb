import { ImageResponse } from "next/og";

export const alt = "New Years Bingo: design your 2027 bingo card";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function Image() {
  const cells = Array.from({ length: 25 });
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 70, background: "#f6efe0" }}>
        <div style={{ display: "flex", flexWrap: "wrap", width: 420, border: "4px solid #2f3b2c", background: "#fffaf0" }}>
          {cells.map((_, i) => (
            <div key={i} style={{ width: 84, height: 84, border: "2px solid #2f3b2c", background: i % 7 === 0 ? "#f4c6cf" : i % 5 === 0 ? "#cfe0c3" : "transparent" }} />
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", color: "#2f3b2c" }}>
          <div style={{ fontSize: 92, fontWeight: 700, lineHeight: 1 }}>New Years</div>
          <div style={{ fontSize: 92, fontWeight: 700, lineHeight: 1 }}>Bingo 🥂</div>
          <div style={{ fontSize: 34, marginTop: 24 }}>Make your 2027 card. Download it.</div>
        </div>
      </div>
    ),
    size,
  );
}
