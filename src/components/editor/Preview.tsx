"use client";

import { forwardRef, type ComponentPropsWithoutRef } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeHighlight from "rehype-highlight";
import rehypeRaw from "rehype-raw";
import { Box, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import type { SxProps, Theme } from "@mui/material/styles";
import Mermaid from "./Mermaid";

const markdownSx: SxProps<Theme> = {
  color: "text.primary",
  fontSize: "1rem",
  lineHeight: 1.75,
  wordBreak: "break-word",
  "& > *:first-of-type": { mt: 0 },
  "& > *:last-child": { mb: 0 },
  "& h1, & h2, & h3, & h4, & h5, & h6": {
    fontWeight: 700,
    lineHeight: 1.3,
    mt: 4,
    mb: 1.5,
    scrollMarginTop: 80,
  },
  "& h1": { fontSize: "2rem", letterSpacing: "-0.02em" },
  "& h2": {
    fontSize: "1.55rem",
    pb: 0.8,
    borderBottom: "1px solid",
    borderColor: "divider",
  },
  "& h3": { fontSize: "1.28rem" },
  "& h4": { fontSize: "1.1rem" },
  "& p": { my: 1.5 },
  "& a": {
    color: "primary.main",
    textDecoration: "none",
    fontWeight: 500,
    "&:hover": { textDecoration: "underline" },
  },
  "& ul, & ol": { paddingInlineStart: 3.2, my: 1.5 },
  "& li": { my: 0.5 },
  "& li::marker": { color: "primary.main" },
  "& ul.contains-task-list": { listStyle: "none", paddingInlineStart: 1 },
  "& li.task-list-item": { listStyle: "none" },
  "& li.task-list-item::marker": { content: '""' },
  "& input[type='checkbox']": {
    accentColor: "var(--mui-palette-primary-main)",
    marginInlineEnd: 1,
    width: 16,
    height: 16,
  },
  "& blockquote": {
    m: 0,
    my: 2,
    px: 2.2,
    py: 0.6,
    color: "text.secondary",
    borderInlineStart: "4px solid",
    borderColor: "primary.main",
    bgcolor: (theme) =>
      theme.palette.mode === "light"
        ? "rgba(109,94,252,0.06)"
        : "rgba(139,124,255,0.08)",
    borderRadius: 2,
    "& > p": { my: 0.8 },
  },
  "& hr": {
    border: "none",
    borderTop: "1px solid",
    borderColor: "divider",
    my: 3.5,
  },
  "& img": {
    maxWidth: "100%",
    borderRadius: 2,
    display: "block",
    my: 2,
  },
  "& code": {
    fontFamily: '"SFMono-Regular", ui-monospace, Menlo, Consolas, monospace',
  },
  "& :not(pre) > code": {
    fontSize: "0.86em",
    px: 0.7,
    py: 0.2,
    borderRadius: 1.5,
    bgcolor: (theme) =>
      theme.palette.mode === "light"
        ? "rgba(24,27,52,0.06)"
        : "rgba(255,255,255,0.09)",
  },
  "& pre": {
    my: 2,
    p: 2,
    borderRadius: 3,
    overflowX: "auto",
    fontSize: "0.86rem",
    lineHeight: 1.6,
    border: "1px solid",
    borderColor: "divider",
    bgcolor: (theme) =>
      theme.palette.mode === "light" ? "#f8f9fc" : "rgba(255,255,255,0.03)",
    "& code": { fontSize: "inherit", background: "none", p: 0 },
  },
  "& table": {
    borderCollapse: "collapse",
    display: "block",
    width: "max-content",
    maxWidth: "100%",
    overflowX: "auto",
    my: 2,
    fontSize: "0.94rem",
  },
  "& th, & td": {
    border: "1px solid",
    borderColor: "divider",
    px: 1.6,
    py: 1,
    textAlign: "start",
  },
  "& th": {
    fontWeight: 700,
    bgcolor: (theme) =>
      theme.palette.mode === "light"
        ? "rgba(24,27,52,0.03)"
        : "rgba(255,255,255,0.04)",
  },
  "& tbody tr:nth-of-type(2n) td": {
    bgcolor: (theme) =>
      theme.palette.mode === "light"
        ? "rgba(24,27,52,0.015)"
        : "rgba(255,255,255,0.02)",
  },
  "& .katex-display": { my: 2.5 },
  // Long inline math can't wrap; let the formula itself scroll instead of
  // making the whole preview pane horizontally pannable on phones.
  "& :not(.katex-display) > .katex": {
    display: "inline-block",
    maxWidth: "100%",
    overflowX: "auto",
    overflowY: "hidden",
    // Room for a classic horizontal scrollbar so it doesn't clip descenders
    // (same trick as .katex-display in globals.css).
    paddingBlock: "2px",
    verticalAlign: "middle",
  },
};

type CodeProps = ComponentPropsWithoutRef<"code"> & { node?: unknown };
type PreProps = ComponentPropsWithoutRef<"pre"> & { node?: unknown };

const Preview = forwardRef<HTMLDivElement, { content: string }>(
  function Preview({ content }, ref) {
    const t = useTranslations("editor");

    if (!content.trim()) {
      return (
        <Box
          sx={{
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            p: 4,
            textAlign: "center",
          }}
        >
          <Typography color="text.secondary">{t("emptyPreview")}</Typography>
        </Box>
      );
    }

    return (
      <Box ref={ref} className="markdown-body" sx={markdownSx}>
        <Markdown
          remarkPlugins={[remarkGfm, remarkMath]}
          rehypePlugins={[
            rehypeRaw,
            rehypeKatex,
            [rehypeHighlight, { detect: true, ignoreMissing: true }],
          ]}
          components={{
            pre({ children, node, ...props }: PreProps) {
              const child = Array.isArray(children) ? children[0] : children;
              const cls =
                (child as { props?: { className?: string } })?.props?.className ??
                "";
              const match = /language-(\w+)/.exec(cls);
              if (match?.[1] === "mermaid") {
                const raw = (child as { props?: { children?: unknown } })?.props
                  ?.children;
                return <Mermaid code={String(raw).replace(/\n$/, "")} />;
              }
              return <pre {...props}>{children}</pre>;
            },
            code({ className, children, node, ...props }: CodeProps) {
              const isBlock = /language-|hljs/.test(className ?? "");
              return (
                <code className={isBlock ? className : undefined} {...props}>
                  {children}
                </code>
              );
            },
          }}
        >
          {content}
        </Markdown>
      </Box>
    );
  },
);

export default Preview;
