"use client";

import { Box, Divider, IconButton, Paper, Tooltip } from "@mui/material";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import FormatBoldRounded from "@mui/icons-material/FormatBoldRounded";
import FormatItalicRounded from "@mui/icons-material/FormatItalicRounded";
import StrikethroughSRounded from "@mui/icons-material/StrikethroughSRounded";
import CodeRounded from "@mui/icons-material/CodeRounded";
import FormatQuoteRounded from "@mui/icons-material/FormatQuoteRounded";
import LinkRounded from "@mui/icons-material/LinkRounded";
import type { EditorAction } from "@/lib/editor/commands";

interface Props {
  position: { top: number; left: number };
  onAction: (action: EditorAction) => void;
  onLink: () => void;
}

export default function BubbleToolbar({ position, onAction, onLink }: Props) {
  const t = useTranslations("editor.toolbar");

  const btn = (title: string, icon: React.ReactNode, handler: () => void) => (
    <Tooltip title={title} disableInteractive>
      <IconButton
        size="small"
        onMouseDown={(e) => {
          e.preventDefault();
          handler();
        }}
        sx={{ color: "inherit" }}
      >
        {icon}
      </IconButton>
    </Tooltip>
  );

  return (
    <Box
      component={motion.div}
      // Centering must live in Motion's managed transform — a static sx
      // transform would be overwritten by the animated y/scale values.
      // style.x composes with every variant, so it's declared once here.
      style={{ x: "-50%" }}
      initial={{ opacity: 0, y: 6, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 4, scale: 0.96 }}
      transition={{ duration: 0.13 }}
      sx={{
        position: "absolute",
        top: position.top,
        left: position.left,
        zIndex: 25,
        pointerEvents: "auto",
      }}
    >
      <Paper
        elevation={8}
        sx={{
          display: "flex",
          alignItems: "center",
          px: 0.4,
          py: 0.2,
          borderRadius: 2,
          border: "1px solid",
          borderColor: "divider",
          // Inverse "ink" surface: dark on paper, light on the dark scheme.
          bgcolor: "secondary.main",
          color: "secondary.contrastText",
        }}
      >
        {btn(t("bold"), <FormatBoldRounded fontSize="small" />, () => onAction("bold"))}
        {btn(t("italic"), <FormatItalicRounded fontSize="small" />, () => onAction("italic"))}
        {btn(t("strikethrough"), <StrikethroughSRounded fontSize="small" />, () =>
          onAction("strike"),
        )}
        {btn(t("code"), <CodeRounded fontSize="small" />, () => onAction("code"))}
        <Divider orientation="vertical" flexItem sx={{ mx: 0.3, borderColor: "currentColor", opacity: 0.2 }} />
        {btn(t("quote"), <FormatQuoteRounded fontSize="small" />, () => onAction("quote"))}
        {btn(t("link"), <LinkRounded fontSize="small" />, onLink)}
      </Paper>
    </Box>
  );
}
