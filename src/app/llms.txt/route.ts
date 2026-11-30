import { siteConfig } from "@/lib/config";
import { ROUTES, absoluteUrl } from "@/lib/seo";
import { locales, routing } from "@/i18n/routing";

/**
 * `/llms.txt` — a plain-Markdown summary of the site for AI assistants and
 * answer engines (https://llmstxt.org). Static; regenerated on each build.
 */
export const dynamic = "force-static";

const NAMES: Record<string, string> = {
  home: "Home",
  editor: "Markdown editor",
  cheatsheet: "Markdown cheat sheet",
  about: "About",
  contact: "Contact",
  privacy: "Privacy policy",
  terms: "Terms of service",
};

const DESCRIPTIONS: Record<string, string> = {
  home: "What MD Doctor does, keyboard shortcuts and answers to common questions.",
  editor: "The editor itself: live preview, slash commands, LaTeX math, Mermaid diagrams, export to .md, HTML and PDF.",
  cheatsheet: "Complete Markdown syntax reference with rendered examples (CommonMark, GFM, KaTeX, Mermaid, HTML).",
  about: "Why MD Doctor exists and the open-source stack behind it.",
  contact: "How to reach the maintainer or report a bug.",
  privacy: "Privacy policy: documents stay in the browser; no tracking or uploads.",
  terms: "Terms of use (MIT-licensed, provided as-is).",
};

export function GET() {
  const lang = routing.defaultLocale;
  const pages = ROUTES.map(
    (r) => `- [${NAMES[r.key]}](${absoluteUrl(lang, r.path)}): ${DESCRIPTIONS[r.key]}`,
  ).join("\n");

  const body = `# ${siteConfig.name}

> ${siteConfig.name} is a free, open-source (MIT) online Markdown editor with live preview, GitHub Flavored Markdown, LaTeX math (KaTeX), Mermaid diagrams and one-click export to Markdown, HTML and PDF. It runs entirely in the browser: no account, and documents are never uploaded.

## Pages

${pages}

## Languages

Every page is available in ${locales.length} languages under a locale prefix: ${locales.map((l) => `/${l}`).join(", ")}.

## Source

- [GitHub repository](${siteConfig.repoUrl})
`;

  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
