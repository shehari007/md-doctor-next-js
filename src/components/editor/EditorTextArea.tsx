"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import { Box, useTheme } from "@mui/material";
import { AnimatePresence } from "motion/react";
import { useTranslations } from "next-intl";
import { runAction, type EditorAction } from "@/lib/editor/commands";
import { getCaretCoordinates } from "@/lib/editor/caret";
import SlashMenu, {
  filterSlashItems,
  useSlashItems,
  type SlashItem,
} from "./SlashMenu";
import BubbleToolbar from "./BubbleToolbar";

const EDITOR_FONT =
  '"JetBrains Mono", "SFMono-Regular", ui-monospace, "Cascadia Code", Menlo, Consolas, monospace';
const PAD = 18;

interface SlashState {
  open: boolean;
  query: string;
  start: number;
  top: number;
  left: number;
}

interface BubbleState {
  open: boolean;
  top: number;
  left: number;
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export default function EditorTextArea({
  value,
  onChange,
  textareaRef,
  onRequestLink,
  onRequestImage,
}: {
  value: string;
  onChange: (value: string) => void;
  textareaRef: RefObject<HTMLTextAreaElement | null>;
  onRequestLink: () => void;
  onRequestImage: () => void;
}) {
  const t = useTranslations("editor");
  const slashItems = useSlashItems();
  const { direction } = useTheme();

  const containerRef = useRef<HTMLDivElement>(null);
  const mirrorRef = useRef<HTMLDivElement>(null);
  const gutterInnerRef = useRef<HTMLDivElement>(null);
  // Tracks the last slash query so we only reset the highlighted item when the
  // query actually changes; keyboard navigation must not snap back to the top.
  const slashQueryRef = useRef<string | null>(null);

  const [lineHeights, setLineHeights] = useState<number[]>([]);
  const [lineHeightPx, setLineHeightPx] = useState(24);
  const [slash, setSlash] = useState<SlashState>({
    open: false,
    query: "",
    start: 0,
    top: 0,
    left: 0,
  });
  const [activeIndex, setActiveIndex] = useState(0);
  const [bubble, setBubble] = useState<BubbleState>({ open: false, top: 0, left: 0 });

  const filtered = slash.open ? filterSlashItems(slashItems, slash.query) : [];

  /* ---------------------------------------------------------------- gutter */
  const measure = useCallback(() => {
    const ta = textareaRef.current;
    const mirror = mirrorRef.current;
    if (!ta || !mirror) return;
    const cs = getComputedStyle(ta);
    const lh = parseFloat(cs.lineHeight) || 24;
    setLineHeightPx(lh);
    mirror.style.width = `${ta.clientWidth}px`;
    mirror.style.paddingLeft = cs.paddingLeft;
    mirror.style.paddingRight = cs.paddingRight;
    mirror.style.fontFamily = cs.fontFamily;
    mirror.style.fontSize = cs.fontSize;
    mirror.style.lineHeight = cs.lineHeight;
    mirror.style.letterSpacing = cs.letterSpacing;
    mirror.style.tabSize = cs.tabSize;
    mirror.style.direction = cs.direction;

    const lines = value.split("\n");
    mirror.innerHTML = lines
      .map((line) => `<div>${escapeHtml(line) || "&#8203;"}</div>`)
      .join("");
    const heights = Array.from(mirror.children).map(
      (c) => (c as HTMLElement).offsetHeight,
    );
    setLineHeights(heights);
  }, [value, textareaRef]);

  useLayoutEffect(() => {
    const id = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(id);
  }, [measure]);

  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(ta);
    return () => ro.disconnect();
  }, [measure, textareaRef]);

  const syncScroll = useCallback(() => {
    const ta = textareaRef.current;
    if (ta && gutterInnerRef.current) {
      gutterInnerRef.current.style.transform = `translateY(${-ta.scrollTop}px)`;
    }
  }, [textareaRef]);

  /* ----------------------------------------------------------- detections */
  const closeOverlays = useCallback(() => {
    setSlash((s) => (s.open ? { ...s, open: false } : s));
    setBubble((b) => (b.open ? { ...b, open: false } : b));
  }, []);

  const detectContext = useCallback(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    const { value: val, selectionStart, selectionEnd } = ta;

    // Slash menu: a "/" at line start or after whitespace, up to the caret.
    if (selectionStart === selectionEnd) {
      const before = val.slice(0, selectionStart);
      const m = before.match(/(?:^|\s)\/([^\s/]*)$/);
      if (m) {
        const start = selectionStart - m[1].length - 1;
        const coords = getCaretCoordinates(ta, start);
        const MENU_W = 300;
        // In RTL the menu should grow leftwards from the caret (right edge at
        // the caret); in LTR it grows rightwards.
        let menuLeft = coords.left - ta.scrollLeft;
        if (direction === "rtl") menuLeft -= MENU_W;
        menuLeft = Math.max(8, Math.min(menuLeft, ta.clientWidth - MENU_W - 8));
        setSlash({
          open: true,
          query: m[1],
          start,
          top: coords.top - ta.scrollTop + coords.height + 6,
          left: menuLeft,
        });
        if (slashQueryRef.current !== m[1]) {
          setActiveIndex(0);
          slashQueryRef.current = m[1];
        }
        setBubble((b) => (b.open ? { ...b, open: false } : b));
        return;
      }
    }
    slashQueryRef.current = null;
    setSlash((s) => (s.open ? { ...s, open: false } : s));

    // Bubble toolbar on a non-empty selection.
    if (selectionEnd > selectionStart) {
      const startC = getCaretCoordinates(ta, selectionStart);
      const endC = getCaretCoordinates(ta, selectionEnd);
      const sameLine = Math.abs(startC.top - endC.top) < 2;
      const left = sameLine
        ? (startC.left + endC.left) / 2
        : startC.left;
      let top = startC.top - ta.scrollTop - 46;
      if (top < 4) top = endC.top - ta.scrollTop + endC.height + 8;
      setBubble({
        open: true,
        top,
        left: Math.max(60, Math.min(left - ta.scrollLeft, ta.clientWidth - 40)),
      });
    } else {
      setBubble((b) => (b.open ? { ...b, open: false } : b));
    }
  }, [textareaRef, direction]);

  /* ------------------------------------------------------------- handlers */
  const applyAction = useCallback(
    (action: EditorAction) => {
      const ta = textareaRef.current;
      if (!ta) return;
      runAction(ta, action);
      requestAnimationFrame(detectContext);
    },
    [detectContext, textareaRef],
  );

  const selectSlashItem = useCallback(
    (item: SlashItem) => {
      const ta = textareaRef.current;
      if (!ta) return;
      // Remove the "/query" trigger text first (kept undoable).
      ta.focus();
      ta.setSelectionRange(slash.start, ta.selectionStart);
      document.execCommand("insertText", false, "");
      setSlash((s) => ({ ...s, open: false }));

      if (item.special === "link") {
        onRequestLink();
      } else if (item.special === "image") {
        onRequestImage();
      } else if (item.action) {
        runAction(ta, item.action);
      }
    },
    [slash.start, onRequestLink, onRequestImage, textareaRef],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      const ta = e.currentTarget;

      if (slash.open && filtered.length > 0) {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          setActiveIndex((i) => (i + 1) % filtered.length);
          return;
        }
        if (e.key === "ArrowUp") {
          e.preventDefault();
          setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length);
          return;
        }
        if (e.key === "Enter" || e.key === "Tab") {
          e.preventDefault();
          selectSlashItem(filtered[activeIndex]);
          return;
        }
        if (e.key === "Escape") {
          e.preventDefault();
          setSlash((s) => ({ ...s, open: false }));
          return;
        }
      }

      // Formatting shortcuts.
      if ((e.ctrlKey || e.metaKey) && !e.altKey) {
        const k = e.key.toLowerCase();
        if (k === "b") {
          e.preventDefault();
          runAction(ta, "bold");
          return;
        }
        if (k === "i") {
          e.preventDefault();
          runAction(ta, "italic");
          return;
        }
        if (k === "k") {
          e.preventDefault();
          onRequestLink();
          return;
        }
      }

      // Tab → soft indent (two spaces), preserving native undo.
      if (e.key === "Tab" && !slash.open) {
        e.preventDefault();
        ta.focus();
        document.execCommand("insertText", false, "  ");
        return;
      }

      // Enter → continue / exit lists.
      if (e.key === "Enter" && !e.shiftKey && !slash.open) {
        const { value: val, selectionStart } = ta;
        const lineStart = val.lastIndexOf("\n", selectionStart - 1) + 1;
        const line = val.slice(lineStart, selectionStart);
        const m = line.match(/^(\s*)(- \[[ xX]\] |[-*+] |\d+\. )(.*)$/);
        if (m) {
          e.preventDefault();
          const [, indent, marker, content] = m;
          if (content.trim() === "") {
            // Empty item → break out of the list.
            ta.setSelectionRange(lineStart, selectionStart);
            document.execCommand("insertText", false, indent);
            return;
          }
          let nextMarker = marker;
          const ordered = marker.match(/^(\d+)\. $/);
          if (ordered) nextMarker = `${parseInt(ordered[1], 10) + 1}. `;
          if (/^- \[[ xX]\] $/.test(marker)) nextMarker = "- [ ] ";
          document.execCommand("insertText", false, `\n${indent}${nextMarker}`);
          return;
        }
      }
    },
    [slash.open, filtered, activeIndex, selectSlashItem, onRequestLink],
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      onChange(e.target.value);
      requestAnimationFrame(detectContext);
    },
    [onChange, detectContext],
  );

  useEffect(() => {
    if (activeIndex >= filtered.length) setActiveIndex(0);
  }, [filtered.length, activeIndex]);

  return (
    <Box
      ref={containerRef}
      sx={{ position: "relative", flex: 1, minHeight: 0, display: "flex" }}
    >
      {/* Line-number gutter */}
      <Box
        sx={{
          width: 52,
          flexShrink: 0,
          overflow: "hidden",
          borderInlineEnd: "1px solid",
          borderColor: "divider",
          bgcolor: (theme) =>
            theme.palette.mode === "light"
              ? "rgba(24,27,52,0.015)"
              : "rgba(255,255,255,0.015)",
          userSelect: "none",
        }}
        aria-hidden
      >
        <Box ref={gutterInnerRef} sx={{ pt: `${PAD}px`, willChange: "transform" }}>
          {lineHeights.map((h, i) => (
            <Box
              key={i}
              sx={{
                height: h,
                px: 1,
                textAlign: "end",
                color: "text.disabled",
                fontFamily: EDITOR_FONT,
                fontSize: "0.78rem",
                lineHeight: `${lineHeightPx}px`,
              }}
            >
              {i + 1}
            </Box>
          ))}
        </Box>
      </Box>

      {/* Text input + overlays */}
      <Box sx={{ position: "relative", flex: 1, minHeight: 0 }}>
        <Box
          component="textarea"
          ref={textareaRef}
          value={value}
          spellCheck={false}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onScroll={syncScroll}
          onClick={detectContext}
          onKeyUp={detectContext}
          onSelect={detectContext}
          onBlur={() => setTimeout(closeOverlays, 120)}
          placeholder={t("placeholder")}
          dir={direction}
          sx={{
            width: "100%",
            height: "100%",
            resize: "none",
            border: "none",
            outline: "none",
            display: "block",
            background: "transparent",
            color: "text.primary",
            fontFamily: EDITOR_FONT,
            fontSize: "0.95rem",
            lineHeight: 1.7,
            p: `${PAD}px`,
            boxSizing: "border-box",
            whiteSpace: "pre-wrap",
            overflowWrap: "anywhere",
            caretColor: "var(--mui-palette-primary-main)",
            "&::placeholder": { color: "text.disabled" },
          }}
        />

        {/* Hidden mirror used to measure per-line heights for the gutter. */}
        <Box
          ref={mirrorRef}
          aria-hidden
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            visibility: "hidden",
            pointerEvents: "none",
            whiteSpace: "pre-wrap",
            overflowWrap: "anywhere",
            boxSizing: "border-box",
            zIndex: -1,
          }}
        />

        <AnimatePresence>
          {slash.open && (
            <SlashMenu
              key="slash"
              items={filtered}
              activeIndex={activeIndex}
              position={{ top: slash.top, left: slash.left }}
              onHover={setActiveIndex}
              onSelect={selectSlashItem}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {bubble.open && !slash.open && (
            <BubbleToolbar
              key="bubble"
              position={{ top: bubble.top, left: bubble.left }}
              onAction={applyAction}
              onLink={onRequestLink}
            />
          )}
        </AnimatePresence>
      </Box>
    </Box>
  );
}
