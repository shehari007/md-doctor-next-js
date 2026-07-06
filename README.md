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
- **Import & export**: import `.md` / `.html` (HTML is auto-converted to Markdown), and export polished **Markdown**, standalone **HTML**, or print-ready **PDF** in one click.
- **Private & offline-first**: documents are saved locally with **IndexedDB**, only after you grant permission. Nothing ever leaves your device.
- **4 languages + full RTL**: English, Türkçe, العربية, and اردو, with complete right-to-left support.
- **Gorgeous, responsive UI**: Material UI v9, Motion animations, light/dark themes, and a layout that adapts to any screen.

## 🧱 Tech stack (all latest)

| Area | Technology |
| --- | --- |
| Framework | **Next.js 16** (App Router, Turbopack, Proxy) · **React 19** |
| UI | **Material UI v9** · **Motion** (Framer Motion) · CSS logical properties for RTL |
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
│   ├── (site)/             # Marketing pages + footer (home, about, privacy, terms, contact)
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

## 📄 License

[MIT](LICENSE) © Muhammad Sheharyar Butt

<div align="center">
Made with ❤️ using Next.js, React & Material UI.
</div>
