import { Box } from "@mui/material";

/**
 * The mark (an "M↓" tile, the Markdown glyph) plus the serif wordmark.
 * Directive-free and prop-serialisable, so it renders in Server Components
 * (footer) and Client Components (header, drawer) alike.
 */
export default function Logo({
  size = 30,
  withWordmark = true,
}: {
  size?: number;
  withWordmark?: boolean;
}) {
  return (
    <Box
      component="span"
      sx={{ display: "inline-flex", alignItems: "center", gap: 1.1, color: "text.primary" }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        aria-hidden="true"
        focusable="false"
        style={{ flexShrink: 0, display: "block" }}
      >
        <rect width="32" height="32" rx="7" style={{ fill: "var(--mui-palette-primary-main)" }} />
        <path
          d="M6.5 22.5V9.5h2.9l3.6 4.9 3.6-4.9h2.9v13h-2.9v-8.4l-3.6 4.8-3.6-4.8v8.4z"
          style={{ fill: "var(--mui-palette-primary-contrastText)" }}
        />
        <path
          d="M24.2 9.8v9.4M21.2 16.4l3 3.1 3-3.1"
          fill="none"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ stroke: "var(--mui-palette-primary-contrastText)" }}
        />
      </svg>
      {withWordmark && (
        <Box
          component="span"
          sx={{
            fontFamily: "var(--md-font-serif)",
            fontWeight: 600,
            fontSize: size * 0.68,
            letterSpacing: "-0.02em",
            lineHeight: 1,
            whiteSpace: "nowrap",
          }}
        >
          MD Doctor
        </Box>
      )}
    </Box>
  );
}
