import {
  Instrument_Sans,
  JetBrains_Mono,
  Newsreader,
  Noto_Naskh_Arabic,
} from "next/font/google";

/*
 * Self-hosted at build time by next/font: no third-party request, a
 * size-adjusted fallback face (no layout shift while loading) and preload
 * hints for the faces that paint above the fold. `subsets` only controls what
 * is preloaded: every subset's @font-face is still emitted, so `latin-ext`
 * (Turkish ğ, ş, ı…) loads on demand through unicode-range.
 */

/** UI and body text. */
export const fontSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

/** Display headings and rendered document headings. */
export const fontSerif = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

/** Markdown source, code and keyboard keys. Not preloaded: rarely the LCP. */
export const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

/** Arabic and Urdu. Fetched only when Arabic-script glyphs are on the page. */
export const fontArabic = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic",
  display: "swap",
  preload: false,
});

export const fontVariables = [fontSans, fontSerif, fontMono, fontArabic]
  .map((f) => f.variable)
  .join(" ");
