"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Box } from "@mui/material";
import { useColorMode } from "@/theme/ThemeRegistry";

let mermaidPromise: Promise<typeof import("mermaid").default> | null = null;

async function getMermaid() {
  if (!mermaidPromise) {
    mermaidPromise = import("mermaid").then((m) => m.default);
  }
  return mermaidPromise;
}

export default function Mermaid({ code }: { code: string }) {
  const { mode } = useColorMode();
  const reactId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [svg, setSvg] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const mermaid = await getMermaid();
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: mode === "dark" ? "dark" : "default",
          fontFamily: "inherit",
        });
        const { svg: rendered } = await mermaid.render(`mmd-${reactId}`, code);
        if (active) {
          setSvg(rendered);
          setError(null);
        }
      } catch (err) {
        if (active) setError(err instanceof Error ? err.message : "Diagram error");
      }
    })();
    return () => {
      active = false;
    };
  }, [code, mode, reactId]);

  if (error) {
    return (
      <Box
        component="pre"
        sx={{
          p: 2,
          borderRadius: 2,
          border: "1px solid",
          borderColor: "error.main",
          color: "error.main",
          fontSize: "0.8rem",
          overflowX: "auto",
        }}
      >
        {code}
      </Box>
    );
  }

  return (
    <Box
      ref={containerRef}
      sx={{
        display: "flex",
        justifyContent: "center",
        my: 2,
        "& svg": { maxWidth: "100%", height: "auto" },
      }}
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
