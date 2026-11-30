import type { ReactNode } from "react";
import { Box } from "@mui/material";
import { fontMono, radii } from "@/theme/theme";

/** Markdown syntax token inside the source column. */
function S({ children }: { children: ReactNode }) {
  return (
    <Box component="span" sx={{ color: "primary.main" }}>
      {children}
    </Box>
  );
}

function Check({ done }: { done?: boolean }) {
  return (
    <Box
      component="span"
      aria-hidden
      sx={{
        display: "inline-grid",
        placeItems: "center",
        width: 15,
        height: 15,
        marginInlineEnd: 1,
        verticalAlign: "-2px",
        borderRadius: "3px",
        border: "1.5px solid",
        borderColor: done ? "primary.main" : "text.secondary",
        bgcolor: done ? "primary.main" : "transparent",
        color: "primary.contrastText",
        fontSize: 11,
        lineHeight: 1,
        fontWeight: 700,
      }}
    >
      {done ? "✓" : ""}
    </Box>
  );
}

const ROWS: { source: ReactNode; rendered: ReactNode }[] = [
  {
    source: (
      <>
        <S># </S>Release notes
      </>
    ),
    rendered: (
      <Box component="span" sx={{ fontFamily: "var(--md-font-serif)", fontSize: "1.5rem", fontWeight: 600, letterSpacing: "-0.015em", lineHeight: 1.2 }}>
        Release notes
      </Box>
    ),
  },
  {
    source: (
      <>
        Ship <S>**</S>fast<S>**</S>, write <S>_</S>clearly<S>_</S>.
      </>
    ),
    rendered: (
      <>
        Ship <b>fast</b>, write <i>clearly</i>.
      </>
    ),
  },
  {
    source: (
      <>
        <S>- [x] </S>Live preview
      </>
    ),
    rendered: (
      <>
        <Check done />
        Live preview
      </>
    ),
  },
  {
    source: (
      <>
        <S>- [ ] </S>Export to PDF
      </>
    ),
    rendered: (
      <>
        <Check />
        Export to PDF
      </>
    ),
  },
  {
    source: (
      <>
        <S>&gt; </S>Plain text ages well.
      </>
    ),
    rendered: (
      <Box
        component="span"
        sx={{
          display: "block",
          paddingInlineStart: 1.5,
          borderInlineStart: "3px solid",
          borderColor: "primary.main",
          color: "text.secondary",
        }}
      >
        Plain text ages well.
      </Box>
    ),
  },
  {
    source: (
      <>
        Run <S>`</S>npm run build<S>`</S>
      </>
    ),
    rendered: (
      <>
        Run <code className="md-chip">npm run build</code>
      </>
    ),
  },
  {
    source: (
      <>
        <S>$</S>e^{"{"}i\pi{"}"} + 1 = 0<S>$</S>
      </>
    ),
    rendered: (
      <Box component="span" sx={{ fontFamily: "var(--md-font-serif)", fontSize: "1.1rem" }}>
        <i>e</i>
        <sup>
          <i>iπ</i>
        </sup>{" "}
        + 1 = 0
      </Box>
    ),
  },
];

/**
 * The hero illustration: Markdown source on one side, the typeset result on
 * the other, row by row. Pure server-rendered markup — no images, no JS — so
 * it paints with the first HTML response and never delays LCP.
 */
export default function Specimen({
  sourceLabel,
  renderedLabel,
  caption,
}: {
  sourceLabel: string;
  renderedLabel: string;
  caption: string;
}) {
  const labelSx = {
    fontFamily: fontMono,
    fontSize: "0.7rem",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "text.secondary",
    px: 2,
    py: 1.2,
  } as const;

  return (
    <Box
      component="figure"
      sx={{
        m: 0,
        borderRadius: `${radii.surface}px`,
        border: "1px solid",
        borderColor: "divider",
        bgcolor: "background.paper",
        overflow: "hidden",
        boxShadow: "0 1px 0 var(--mui-palette-divider), 0 24px 48px -32px rgba(0,0,0,0.35)",
      }}
    >
      <figcaption className="sr-only">{caption}</figcaption>

      {/* Column labels */}
      <Box
        aria-hidden
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Box sx={{ ...labelSx, borderInlineEnd: { sm: "1px solid" }, borderColor: { sm: "divider" } }}>
          {sourceLabel} · notes.md
        </Box>
        <Box sx={{ ...labelSx, display: { xs: "none", sm: "block" } }}>{renderedLabel}</Box>
      </Box>

      {/* Rows — always LTR: the sample is English Markdown. */}
      <Box dir="ltr" component="ol" sx={{ listStyle: "none", m: 0, p: 0 }}>
        {ROWS.map((row, i) => (
          <Box
            component="li"
            key={i}
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              alignItems: "center",
              "&:not(:last-of-type)": { borderBottom: "1px dashed", borderColor: "divider" },
            }}
          >
            <Box
              sx={{
                px: 2,
                py: { xs: 1, sm: 1.4 },
                pb: { xs: 0.25, sm: 1.4 },
                fontFamily: fontMono,
                fontSize: { xs: "0.76rem", md: "0.8rem" },
                lineHeight: 1.6,
                overflowWrap: "anywhere",
                color: "text.primary",
                // Chart-paper grid behind the source column.
                backgroundImage:
                  "linear-gradient(var(--md-grid) 1px, transparent 1px), linear-gradient(90deg, var(--md-grid) 1px, transparent 1px)",
                backgroundSize: "14px 14px",
                borderInlineEnd: { sm: "1px solid" },
                borderColor: { sm: "divider" },
                alignSelf: "stretch",
                display: "flex",
                alignItems: "center",
              }}
            >
              {/* One flex child, so spaces after markers ("# ") survive. */}
              <Box component="span" sx={{ whiteSpace: "pre-wrap" }}>
                {row.source}
              </Box>
            </Box>
            <Box
              sx={{
                position: "relative",
                px: 2,
                py: { xs: 1, sm: 1.4 },
                pt: { xs: 0.5, sm: 1.4 },
                fontSize: "0.95rem",
                lineHeight: 1.5,
                "&::before": {
                  // Arrow from source to result, sitting on the column rule.
                  content: '"→"',
                  display: { xs: "none", sm: "grid" },
                  placeItems: "center",
                  position: "absolute",
                  insetInlineStart: -9,
                  top: "50%",
                  transform: "translateY(-50%)",
                  width: 17,
                  height: 17,
                  fontSize: 11,
                  lineHeight: 1,
                  borderRadius: "50%",
                  bgcolor: "background.paper",
                  border: "1px solid",
                  borderColor: "divider",
                  color: "primary.main",
                },
              }}
            >
              {row.rendered}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
