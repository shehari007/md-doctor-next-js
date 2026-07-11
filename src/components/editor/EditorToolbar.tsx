"use client";

import { type ReactNode } from "react";
import {
  Box,
  Divider,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { useTranslations } from "next-intl";
import FormatBoldRounded from "@mui/icons-material/FormatBoldRounded";
import FormatItalicRounded from "@mui/icons-material/FormatItalicRounded";
import StrikethroughSRounded from "@mui/icons-material/StrikethroughSRounded";
import CodeRounded from "@mui/icons-material/CodeRounded";
import FormatQuoteRounded from "@mui/icons-material/FormatQuoteRounded";
import FormatListBulletedRounded from "@mui/icons-material/FormatListBulletedRounded";
import FormatListNumberedRounded from "@mui/icons-material/FormatListNumberedRounded";
import ChecklistRounded from "@mui/icons-material/ChecklistRounded";
import DataObjectRounded from "@mui/icons-material/DataObjectRounded";
import TableChartRounded from "@mui/icons-material/TableChartRounded";
import HorizontalRuleRounded from "@mui/icons-material/HorizontalRuleRounded";
import FunctionsRounded from "@mui/icons-material/FunctionsRounded";
import LinkRounded from "@mui/icons-material/LinkRounded";
import ImageRounded from "@mui/icons-material/ImageRounded";
import type { EditorAction } from "@/lib/editor/commands";

interface Props {
  onAction: (action: EditorAction) => void;
  onLink: () => void;
  onImage: () => void;
}

function ToolButton({
  title,
  onClick,
  children,
}: {
  title: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <Tooltip title={title} disableInteractive>
      <IconButton
        size="small"
        onClick={onClick}
        onMouseDown={(e) => e.preventDefault()}
        sx={{ borderRadius: 1.5, color: "text.secondary", "&:hover": { color: "text.primary" } }}
      >
        {children}
      </IconButton>
    </Tooltip>
  );
}

function HeadingButton({
  label,
  title,
  onClick,
}: {
  label: string;
  title: string;
  onClick: () => void;
}) {
  return (
    <Tooltip title={title} disableInteractive>
      <IconButton
        size="small"
        onClick={onClick}
        onMouseDown={(e) => e.preventDefault()}
        sx={{
          borderRadius: 1.5,
          minWidth: 34,
          color: "text.secondary",
          "&:hover": { color: "text.primary" },
        }}
      >
        <Typography sx={{ fontWeight: 800, fontSize: "0.82rem", lineHeight: 1 }}>
          {label}
        </Typography>
      </IconButton>
    </Tooltip>
  );
}

const VDivider = () => (
  <Divider orientation="vertical" flexItem sx={{ my: 0.6, mx: 0.3 }} />
);

export default function EditorToolbar({ onAction, onLink, onImage }: Props) {
  const t = useTranslations("editor.toolbar");

  return (
    <Box
      className="md-no-print"
      sx={{
        px: 1,
        py: 0.5,
        borderBottom: "1px solid",
        borderColor: "divider",
        bgcolor: (theme) =>
          theme.palette.mode === "light"
            ? "rgba(255,255,255,0.6)"
            : "rgba(255,255,255,0.02)",
        overflowX: "auto",
        // Swipe-scrollable strip on touch: no scrollbar, and don't let the
        // swipe bubble into browser back/forward navigation.
        overscrollBehaviorX: "contain",
        scrollbarWidth: "none",
        "&::-webkit-scrollbar": { display: "none" },
      }}
    >
      <Stack direction="row" spacing={0.2} sx={{ width: "max-content", alignItems: "center" }}>
        <ToolButton title={t("bold")} onClick={() => onAction("bold")}>
          <FormatBoldRounded fontSize="small" />
        </ToolButton>
        <ToolButton title={t("italic")} onClick={() => onAction("italic")}>
          <FormatItalicRounded fontSize="small" />
        </ToolButton>
        <ToolButton title={t("strikethrough")} onClick={() => onAction("strike")}>
          <StrikethroughSRounded fontSize="small" />
        </ToolButton>
        <ToolButton title={t("code")} onClick={() => onAction("code")}>
          <CodeRounded fontSize="small" />
        </ToolButton>

        <VDivider />

        <HeadingButton label="H1" title={t("heading1")} onClick={() => onAction("h1")} />
        <HeadingButton label="H2" title={t("heading2")} onClick={() => onAction("h2")} />
        <HeadingButton label="H3" title={t("heading3")} onClick={() => onAction("h3")} />

        <VDivider />

        <ToolButton title={t("quote")} onClick={() => onAction("quote")}>
          <FormatQuoteRounded fontSize="small" />
        </ToolButton>
        <ToolButton title={t("bulletList")} onClick={() => onAction("ul")}>
          <FormatListBulletedRounded fontSize="small" />
        </ToolButton>
        <ToolButton title={t("orderedList")} onClick={() => onAction("ol")}>
          <FormatListNumberedRounded fontSize="small" />
        </ToolButton>
        <ToolButton title={t("taskList")} onClick={() => onAction("task")}>
          <ChecklistRounded fontSize="small" />
        </ToolButton>

        <VDivider />

        <ToolButton title={t("codeBlock")} onClick={() => onAction("codeblock")}>
          <DataObjectRounded fontSize="small" />
        </ToolButton>
        <ToolButton title={t("table")} onClick={() => onAction("table")}>
          <TableChartRounded fontSize="small" />
        </ToolButton>
        <ToolButton title={t("math")} onClick={() => onAction("math")}>
          <FunctionsRounded fontSize="small" />
        </ToolButton>
        <ToolButton title={t("divider")} onClick={() => onAction("hr")}>
          <HorizontalRuleRounded fontSize="small" />
        </ToolButton>

        <VDivider />

        <ToolButton title={t("link")} onClick={onLink}>
          <LinkRounded fontSize="small" />
        </ToolButton>
        <ToolButton title={t("image")} onClick={onImage}>
          <ImageRounded fontSize="small" />
        </ToolButton>
      </Stack>
    </Box>
  );
}
