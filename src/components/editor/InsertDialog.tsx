"use client";

import { useEffect, useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
} from "@mui/material";
import { useTranslations } from "next-intl";

export type InsertMode = "link" | "image";

interface Props {
  mode: InsertMode | null;
  initialText?: string;
  onClose: () => void;
  onSubmit: (text: string, url: string) => void;
}

export default function InsertDialog({
  mode,
  initialText = "",
  onClose,
  onSubmit,
}: Props) {
  const t = useTranslations("editor");
  const tc = useTranslations("common");
  const [text, setText] = useState(initialText);
  const [url, setUrl] = useState("");

  useEffect(() => {
    if (mode) {
      setText(initialText);
      setUrl("");
    }
  }, [mode, initialText]);

  const isLink = mode === "link";
  const dict = isLink ? "linkDialog" : "imageDialog";

  const handleSubmit = () => {
    if (!url.trim()) return;
    onSubmit(text.trim(), url.trim());
    onClose();
  };

  return (
    <Dialog
      open={mode !== null}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      slotProps={{ paper: { sx: { borderRadius: 3 } } }}
    >
      <DialogTitle sx={{ fontWeight: 800 }}>
        {t(`${dict}.title` as "linkDialog.title")}
      </DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 0.5 }}>
          <TextField
            autoFocus
            fullWidth
            size="small"
            label={t(isLink ? "linkDialog.text" : "imageDialog.alt")}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          />
          <TextField
            fullWidth
            size="small"
            label={t(isLink ? "linkDialog.url" : "imageDialog.url")}
            placeholder="https://…"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          />
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button color="inherit" onClick={onClose}>
          {tc("cancel")}
        </Button>
        <Button variant="contained" onClick={handleSubmit} disabled={!url.trim()}>
          {t(isLink ? "linkDialog.insert" : "imageDialog.insert")}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
