import { createTheme, type Theme } from "@mui/material/styles";

export type ColorMode = "light" | "dark";
export type Direction = "ltr" | "rtl";

// Brand gradient used across the marketing surface and key CTAs.
export const brandGradient =
  "linear-gradient(135deg, #6d5efc 0%, #8b5cf6 45%, #22d3ee 100%)";
export const brandGradientSoft =
  "linear-gradient(135deg, rgba(109,94,252,0.16) 0%, rgba(34,211,238,0.14) 100%)";

// Explicit radius scale in px. `sx={{ borderRadius: n }}` multiplies by
// shape.borderRadius, which makes large surfaces balloon to 40-70px; use these
// on marketing surfaces so each radius is a deliberate value, not a multiple.
export const radii = {
  /** Large panels: CTA banner, showcase frame */
  surface: 16,
  /** Cards and content blocks */
  card: 12,
  /** Buttons, icon tiles, inputs */
  control: 10,
  /** Badges and small pills */
  chip: 8,
} as const;

const arabicFallback = [
  '"Noto Naskh Arabic"',
  '"Segoe UI"',
  "Tahoma",
  '"Geeza Pro"',
].join(",");

const fontStack = [
  '"Plus Jakarta Sans Variable"',
  '"Plus Jakarta Sans"',
  "system-ui",
  "-apple-system",
  '"Segoe UI"',
  "Roboto",
  '"Helvetica Neue"',
  "Arial",
  arabicFallback,
  "sans-serif",
].join(",");

const headingStack = [
  '"Sora Variable"',
  '"Sora"',
  '"Plus Jakarta Sans Variable"',
  "system-ui",
  arabicFallback,
  "sans-serif",
].join(",");

export function getTheme(mode: ColorMode, direction: Direction): Theme {
  const isLight = mode === "light";

  return createTheme({
    direction,
    cssVariables: true,
    palette: {
      mode,
      primary: {
        main: "#6d5efc",
        light: "#8b7dff",
        dark: "#5646d6",
        contrastText: "#ffffff",
      },
      secondary: {
        main: "#22d3ee",
        light: "#5ee2f5",
        dark: "#0891b2",
        contrastText: "#04121a",
      },
      success: { main: "#22c55e" },
      warning: { main: "#f59e0b" },
      error: { main: "#f43f5e" },
      info: { main: "#3b82f6" },
      background: isLight
        ? { default: "#f5f6fc", paper: "#ffffff" }
        : { default: "#0a0c16", paper: "#121523" },
      text: isLight
        ? { primary: "#1a1c2e", secondary: "#565a75" }
        : { primary: "#eef0f8", secondary: "#a2a7c4" },
      divider: isLight ? "rgba(24,27,52,0.08)" : "rgba(255,255,255,0.09)",
    },
    shape: { borderRadius: 14 },
    typography: {
      fontFamily: fontStack,
      h1: { fontFamily: headingStack, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05 },
      h2: { fontFamily: headingStack, fontWeight: 800, letterSpacing: "-0.025em", lineHeight: 1.12 },
      h3: { fontFamily: headingStack, fontWeight: 700, letterSpacing: "-0.02em" },
      h4: { fontFamily: headingStack, fontWeight: 700, letterSpacing: "-0.015em" },
      h5: { fontFamily: headingStack, fontWeight: 700 },
      h6: { fontFamily: headingStack, fontWeight: 700 },
      button: { fontWeight: 600, textTransform: "none", letterSpacing: 0 },
      subtitle1: { lineHeight: 1.6 },
      body1: { lineHeight: 1.7 },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          "*": { scrollbarWidth: "thin" },
          "::selection": { background: "rgba(109,94,252,0.28)" },
          body: {
            scrollbarColor: isLight
              ? "rgba(0,0,0,0.25) transparent"
              : "rgba(255,255,255,0.22) transparent",
          },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: ({ ownerState }) => ({
            borderRadius: radii.control,
            paddingInline: 18,
            paddingBlock: 9,
            ...(ownerState.variant === "contained" && ownerState.color === "primary"
              ? { boxShadow: "0 8px 24px -10px rgba(109,94,252,0.9)" }
              : {}),
          }),
          sizeLarge: { paddingInline: 26, paddingBlock: 13, fontSize: "1rem" },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: { backgroundImage: "none" },
          rounded: { borderRadius: radii.card },
        },
      },
      MuiAppBar: {
        defaultProps: { elevation: 0, color: "transparent" },
      },
      MuiTooltip: {
        defaultProps: { arrow: true },
        styleOverrides: {
          tooltip: {
            fontSize: "0.75rem",
            fontWeight: 500,
            borderRadius: 8,
            paddingInline: 10,
            paddingBlock: 6,
          },
        },
      },
      MuiChip: {
        styleOverrides: { root: { fontWeight: 600 } },
      },
      // Small buttons are ~30px — below comfortable touch size. Grow their
      // padding on touch-primary devices so targets reach ~40px.
      MuiIconButton: {
        styleOverrides: {
          sizeSmall: {
            "@media (pointer: coarse)": { padding: 10 },
          },
        },
      },
      MuiToggleButton: {
        styleOverrides: {
          root: { textTransform: "none", fontWeight: 600, border: "none" },
          sizeSmall: {
            "@media (pointer: coarse)": { padding: 10 },
          },
        },
      },
      MuiTextField: { defaultProps: { variant: "outlined" } },
      MuiOutlinedInput: {
        styleOverrides: { root: { borderRadius: radii.control } },
      },
    },
  });
}
