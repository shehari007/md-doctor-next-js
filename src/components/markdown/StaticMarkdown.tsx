import type { ComponentPropsWithoutRef } from "react";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeHighlight from "rehype-highlight";
import rehypeRaw from "rehype-raw";

type HeadingProps = ComponentPropsWithoutRef<"h1"> & { node?: unknown };

/**
 * Example headings render as styled <div>s so a page full of samples keeps a
 * clean document outline (one <h1>, sections in <h2>/<h3>).
 */
function demote(level: number) {
  return function Heading({ node, className, ...props }: HeadingProps) {
    return <div className={["md-h", `md-h${level}`, className].filter(Boolean).join(" ")} {...props} />;
  };
}

const components: Components = {
  h1: demote(1),
  h2: demote(2),
  h3: demote(3),
  h4: demote(4),
  h5: demote(5),
  h6: demote(6),
};

/**
 * Server Component: renders trusted Markdown (our own examples) with the same
 * remark/rehype pipeline as the editor preview. The HTML ships in the page —
 * no Markdown, KaTeX or highlight.js code reaches the browser.
 */
export default function StaticMarkdown({ source }: { source: string }) {
  return (
    <div className="md-prose">
      <Markdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeRaw, rehypeKatex, [rehypeHighlight, { detect: false }]]}
        components={components}
      >
        {source}
      </Markdown>
    </div>
  );
}
