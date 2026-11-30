"use client";

import { useEffect, useState } from "react";
import { Button, Stack } from "@mui/material";
import ContentCopyRounded from "@mui/icons-material/ContentCopyRounded";
import CheckRounded from "@mui/icons-material/CheckRounded";
import EditNoteRounded from "@mui/icons-material/EditNoteRounded";
import { useRouter } from "@/i18n/navigation";
import { stashDocument } from "@/lib/handoff";

/** Copy a cheat-sheet snippet, or open it in the editor to experiment. */
export default function SnippetActions({
  source,
  copyLabel,
  copiedLabel,
  tryLabel,
}: {
  source: string;
  copyLabel: string;
  copiedLabel: string;
  tryLabel: string;
}) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(source);
      setCopied(true);
    } catch {
      /* clipboard blocked — the source is still selectable */
    }
  };

  const tryIt = () => {
    stashDocument(source);
    router.push("/editor");
  };

  const sx = { minWidth: 0, px: 1, py: 0.25, fontSize: "0.78rem", color: "text.secondary" } as const;

  return (
    <Stack direction="row" spacing={0.5}>
      <Button
        size="small"
        color="inherit"
        onClick={copy}
        startIcon={copied ? <CheckRounded fontSize="small" /> : <ContentCopyRounded fontSize="small" />}
        sx={sx}
        aria-live="polite"
      >
        {copied ? copiedLabel : copyLabel}
      </Button>
      <Button size="small" color="inherit" onClick={tryIt} startIcon={<EditNoteRounded fontSize="small" />} sx={sx}>
        {tryLabel}
      </Button>
    </Stack>
  );
}
