import { createTheme, type Theme } from "@mui/material/styles";

export type Direction = "ltr" | "rtl";

/**
 * localStorage key for the light/dark choice. It is the key the previous
 * cookie-based toggle also wrote ("light" | "dark"), so returning visitors keep
 * their setting. Shared by ThemeRegistry and the pre-paint InitColorSchemeScript.
 */
export const COLOR_MODE_STORAGE_KEY = "md-color-mode";
/** DOM attribute that carries the active scheme: <html data-theme="dark">. */
export const COLOR_SCHEME_ATTRIBUTE = "data-theme";

/**
 * Explicit radius scale in px. `sx={{ borderRadius: n }}` multiplies by
 * shape.borderRadius; use these on marketing surfaces so each radius is a
 * deliberate value. The identity is crisp and print-like, so radii stay small.
 */
export const radii = {
  /** Large panels: specimen frame, dialogs */
  surface: 10,
  /** Cards and content blocks */
  card: 8,
  /** Buttons, icon tiles, inputs */
  control: 6,
  /** Badges, kbd keys and small pills */
  chip: 4,
} as const;

/* -------------------------------------------------------------- type stacks
   The `--font-*` variables come from next/font (src/theme/fonts.ts) and are
   attached to <html>. Each stack ends in sensible system fallbacks. */
const SANS =
  'var(--font-sans), system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial';
const SERIF = 'var(--font-serif), Georgia, Cambria, "Times New Roman"';
const ARABIC =
  'var(--font-arabic), "Noto Naskh Arabic", "Segoe UI", Tahoma, "Geeza Pro"';

export const fontMono =
  'var(--font-mono), ui-monospace, "SFMono-Regular", "Cascadia Code", Menlo, Consolas, monospace';

function fontStacks(direction: Direction) {
  // On Arabic/Urdu pages the Arabic face leads, so Latin fallback faces (which
  // on Windows carry their own Arabic glyphs) never win for Arabic script.
  const rtl = direction === "rtl";
  return {
    sans: rtl ? `${ARABIC}, ${SANS}, sans-serif` : `${SANS}, ${ARABIC}, sans-serif`,
    serif: rtl ? `${ARABIC}, ${SERIF}, serif` : `${SERIF}, ${ARABIC}, serif`,
  };
}

/**
 * One theme carrying both colour schemes as CSS variables. Switching scheme only
 * flips <html data-theme>, so pages can be statically rendered and the correct
 * scheme is applied before first paint (no cookie, no flash).
 */
export function getTheme(direction: Direction): Theme {
  const { sans, serif } = fontStacks(direction);

  return createTheme({
    direction,
    cssVariables: {
      colorSchemeSelector: COLOR_SCHEME_ATTRIBUTE,
      cssVarPrefix: "mui",
    },
    colorSchemes: {
      light: {
        palette: {
          primary: { main: "#0b6b5d", light: "#2c8a7b", dark: "#06493f", contrastText: "#ffffff" },
          // "Ink": used for inverse surfaces (bubble toolbar, tooltips).
          secondary: { main: "#17181a", light: "#3a3c40", dark: "#000000", contrastText: "#f4f3ef" },
          error: { main: "#b93a2c" },
          warning: { main: "#a86200" },
          success: { main: "#2f7a3f" },
          info: { main: "#2c5aa0" },
          background: { default: "#f4f3ef", paper: "#fbfbf9" },
          text: { primary: "#17181a", secondary: "#55575c" },
          divider: "rgba(23,24,26,0.12)",
        },
      },
      dark: {
        palette: {
          primary: { main: "#4cc9b0", light: "#7fdcc8", dark: "#2a9c86", contrastText: "#062019" },
          secondary: { main: "#ecebe6", light: "#ffffff", dark: "#cfcec8", contrastText: "#121413" },
          error: { main: "#f07a6a" },
          warning: { main: "#e9a93c" },
          success: { main: "#6cc785" },
          info: { main: "#7aa7e8" },
          background: { default: "#121413", paper: "#181b1a" },
          text: { primary: "#ecebe6", secondary: "#a4a6a0" },
          divider: "rgba(236,235,230,0.12)",
        },
      },
    },
    shape: { borderRadius: 6 },
    typography: {
      fontFamily: sans,
      h1: { fontFamily: serif, fontWeight: 500, letterSpacing: "-0.025em", lineHeight: 1.05 },
      h2: { fontFamily: serif, fontWeight: 500, letterSpacing: "-0.02em", lineHeight: 1.12 },
      h3: { fontFamily: serif, fontWeight: 500, letterSpacing: "-0.012em", lineHeight: 1.25 },
      h4: { fontWeight: 650, letterSpacing: "-0.01em" },
      h5: { fontWeight: 650 },
      h6: { fontWeight: 650, fontSize: "1.1rem" },
      overline: {
        fontFamily: fontMono,
        fontWeight: 500,
        fontSize: "0.72rem",
        letterSpacing: "0.08em",
        lineHeight: 1.6,
      },
      button: { fontWeight: 600, textTransform: "none", letterSpacing: 0 },
      subtitle1: { lineHeight: 1.6 },
      body1: { lineHeight: 1.65 },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          "*": { scrollbarWidth: "thin" },
          "::selection": { background: "var(--md-selection)" },
          body: { scrollbarColor: "var(--md-scrollbar) transparent" },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: {
            borderRadius: radii.control,
            paddingInline: 16,
            paddingBlock: 8,
          },
          sizeLarge: { paddingInline: 22, paddingBlock: 11, fontSize: "1rem" },
          outlined: { borderColor: "var(--mui-palette-divider)" },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: { backgroundImage: "none" },
          rounded: { borderRadius: radii.card },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: { border: "1px solid var(--mui-palette-divider)" },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: { borderRadius: radii.surface, border: "1px solid var(--mui-palette-divider)" },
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
            borderRadius: radii.chip,
            paddingInline: 8,
            paddingBlock: 5,
            backgroundColor: "var(--mui-palette-secondary-main)",
            color: "var(--mui-palette-secondary-contrastText)",
          },
          arrow: { color: "var(--mui-palette-secondary-main)" },
        },
      },
      MuiChip: {
        styleOverrides: { root: { fontWeight: 600, borderRadius: radii.chip } },
      },
      // Small buttons are ~30px — below comfortable touch size. Grow their
      // padding on touch-primary devices so targets reach ~40px.
      MuiIconButton: {
        styleOverrides: {
          root: { borderRadius: radii.control },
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
