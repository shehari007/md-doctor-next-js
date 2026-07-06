/**
 * Editing primitives that operate directly on a <textarea>. All mutations go
 * through `insertText` (execCommand) so the browser's native undo / redo stack
 * stays intact, so no custom history is needed.
 */

export type EditorAction =
  | "bold"
  | "italic"
  | "strike"
  | "code"
  | "h1"
  | "h2"
  | "h3"
  | "quote"
  | "ul"
  | "ol"
  | "task"
  | "codeblock"
  | "table"
  | "hr"
  | "math";

interface State {
  value: string;
  start: number;
  end: number;
  selected: string;
}

function getState(ta: HTMLTextAreaElement): State {
  const { value, selectionStart, selectionEnd } = ta;
  return {
    value,
    start: selectionStart,
    end: selectionEnd,
    selected: value.slice(selectionStart, selectionEnd),
  };
}

function insertText(ta: HTMLTextAreaElement, text: string): boolean {
  ta.focus();
  const ok = document.execCommand("insertText", false, text);
  if (!ok) {
    // Fallback for environments without execCommand support.
    const { selectionStart, selectionEnd, value } = ta;
    const next = value.slice(0, selectionStart) + text + value.slice(selectionEnd);
    const setter = Object.getOwnPropertyDescriptor(
      HTMLTextAreaElement.prototype,
      "value",
    )?.set;
    setter?.call(ta, next);
    ta.dispatchEvent(new Event("input", { bubbles: true }));
    const caret = selectionStart + text.length;
    ta.setSelectionRange(caret, caret);
  }
  return ok;
}

function replaceRange(
  ta: HTMLTextAreaElement,
  from: number,
  to: number,
  text: string,
) {
  ta.focus();
  ta.setSelectionRange(from, to);
  insertText(ta, text);
}

/** Wrap the selection (or a placeholder) with `before`/`after`, toggling off if already wrapped. */
export function surround(
  ta: HTMLTextAreaElement,
  before: string,
  after: string,
  placeholder = "",
) {
  const { value, start, end, selected } = getState(ta);
  const hasWrap =
    value.slice(start - before.length, start) === before &&
    value.slice(end, end + after.length) === after;

  if (hasWrap) {
    // Remove the surrounding markers.
    replaceRange(ta, start - before.length, end + after.length, selected);
    ta.setSelectionRange(start - before.length, end - before.length);
    return;
  }

  const body = selected || placeholder;
  replaceRange(ta, start, end, before + body + after);
  const s = start + before.length;
  ta.setSelectionRange(s, s + body.length);
}

function lineBounds(value: string, start: number, end: number) {
  const from = value.lastIndexOf("\n", start - 1) + 1;
  let to = value.indexOf("\n", end);
  if (to === -1) to = value.length;
  return { from, to };
}

/** Apply / toggle a per-line prefix across the selected lines. */
export function toggleLinePrefix(
  ta: HTMLTextAreaElement,
  makePrefix: (index: number) => string,
  matcher: RegExp,
) {
  const { value, start, end } = getState(ta);
  const { from, to } = lineBounds(value, start, end);
  const block = value.slice(from, to);
  const lines = block.split("\n");
  const allPrefixed = lines.every((l) => matcher.test(l) || l.trim() === "");

  const next = lines
    .map((line, i) => {
      if (line.trim() === "") return line;
      if (allPrefixed) return line.replace(matcher, "");
      return makePrefix(i) + line.replace(matcher, "");
    })
    .join("\n");

  replaceRange(ta, from, to, next);
  ta.setSelectionRange(from, from + next.length);
}

/** Insert a block on its own lines, optionally selecting a placeholder inside it. */
export function insertBlock(
  ta: HTMLTextAreaElement,
  block: string,
  select?: { token: string },
) {
  const { value, start } = getState(ta);
  const before = value.slice(0, start);
  const needsLead = before.length > 0 && !before.endsWith("\n\n");
  const lead = before.length === 0 ? "" : before.endsWith("\n") ? "\n" : "\n\n";
  const text = (needsLead ? lead : "") + block;

  const insertionStart = start + (needsLead ? lead.length : 0);
  replaceRange(ta, start, ta.selectionEnd, text);

  if (select) {
    const idx = block.indexOf(select.token);
    if (idx >= 0) {
      const s = insertionStart + idx;
      ta.setSelectionRange(s, s + select.token.length);
      return;
    }
  }
  const caret = start + text.length;
  ta.setSelectionRange(caret, caret);
}

const TABLE_SNIPPET = `| Column A | Column B | Column C |
| :------- | :------: | -------: |
| Cell     | Cell     | Cell     |
| Cell     | Cell     | Cell     |`;

export function insertLink(ta: HTMLTextAreaElement, text: string, url: string) {
  const label = text || "link";
  const { start, end } = getState(ta);
  replaceRange(ta, start, end, `[${label}](${url})`);
}

export function insertImage(ta: HTMLTextAreaElement, alt: string, url: string) {
  const { start, end } = getState(ta);
  replaceRange(ta, start, end, `![${alt}](${url})`);
}

/** Central dispatcher used by the toolbar and the slash menu. */
export function runAction(ta: HTMLTextAreaElement, action: EditorAction) {
  switch (action) {
    case "bold":
      return surround(ta, "**", "**", "bold text");
    case "italic":
      return surround(ta, "*", "*", "italic text");
    case "strike":
      return surround(ta, "~~", "~~", "strikethrough");
    case "code":
      return surround(ta, "`", "`", "code");
    case "h1":
      return toggleLinePrefix(ta, () => "# ", /^#{1,6}\s+/);
    case "h2":
      return toggleLinePrefix(ta, () => "## ", /^#{1,6}\s+/);
    case "h3":
      return toggleLinePrefix(ta, () => "### ", /^#{1,6}\s+/);
    case "quote":
      return toggleLinePrefix(ta, () => "> ", /^>\s?/);
    case "ul":
      return toggleLinePrefix(ta, () => "- ", /^[-*+]\s+/);
    case "ol":
      return toggleLinePrefix(ta, (i) => `${i + 1}. `, /^\d+\.\s+/);
    case "task":
      return toggleLinePrefix(ta, () => "- [ ] ", /^-\s\[[ xX]\]\s+/);
    case "codeblock":
      return insertBlock(ta, "```language\ncode\n```", { token: "code" });
    case "table":
      return insertBlock(ta, TABLE_SNIPPET);
    case "hr":
      return insertBlock(ta, "---");
    case "math":
      return insertBlock(ta, "$$\n\\int_a^b f(x)\\,dx\n$$", { token: "\\int_a^b f(x)\\,dx" });
  }
}
