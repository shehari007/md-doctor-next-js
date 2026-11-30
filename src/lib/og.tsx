import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_ALT = "MD Doctor — free online Markdown editor";
export const OG_CONTENT_TYPE = "image/png";

const PAPER = "#f4f3ef";
const CARD = "#fbfbf9";
const INK = "#17181a";
const MUTED = "#55575c";
const ACCENT = "#0b6b5d";
const RULE = "#dcdbd6";

const ROWS: [string, string][] = [
  ["# Release notes", "Release notes"],
  ["Ship **fast**, write _clearly_.", "Ship fast, write clearly."],
  ["- [x] Live preview", "☑ Live preview"],
  ["> Plain text ages well.", "Plain text ages well."],
];

/**
 * The social share card, in the site's paper-and-ink identity: the headline
 * on the left, a source → rendered specimen on the right.
 *
 * Copy stays Latin-only on purpose: ImageResponse ships a Latin font, and
 * rendering the Arabic or Urdu taglines here without embedding a font file
 * would produce tofu boxes on the one asset people see before they click.
 */
export function renderOgCard() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: PAPER,
          padding: "64px 72px",
          fontFamily: "sans-serif",
          gap: 56,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 560 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <svg width="64" height="64" viewBox="0 0 32 32">
              <rect width="32" height="32" rx="7" fill={ACCENT} />
              <path d="M6.5 22.5V9.5h2.9l3.6 4.9 3.6-4.9h2.9v13h-2.9v-8.4l-3.6 4.8-3.6-4.8v8.4z" fill="#ffffff" />
              <path
                d="M24.2 9.8v9.4M21.2 16.4l3 3.1 3-3.1"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div style={{ display: "flex", fontSize: 34, fontWeight: 700, color: INK }}>MD Doctor</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div style={{ display: "flex", fontSize: 22, color: ACCENT, letterSpacing: 3, fontWeight: 600 }}>
              FREE ONLINE MARKDOWN EDITOR
            </div>
            <div style={{ display: "flex", fontSize: 64, fontWeight: 700, color: INK, lineHeight: 1.08 }}>
              Plain-text Markdown in, polished documents out.
            </div>
          </div>

          <div style={{ display: "flex", fontSize: 24, color: MUTED }}>
            Live preview · Math · Diagrams · Export to HTML &amp; PDF
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            alignSelf: "center",
            background: CARD,
            border: `2px solid ${RULE}`,
            borderRadius: 14,
            overflow: "hidden",
          }}
        >
          {ROWS.map(([source, rendered], i) => (
            <div
              key={source}
              style={{
                display: "flex",
                flexDirection: "column",
                padding: "18px 26px",
                gap: 8,
                borderTop: i === 0 ? "none" : `2px dashed ${RULE}`,
              }}
            >
              <div style={{ display: "flex", fontSize: 20, color: ACCENT, fontFamily: "monospace" }}>{source}</div>
              <div
                style={{
                  display: "flex",
                  fontSize: i === 0 ? 34 : 24,
                  fontWeight: i === 0 ? 700 : 500,
                  color: INK,
                }}
              >
                {rendered}
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
