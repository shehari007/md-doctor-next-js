"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Box, Paper, Typography } from "@mui/material";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import FormatListBulletedRounded from "@mui/icons-material/FormatListBulletedRounded";
import FormatListNumberedRounded from "@mui/icons-material/FormatListNumberedRounded";
import ChecklistRounded from "@mui/icons-material/ChecklistRounded";
import FormatQuoteRounded from "@mui/icons-material/FormatQuoteRounded";
import DataObjectRounded from "@mui/icons-material/DataObjectRounded";
import TableChartRounded from "@mui/icons-material/TableChartRounded";
import HorizontalRuleRounded from "@mui/icons-material/HorizontalRuleRounded";
import FunctionsRounded from "@mui/icons-material/FunctionsRounded";
import LinkRounded from "@mui/icons-material/LinkRounded";
import ImageRounded from "@mui/icons-material/ImageRounded";
import type { EditorAction } from "@/lib/editor/commands";

export interface SlashItem {
  id: string;
  action?: EditorAction;
  special?: "link" | "image";
  label: string;
  description: string;
  icon: ReactNode;
  keywords: string[];
}

function HeadingIcon({ level }: { level: number }) {
  return (
    <Box
      sx={{
        fontWeight: 800,
        fontSize: level === 1 ? "0.92rem" : level === 2 ? "0.82rem" : "0.72rem",
        lineHeight: 1,
      }}
    >
      H{level}
    </Box>
  );
}

export function useSlashItems(): SlashItem[] {
  const t = useTranslations("editor.slash");
  const tt = useTranslations("editor.toolbar");

  return [
    {
      id: "h1",
      action: "h1",
      label: tt("heading1"),
      description: t("heading1Desc"),
      icon: <HeadingIcon level={1} />,
      keywords: ["h1", "heading", "title", "#"],
    },
    {
      id: "h2",
      action: "h2",
      label: tt("heading2"),
      description: t("heading2Desc"),
      icon: <HeadingIcon level={2} />,
      keywords: ["h2", "heading", "subtitle", "##"],
    },
    {
      id: "h3",
      action: "h3",
      label: tt("heading3"),
      description: t("heading3Desc"),
      icon: <HeadingIcon level={3} />,
      keywords: ["h3", "heading", "###"],
    },
    {
      id: "ul",
      action: "ul",
      label: tt("bulletList"),
      description: t("bulletListDesc"),
      icon: <FormatListBulletedRounded fontSize="small" />,
      keywords: ["ul", "bullet", "list", "unordered", "-"],
    },
    {
      id: "ol",
      action: "ol",
      label: tt("orderedList"),
      description: t("orderedListDesc"),
      icon: <FormatListNumberedRounded fontSize="small" />,
      keywords: ["ol", "number", "ordered", "list", "1."],
    },
    {
      id: "task",
      action: "task",
      label: tt("taskList"),
      description: t("taskListDesc"),
      icon: <ChecklistRounded fontSize="small" />,
      keywords: ["task", "todo", "checkbox", "checklist"],
    },
    {
      id: "quote",
      action: "quote",
      label: tt("quote"),
      description: t("quoteDesc"),
      icon: <FormatQuoteRounded fontSize="small" />,
      keywords: ["quote", "blockquote", ">"],
    },
    {
      id: "codeblock",
      action: "codeblock",
      label: tt("codeBlock"),
      description: t("codeBlockDesc"),
      icon: <DataObjectRounded fontSize="small" />,
      keywords: ["code", "codeblock", "snippet", "```"],
    },
    {
      id: "table",
      action: "table",
      label: tt("table"),
      description: t("tableDesc"),
      icon: <TableChartRounded fontSize="small" />,
      keywords: ["table", "grid", "rows"],
    },
    {
      id: "math",
      action: "math",
      label: tt("math"),
      description: t("mathDesc"),
      icon: <FunctionsRounded fontSize="small" />,
      keywords: ["math", "latex", "katex", "equation", "formula"],
    },
    {
      id: "hr",
      action: "hr",
      label: tt("divider"),
      description: t("dividerDesc"),
      icon: <HorizontalRuleRounded fontSize="small" />,
      keywords: ["divider", "hr", "rule", "---", "separator"],
    },
    {
      id: "link",
      special: "link",
      label: tt("link"),
      description: t("linkDesc"),
      icon: <LinkRounded fontSize="small" />,
      keywords: ["link", "url", "href", "anchor"],
    },
    {
      id: "image",
      special: "image",
      label: tt("image"),
      description: t("imageDesc"),
      icon: <ImageRounded fontSize="small" />,
      keywords: ["image", "img", "picture", "photo"],
    },
  ];
}

export function filterSlashItems(items: SlashItem[], query: string): SlashItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return items;
  return items.filter(
    (item) =>
      item.label.toLowerCase().includes(q) ||
      item.keywords.some((k) => k.toLowerCase().includes(q)),
  );
}

interface MenuProps {
  items: SlashItem[];
  activeIndex: number;
  /* Anchored either below the caret (top) or above it (bottom). */
  position: { top: number | null; bottom: number | null; left: number };
  onHover: (index: number) => void;
  onSelect: (item: SlashItem) => void;
}

export default function SlashMenu({
  items,
  activeIndex,
  position,
  onHover,
  onSelect,
}: MenuProps) {
  const t = useTranslations("editor.slash");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(
      `[data-index="${activeIndex}"]`,
    );
    el?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 6, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.14 }}
      sx={{
        position: "absolute",
        top: position.top ?? "auto",
        bottom: position.bottom ?? "auto",
        left: position.left,
        zIndex: 30,
        width: 300,
        maxWidth: "calc(100% - 24px)",
      }}
    >
      <Paper
        elevation={10}
        sx={{
          borderRadius: 2.5,
          border: "1px solid",
          borderColor: "divider",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            px: 1.5,
            py: 0.8,
            borderBottom: "1px solid",
            borderColor: "divider",
          }}
        >
          <Typography variant="caption" color="text.secondary">
            {t("hint")}
          </Typography>
        </Box>
        <Box ref={listRef} sx={{ maxHeight: 264, overflowY: "auto", py: 0.5 }}>
          {items.length === 0 && (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ px: 2, py: 1.5 }}
            >
              {t("empty")}
            </Typography>
          )}
          {items.map((item, index) => {
            const active = index === activeIndex;
            return (
              <Box
                key={item.id}
                data-index={index}
                onMouseEnter={() => onHover(index)}
                onMouseDown={(e) => {
                  e.preventDefault();
                  onSelect(item);
                }}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  mx: 0.5,
                  px: 1.2,
                  py: 0.9,
                  borderRadius: 1.5,
                  cursor: "pointer",
                  bgcolor: active ? "action.selected" : "transparent",
                }}
              >
                <Box
                  sx={{
                    width: 34,
                    height: 34,
                    borderRadius: 1.5,
                    display: "grid",
                    placeItems: "center",
                    flexShrink: 0,
                    color: active ? "primary.main" : "text.secondary",
                    bgcolor: (theme) =>
                      active
                        ? theme.palette.mode === "light"
                          ? "rgba(109,94,252,0.12)"
                          : "rgba(139,124,255,0.16)"
                        : theme.palette.mode === "light"
                          ? "rgba(24,27,52,0.05)"
                          : "rgba(255,255,255,0.05)",
                  }}
                >
                  {item.icon}
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Typography sx={{ fontWeight: 600, fontSize: "0.9rem" }}>
                    {item.label}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{
                      display: "block",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.description}
                  </Typography>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Paper>
    </Box>
  );
}
