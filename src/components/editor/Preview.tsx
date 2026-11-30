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
import Mermaid from "./Mermaid";
// Only the editor needs KaTeX styles; keeping the import here keeps them off
// the marketing pages.
import "katex/dist/katex.min.css";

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
      <Box ref={ref} className="markdown-body md-prose">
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
