import { ImageResponse } from "next/og";
import { OG_ARTWORK, type OgArtwork } from "./og-assets";
import { geistBold, geistRegular, plexMonoMedium } from "./og-fonts";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const colors = {
  paper: "#faf9f5",
  raised: "#fffefa",
  ink: "#21201e",
  muted: "#53524e",
  faint: "#716f68",
  line: "#dddcd5",
  accent: "#f65b21",
};

export type ShareCardOptions = {
  title: string;
  description?: string;
  label: string;
  meta?: string;
  artwork?: OgArtwork;
  titleSize?: number;
};

function fitTitle(title: string) {
  const length = title.trim().length;
  if (length <= 16) return 94;
  if (length <= 28) return 82;
  if (length <= 46) return 70;
  if (length <= 70) return 58;
  if (length <= 100) return 48;
  return 42;
}

function clampText(text: string, max: number) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max + 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > max * 0.6 ? lastSpace : max).trimEnd()}…`;
}

export function renderShareCard({
  title,
  description,
  label,
  meta,
  artwork = "writing",
  titleSize,
}: ShareCardOptions) {
  const art = OG_ARTWORK[artwork];
  const fontSize = titleSize ?? fitTitle(title);
  const summary = description ? clampText(description, 165) : null;
  const caption = clampText(meta ?? "vinm.me", 64);
  const isDesk = artwork === "desk";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "50px 72px 46px",
          background: colors.paper,
          color: colors.ink,
          fontFamily: "Geist",
        }}
      >
        {/* header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                fontSize: 30,
                fontWeight: 700,
                letterSpacing: -1.8,
              }}
            >
              calc<span style={{ display: "flex", color: colors.accent }}>_</span>
            </div>
            <div
              style={{
                display: "flex",
                width: 1,
                height: 22,
                background: colors.line,
              }}
            />
            <div
              style={{
                display: "flex",
                fontFamily: "IBM Plex Mono",
                fontSize: 19,
                fontWeight: 500,
                letterSpacing: 2.2,
                textTransform: "uppercase",
                color: colors.faint,
              }}
            >
              {label}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "IBM Plex Mono",
              fontSize: 18,
              letterSpacing: 1,
              color: colors.faint,
            }}
          >
            @not_calc
          </div>
        </div>

        {/* main */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 48,
            width: "100%",
            flex: 1,
            paddingTop: 30,
            paddingBottom: 26,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              minWidth: 0,
              gap: 22,
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize,
                fontWeight: 700,
                lineHeight: 1.06,
                letterSpacing: fontSize * -0.04,
                maxWidth: 680,
              }}
            >
              {title}
            </div>
            {summary ? (
              <div
                style={{
                  display: "flex",
                  fontSize: 25,
                  lineHeight: 1.42,
                  color: colors.muted,
                  maxWidth: 660,
                }}
              >
                {summary}
              </div>
            ) : null}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 336,
              height: 268,
              flexShrink: 0,
              border: `1px solid ${colors.line}`,
              background: colors.raised,
              padding: 16,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={art}
              width={isDesk ? 300 : 240}
              height={isDesk ? 232 : 180}
              alt=""
              style={{
                width: isDesk ? 300 : 240,
                height: isDesk ? 232 : 180,
              }}
            />
          </div>
        </div>

        {/* footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: `1px solid ${colors.line}`,
            paddingTop: 22,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 12,
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: -0.4,
            }}
          >
            Vinayak Maheshwari
            <span
              style={{
                display: "flex",
                fontFamily: "IBM Plex Mono",
                fontSize: 15,
                fontWeight: 500,
                letterSpacing: 1.5,
                textTransform: "uppercase",
                color: colors.faint,
              }}
            >
              {isDesk ? "vinm.me" : "who am I without my silliness? a calc."}
            </span>
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "IBM Plex Mono",
              fontSize: 18,
              letterSpacing: 0.4,
              color: colors.faint,
              maxWidth: 470,
              textAlign: "right",
            }}
          >
            {caption}
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Geist", data: geistRegular, weight: 400, style: "normal" },
        { name: "Geist", data: geistBold, weight: 700, style: "normal" },
        { name: "IBM Plex Mono", data: plexMonoMedium, weight: 500, style: "normal" },
      ],
    }
  );
}
