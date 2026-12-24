import { ImageResponse } from "next/og";

export const insideCardSize = { width: 1200, height: 630 };

export function insideShareCard(title: string, label: string) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#141210",
          color: "#e9e4da",
          padding: "64px 72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 12, height: 12, borderRadius: 12, background: "#d97e54" }} />
          <div style={{ display: "flex", color: "#9b9488", fontSize: 24, letterSpacing: 3 }}>
            {label}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: title.length > 65 ? 60 : 76,
            fontWeight: 700,
            lineHeight: 1.12,
            letterSpacing: -1,
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: "flex",
            borderTop: "1px solid #2b2823",
            paddingTop: 24,
            color: "#9b9488",
            fontSize: 24,
          }}
        >
          Vinayak Maheshwari
        </div>
      </div>
    ),
    insideCardSize,
  );
}
