import TurndownService from "turndown";
import { gfm } from "turndown-plugin-gfm";

let turndown: TurndownService | null = null;

function getTurndown(): TurndownService {
  if (turndown) return turndown;
  const service = new TurndownService({
    headingStyle: "atx",
    codeBlockStyle: "fenced",
    bulletListMarker: "-",
    emDelimiter: "*",
    strongDelimiter: "**",
  });
  service.use(gfm);
  turndown = service;
  return turndown;
}

export function htmlToMarkdown(html: string): string {
  return getTurndown().turndown(html).trim();
}

function looksLikeHtml(name: string, content: string): boolean {
  if (/\.html?$/i.test(name)) return true;
  const head = content.slice(0, 500).toLowerCase();
  return /<!doctype html|<html|<body|<div|<p>|<h[1-6]/.test(head);
}

/** Read an uploaded file and return Markdown, converting HTML when needed. */
export async function readFileAsMarkdown(file: File): Promise<string> {
  const text = await file.text();
  if (looksLikeHtml(file.name, text)) {
    // Only convert the <body> when a full document is supplied.
    const bodyMatch = text.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    return htmlToMarkdown(bodyMatch ? bodyMatch[1] : text);
  }
  return text;
}

export const ACCEPTED_IMPORT_TYPES = ".md,.markdown,.mdown,.mkd,.txt,.html,.htm";
