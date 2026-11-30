import type { MetadataRoute } from "next";

/**
 * Served at `/manifest.webmanifest` and auto-linked by Next.
 *
 * The editor already stores documents locally and works without a network, so
 * being installable is the honest end of that story — and an installed PWA is
 * also a repeat-visit signal rather than a one-off search click.
 */
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MD Doctor — The professional Markdown workspace",
    short_name: "MD Doctor",
    description:
      "A free Markdown editor with live preview, LaTeX math, Mermaid diagrams and one-click export to Markdown, HTML and PDF. Documents stay in your browser.",
    // Installed users want the editor, not the marketing page.
    start_url: "/en/editor",
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#f4f3ef",
    theme_color: "#0b6b5d",
    categories: ["productivity", "utilities"],
    lang: "en",
    dir: "ltr",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/maskable-icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "New document",
        short_name: "New",
        url: "/en/editor",
      },
      {
        name: "Markdown cheat sheet",
        short_name: "Cheat sheet",
        url: "/en/markdown-cheat-sheet",
      },
    ],
  };
}
