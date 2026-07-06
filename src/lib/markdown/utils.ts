export interface DocStats {
  words: number;
  characters: number;
  lines: number;
  readingMinutes: number;
}

const WORDS_PER_MINUTE = 200;

export function getStats(text: string): DocStats {
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).filter(Boolean).length : 0;
  return {
    words,
    characters: text.length,
    lines: text.length ? text.split(/\r\n|\r|\n/).length : 0,
    readingMinutes: Math.max(1, Math.ceil(words / WORDS_PER_MINUTE)),
  };
}

/** Derive a document title from its first heading or first non-empty line. */
export function deriveTitle(text: string, fallback: string): string {
  const lines = text.split(/\r\n|\r|\n/);
  for (const line of lines) {
    const heading = line.match(/^#{1,6}\s+(.+?)\s*#*\s*$/);
    if (heading) return heading[1].trim().slice(0, 80);
  }
  for (const line of lines) {
    const clean = line.replace(/[#>*_`~\-]/g, "").trim();
    if (clean) return clean.slice(0, 80);
  }
  return fallback;
}

export const STARTER_DOC = `# Welcome to MD Doctor 👋

**MD Doctor** is a hand-built Markdown workspace. Everything you see on the
right updates live as you type. Try it out, then clear this and start your own.

> Tip: press **/** on an empty line for the quick insert menu, or **select
> text** to reveal the floating format bar.

## ✍️ Rich formatting

You can write **bold**, *italic*, ~~strikethrough~~, \`inline code\`, and
[links](https://github.com). Combine them however you like.

### Lists & tasks

- Fully offline & private
- Import & export in one click
- Works in 4 languages

1. Write Markdown
2. See it rendered
3. Export anywhere

- [x] Custom editor, no third-party engine
- [x] Live preview
- [ ] Your first document

## 📊 Tables

| Feature        | Markdown | HTML | PDF |
| :------------- | :------: | :--: | :-: |
| Export         |    ✅    |  ✅  | ✅  |
| Import         |    ✅    |  ✅  | ✕   |
| Offline saving |    ✅    |  ✕   | ✕   |

## 💻 Code with highlighting

\`\`\`ts
function greet(name: string): string {
  return \`Hello, \${name}! Welcome to MD Doctor.\`;
}

console.log(greet("world"));
\`\`\`

## 🧮 Math (KaTeX)

Inline math like $E = mc^2$ works, and so do display equations:

$$
\\int_{a}^{b} f(x)\\,dx = F(b) - F(a)
$$

## 📈 Diagrams (Mermaid)

\`\`\`mermaid
flowchart LR
  A[Write] --> B{Preview}
  B -->|looks good| C[Export]
  B -->|needs work| A
\`\`\`

---

Made with ❤️. Now delete everything and write something great.
`;
