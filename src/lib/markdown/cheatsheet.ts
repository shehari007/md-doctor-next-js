/**
 * Cheat sheet content. Titles and explanations are translated in the
 * `cheatsheet.items.<id>` namespace; the Markdown sources are language-neutral
 * examples and are rendered on the server with the editor's own pipeline.
 */
export interface CheatSheetItem {
  id: string;
  source: string;
  /** Rendered with a static illustration instead of the Markdown pipeline. */
  illustration?: "mermaid";
}

export interface CheatSheetGroup {
  id: "basic" | "extended" | "advanced";
  items: CheatSheetItem[];
}

const FENCE = "```";

export const CHEAT_SHEET: CheatSheetGroup[] = [
  {
    id: "basic",
    items: [
      { id: "headings", source: "# Heading 1\n## Heading 2\n### Heading 3" },
      { id: "emphasis", source: "**Bold**, *italic* and ***both***." },
      {
        id: "blockquote",
        source: "> Markdown is intended to be as easy-to-read\n> and easy-to-write as is feasible.",
      },
      { id: "unordered", source: "- Milk\n- Bread\n  - Sourdough\n  - Rye\n- Coffee" },
      { id: "ordered", source: "1. Write\n2. Preview\n3. Export" },
      { id: "links", source: '[CommonMark](https://commonmark.org "The CommonMark spec")' },
      { id: "images", source: '![MD Doctor icon](/icon.svg "MD Doctor")' },
      { id: "inlineCode", source: "Run `npm run build` to compile." },
      { id: "rule", source: "Above the line\n\n---\n\nBelow the line" },
      { id: "escape", source: "\\*Not italic\\* and 1\\. not a list" },
    ],
  },
  {
    id: "extended",
    items: [
      { id: "strike", source: "~~Old price~~ New price" },
      { id: "tasks", source: "- [x] Draft\n- [x] Review\n- [ ] Publish" },
      {
        id: "tables",
        source:
          "| Format | Export | Notes      |\n| :----- | :----: | ---------: |\n| MD     |   ✓    | Plain text |\n| HTML   |   ✓    | Standalone |\n| PDF    |   ✓    | Via print  |",
      },
      {
        id: "codeBlock",
        source: `${FENCE}js\nconst greet = (name) => \`Hello, \${name}!\`;\nconsole.log(greet("Markdown"));\n${FENCE}`,
      },
      {
        id: "footnotes",
        source: "Markdown was created in 2004.[^1]\n\n[^1]: By John Gruber, with Aaron Swartz.",
      },
      { id: "autolinks", source: "Read https://commonmark.org or write to hello@example.com." },
    ],
  },
  {
    id: "advanced",
    items: [
      { id: "math", source: "Inline: $E = mc^2$\n\n$$\n\\int_0^1 x^2\\,dx = \\frac{1}{3}\n$$" },
      {
        id: "mermaid",
        source: `${FENCE}mermaid\nflowchart LR\n  A[Write] --> B[Preview] --> C[Export]\n${FENCE}`,
        illustration: "mermaid",
      },
      {
        id: "html",
        source:
          "Press <kbd>Ctrl</kbd> + <kbd>S</kbd> to save.\n\n<details>\n<summary>Show more</summary>\n\nHidden until opened.\n\n</details>",
      },
    ],
  },
];
