/**
 * Hands a document to the editor across a client-side navigation — used by
 * "Open a .md file" on the homepage and "Try in editor" on the cheat sheet.
 *
 * sessionStorage keeps it private to this tab (nothing in the URL, nothing
 * sent anywhere) and the editor consumes it exactly once on mount.
 */
const KEY = "md-doctor:handoff";

export function stashDocument(markdown: string): boolean {
  try {
    sessionStorage.setItem(KEY, markdown);
    return true;
  } catch {
    return false;
  }
}

export function takeStashedDocument(): string | null {
  try {
    const value = sessionStorage.getItem(KEY);
    if (value !== null) sessionStorage.removeItem(KEY);
    return value;
  } catch {
    return null;
  }
}
