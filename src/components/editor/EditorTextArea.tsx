"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import { Box, useMediaQuery, useTheme } from "@mui/material";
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

const EDITOR_FONT = "var(--md-font-mono)";
const PAD = 18;

interface SlashState {
  open: boolean;
  query: string;
  start: number;
  top: number | null;
  bottom: number | null;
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
  const theme = useTheme();
  const { direction } = theme;
  // On touch devices the OS shows its own selection handles + callout menu;
  // our bubble toolbar fights it, so we only offer the bubble to fine pointers.
  const coarsePointer = useMediaQuery("(pointer: coarse)");
  // The gutter is CSS-hidden on xs; skip its per-line measurement there too.
  const showGutter = useMediaQuery(theme.breakpoints.up("sm"));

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
    bottom: null,
    left: 0,
  });
  const [activeIndex, setActiveIndex] = useState(0);
  const [bubble, setBubble] = useState<BubbleState>({ open: false, top: 0, left: 0 });

  const filtered = slash.open ? filterSlashItems(slashItems, slash.query) : [];

  /* ---------------------------------------------------------------- gutter */
  const measure = useCallback(() => {
    const ta = textareaRef.current;
    const mirror = mirrorRef.current;
    if (!ta || !mirror || !showGutter) return;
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
  }, [value, textareaRef, showGutter]);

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
        const MENU_H = 330; // upper bound incl. hint header
        // In RTL the menu should grow leftwards from the caret (right edge at
        // the caret); in LTR it grows rightwards.
        let menuLeft = coords.left - ta.scrollLeft;
        if (direction === "rtl") menuLeft -= MENU_W;
        menuLeft = Math.max(8, Math.min(menuLeft, ta.clientWidth - MENU_W - 8));
        // Open above the caret when the menu wouldn't fit below (small screens,
        // caret near the bottom, on-screen keyboard) but does fit above. iOS
        // overlays the keyboard without resizing the layout, so also cap the
        // visible height by the visual viewport.
        const caretTop = coords.top - ta.scrollTop;
        const below = caretTop + coords.height + 6;
        let visibleH = ta.clientHeight;
        const vv = window.visualViewport;
        if (vv) {
          const rect = ta.getBoundingClientRect();
          visibleH = Math.min(visibleH, vv.offsetTop + vv.height - rect.top);
        }
        // If neither side fully fits (tiny visual viewport), pick the roomier
        // side — a partially clipped menu above beats one hidden under the
        // keyboard below.
        const spaceBelow = visibleH - below;
        const openAbove = spaceBelow < MENU_H && caretTop - 6 > spaceBelow;
        setSlash({
          open: true,
          query: m[1],
          start,
          top: openAbove ? null : below,
          bottom: openAbove ? ta.clientHeight - caretTop + 6 : null,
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

    // Bubble toolbar on a non-empty selection (fine pointers only).
    if (selectionEnd > selectionStart && !coarsePointer) {
      const startC = getCaretCoordinates(ta, selectionStart);
      const endC = getCaretCoordinates(ta, selectionEnd);
      const sameLine = Math.abs(startC.top - endC.top) < 2;
      const left = sameLine
        ? (startC.left + endC.left) / 2
        : startC.left;
      let top = startC.top - ta.scrollTop - 46;
      if (top < 4) top = endC.top - ta.scrollTop + endC.height + 8;
      // The bubble is centered on `left`, so clamp by its half-width to keep
      // it fully inside the pane.
      const BUBBLE_HALF = 115;
      setBubble({
        open: true,
        top,
        left: Math.max(
          BUBBLE_HALF + 8,
          Math.min(left - ta.scrollLeft, ta.clientWidth - BUBBLE_HALF - 8),
        ),
      });
    } else {
      setBubble((b) => (b.open ? { ...b, open: false } : b));
    }
  }, [textareaRef, direction, coarsePointer]);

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

  // If the pointer type flips to coarse (2-in-1 entering tablet mode), close
  // any bubble left open — detectContext only runs on the next textarea event.
  useEffect(() => {
    if (coarsePointer) setBubble((b) => (b.open ? { ...b, open: false } : b));
  }, [coarsePointer]);

  return (
    <Box
      ref={containerRef}
      sx={{ position: "relative", flex: 1, minHeight: 0, display: "flex" }}
    >
      {/* Line-number gutter — hidden on phones where width is scarce. */}
      <Box
        sx={{
          width: 52,
          flexShrink: 0,
          display: { xs: "none", sm: "block" },
          overflow: "hidden",
          borderInlineEnd: "1px solid",
          borderColor: "divider",
          bgcolor: "var(--md-subtle-2)",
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
          // Mobile keyboards must not "help" with Markdown source: no
          // auto-capitalized list items, no autocorrected slash commands.
          autoCapitalize="none"
          autoCorrect="off"
          autoComplete="off"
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
            // Never below 16px on small screens — iOS Safari auto-zooms the
            // page when focusing an input with a smaller font.
            fontSize: { xs: 16, md: "0.95rem" },
            lineHeight: 1.7,
            p: `${PAD}px`,
            boxSizing: "border-box",
            whiteSpace: "pre-wrap",
            overflowWrap: "anywhere",
            caretColor: "var(--mui-palette-primary-main)",
            "&::placeholder": { color: "text.disabled" },
          }}
        />

        {/* Hidden mirror used to measure per-line heights for the gutter.
            Clipped to the pane so a long document's mirror can't extend the
            page's scrollable area. */}
        <Box
          aria-hidden
          sx={{
            position: "absolute",
            inset: 0,
            overflow: "hidden",
            visibility: "hidden",
            pointerEvents: "none",
            zIndex: -1,
          }}
        >
          <Box
            ref={mirrorRef}
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              whiteSpace: "pre-wrap",
              overflowWrap: "anywhere",
              boxSizing: "border-box",
            }}
          />
        </Box>

        <AnimatePresence>
          {slash.open && (
            <SlashMenu
              key="slash"
              items={filtered}
              activeIndex={activeIndex}
              position={{ top: slash.top, bottom: slash.bottom, left: slash.left }}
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
