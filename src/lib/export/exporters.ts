import { saveAs } from "file-saver";

const KATEX_CDN =
  "https://cdn.jsdelivr.net/npm/katex@0.17.0/dist/katex.min.css";

function safeFileName(title: string): string {
  const base = title.trim().replace(/[\\/:*?"<>|]+/g, "").replace(/\s+/g, "-");
  return (base || "document").slice(0, 80);
}

export function downloadMarkdown(title: string, content: string): void {
  const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
  saveAs(blob, `${safeFileName(title)}.md`);
}

/** Styles for the exported / printed document: clean and print-friendly. */
const DOCUMENT_CSS = `
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  body {
    font-family: "Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    line-height: 1.7; color: #1f2328; background: #ffffff;
    max-width: 820px; margin: 0 auto; padding: 56px 28px 96px;
    -webkit-font-smoothing: antialiased;
  }
  h1,h2,h3,h4,h5,h6 { line-height: 1.25; margin: 1.6em 0 .6em; font-weight: 600; }
  h1,h2,h3 { font-family: Georgia, Cambria, "Times New Roman", serif; }
  h1 { font-size: 2.1em; letter-spacing: -.02em; }
  h2 { font-size: 1.6em; padding-bottom: .3em; border-bottom: 1px solid #e6e8ee; }
  h3 { font-size: 1.3em; }
  p, ul, ol, blockquote, table, pre { margin: 0 0 1em; }
  a { color: #0b6b5d; text-decoration: underline; text-underline-offset: 2px; }
  a:hover { text-decoration: underline; }
  ul, ol { padding-inline-start: 1.6em; }
  li { margin: .3em 0; }
  li input[type="checkbox"] { margin-inline-end: .5em; }
  blockquote {
    margin-inline: 0; padding: .4em 1.1em; color: #57606a;
    border-inline-start: 3px solid #0b6b5d; background: #f1f6f5; border-radius: 0 4px 4px 0;
  }
  code {
    font-family: "SFMono-Regular", ui-monospace, Menlo, Consolas, monospace;
    font-size: .88em; background: #f1f0ec; padding: .12em .38em; border-radius: 4px;
  }
  pre {
    background: #f6f5f1; padding: 16px 18px; border-radius: 8px; overflow: auto;
    border: 1px solid #eaecf0;
  }
  pre code { background: none; padding: 0; font-size: .85em; }
  table { border-collapse: collapse; width: 100%; display: block; overflow-x: auto; }
  th, td { border: 1px solid #e2e4ea; padding: 8px 13px; text-align: start; }
  th { background: #f6f5f1; font-weight: 700; }
  tr:nth-child(2n) td { background: #fbfaf8; }
  img { max-width: 100%; border-radius: 10px; }
  hr { border: none; border-top: 1px solid #e6e8ee; margin: 2em 0; }
  .katex-display { overflow-x: auto; }
  svg { max-width: 100%; height: auto; }
  /* code token colours (github light) */
  .hljs-comment,.hljs-quote{color:#6e7781;font-style:italic}
  .hljs-keyword,.hljs-selector-tag,.hljs-doctag{color:#cf222e}
  .hljs-string,.hljs-regexp{color:#0a3069}
  .hljs-number,.hljs-literal,.hljs-attr{color:#0550ae}
  .hljs-title,.hljs-name,.hljs-section{color:#8250df}
  .hljs-built_in,.hljs-type,.hljs-symbol{color:#953800}
  .hljs-tag{color:#116329}
`;

function buildStandaloneHtml(title: string, bodyHtml: string): string {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${escapeHtml(title)}</title>
<link rel="stylesheet" href="${KATEX_CDN}" crossorigin="anonymous" />
<style>${DOCUMENT_CSS}</style>
</head>
<body>
<article class="markdown-body">
${bodyHtml}
</article>
</body>
</html>`;
}

export function downloadHtml(title: string, bodyHtml: string): void {
  const html = buildStandaloneHtml(title, bodyHtml);
  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  saveAs(blob, `${safeFileName(title)}.html`);
}

/** Open a clean, print-optimised window and trigger the browser's Save-as-PDF. */
export function printToPdf(title: string, bodyHtml: string): boolean {
  // NB: do NOT pass "noopener" here; it makes window.open() return null, which
  // previously left an empty blank tab and never wrote the document.
  const win = window.open("", "_blank", "width=900,height=1000");
  if (!win) return false; // popup blocked

  const html = buildStandaloneHtml(title, bodyHtml);
  win.document.open();
  win.document.write(html);
  win.document.close();
  win.document.title = title;

  const triggerPrint = () => {
    win.focus();
    win.print();
  };
  // Give fonts / the KaTeX stylesheet a moment to load before printing.
  if (win.document.readyState === "complete") {
    setTimeout(triggerPrint, 350);
  } else {
    win.addEventListener("load", () => setTimeout(triggerPrint, 350));
  }
  return true;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
