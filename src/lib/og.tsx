import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_ALT = "MD Doctor — the professional Markdown workspace";
export const OG_CONTENT_TYPE = "image/png";

const BRAND_GRADIENT =
  "linear-gradient(135deg, #6d5efc 0%, #8b5cf6 45%, #22d3ee 100%)";

/**
 * The social share card.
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
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0c16",
          padding: "72px 80px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Brand gradient wash, matching theme.ts */}
        <div
          style={{
            position: "absolute",
            top: -260,
            right: -160,
            width: 760,
            height: 760,
            borderRadius: 9999,
            background: BRAND_GRADIENT,
            opacity: 0.5,
            display: "flex",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div
            style={{
              width: 88,
              height: 88,
              borderRadius: 24,
              background: BRAND_GRADIENT,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 52,
              fontWeight: 800,
              color: "#ffffff",
            }}
          >
            M
          </div>
          <div
            style={{
              fontSize: 30,
              fontWeight: 600,
              color: "#a2a7c4",
              letterSpacing: 1,
              display: "flex",
            }}
          >
            mddoctor.msyb.dev
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 92,
              fontWeight: 800,
              color: "#eef0f8",
              lineHeight: 1.05,
              display: "flex",
            }}
          >
            MD Doctor
          </div>
          <div
            style={{
              fontSize: 40,
              fontWeight: 500,
              color: "#a2a7c4",
              lineHeight: 1.3,
              display: "flex",
              maxWidth: 920,
            }}
          >
            The professional Markdown workspace — live preview, math, diagrams,
            and one-click export to HTML &amp; PDF.
          </div>
        </div>

        <div style={{ display: "flex", gap: 16 }}>
          {["Free & open source", "Works offline", "No account needed"].map(
            (chip) => (
              <div
                key={chip}
                style={{
                  display: "flex",
                  padding: "14px 28px",
                  borderRadius: 9999,
                  border: "2px solid #2a2f45",
                  color: "#eef0f8",
                  fontSize: 28,
                  fontWeight: 600,
                }}
              >
                {chip}
              </div>
            ),
          )}
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
