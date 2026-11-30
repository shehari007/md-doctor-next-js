<div align="center">

# 🩺 MD Doctor

### The professional Markdown workspace for writing, editing and exporting beautiful Markdown right in your browser

Free · Open source · Offline-first · Multilingual

</div>

---

## ✨ Features

- **Hand-built editor**: a custom Markdown editor written from scratch (no Monaco/CodeMirror/TipTap). Line numbers, smart list continuation, auto-indent, and native undo/redo.
- **Quick actions at your cursor**: press <kbd>/</kbd> for an insert menu right where you type, or select text for a floating format bar. Plus <kbd>Ctrl/⌘</kbd>+<kbd>B</kbd>/<kbd>I</kbd>/<kbd>K</kbd> shortcuts.
- **Rich live preview**: GitHub-Flavored Markdown, tables, task lists, **KaTeX** math, **Mermaid** diagrams, and syntax-highlighted code, rendered as you type.
- **Import & export**: import `.md` / `.html` (HTML is auto-converted to Markdown) from the toolbar, by dropping a file onto the editor, or with **Open a .md file** on the homepage; export polished **Markdown**, standalone **HTML**, or print-ready **PDF** in one click.
- **Markdown cheat sheet**: `/markdown-cheat-sheet` documents every supported syntax with server-rendered examples you can copy or open straight in the editor.
- **Private & offline-first**: documents are saved locally with **IndexedDB**, only after you grant permission. Nothing ever leaves your device.
- **4 languages + full RTL**: English, Türkçe, العربية, and اردو, with complete right-to-left support.
- **Paper-and-ink design**: an editorial theme (Newsreader, Instrument Sans, JetBrains Mono) with light/dark schemes that follow the OS preference and apply before first paint.
- **Fast & search-friendly**: every page is statically prerendered; marketing pages are Server Components that ship almost no JavaScript; self-hosted fonts; per-page canonical + hreflang, JSON-LD (WebApplication, FAQPage, TechArticle, BreadcrumbList), sitemap, `robots.txt` and `llms.txt`.

## 🧱 Tech stack (all latest)

| Area | Technology |
| --- | --- |
| Framework | **Next.js 16** (App Router, Turbopack, Proxy) · **React 19** |
| UI | **Material UI v9** (CSS-variables colour schemes) · **Motion** (editor overlays) · CSS logical properties for RTL |
| Fonts | `next/font` — Newsreader · Instrument Sans · JetBrains Mono · Noto Naskh Arabic |
| i18n | **next-intl v4** (en / tr / ar / ur) |
| Markdown | react-markdown · remark-gfm · remark-math · rehype-katex · rehype-highlight · rehype-raw |
| Diagrams / math | Mermaid · KaTeX |
| Storage | Dexie (IndexedDB) with consent |
| Import/Export | turndown (+gfm) · file-saver · print-to-PDF |
| Language | TypeScript (strict) |

## 🚀 Getting started

```bash
npm install
npm run dev      # http://localhost:3000  (redirects to /en)
```

Build & run in production:

```bash
npm run build
npm run start
```

Type-check only:

```bash
npm run typecheck
```

## 🗂️ Project structure

```
src/
├── app/[locale]/           # Localized routes (App Router)
│   ├── (site)/             # Marketing pages + footer (home, cheat sheet, about, privacy, terms, contact)
│   ├── editor/             # The full-screen editor
│   ├── layout.tsx          # <html dir>, providers, header
│   └── not-found.tsx
├── components/
│   ├── editor/             # Custom editor: textarea, toolbar, slash menu, bubble bar, preview
│   ├── layout/             # Header, Footer, logo, theme + language switchers
│   └── marketing/          # Hero, features, showcase, legal & contact content
├── i18n/                   # next-intl routing / navigation / request config
├── lib/
│   ├── editor/             # Markdown command engine + caret geometry
│   ├── export/ · import/   # PDF/HTML/MD exporters and importer
│   ├── markdown/           # Stats + starter document
│   └── storage/            # Dexie DB + consent provider
├── messages/               # en.json · tr.json · ar.json · ur.json
├── theme/                  # MUI theme + registry (light/dark, direction)
└── proxy.ts                # next-intl locale routing
```

## ⚙️ Configuration

Author and repository links live in [`src/lib/config.ts`](src/lib/config.ts). Update the
`authorHandle` / `repoUrl` / `email` to point at your own GitHub account.

Optional environment variables:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public origin used for canonical URLs, the sitemap and Open Graph tags |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console ownership token |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Bing Webmaster Tools ownership token |

## 📄 License

[MIT](LICENSE) © Muhammad Sheharyar Butt

<div align="center">
Made with ❤️ using Next.js, React & Material UI.
</div>
