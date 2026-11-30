"use client";

import { Box, IconButton, Tooltip } from "@mui/material";
import { useTranslations } from "next-intl";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import { useColorMode } from "@/theme/ThemeRegistry";

const DARK = '[data-theme="dark"] &';

export default function ThemeToggle() {
  const { toggle } = useColorMode();
  const t = useTranslations("nav");

  // Both icons are rendered and CSS picks one from <html data-theme>, so the
  // server HTML is already correct and nothing swaps after hydration.
  return (
    <Tooltip title={t("toggleTheme")}>
      <IconButton onClick={toggle} color="inherit" aria-label={t("toggleTheme")}>
        <Box component="span" sx={{ display: "inline-flex", [DARK]: { display: "none" } }}>
          <DarkModeRoundedIcon />
        </Box>
        <Box component="span" sx={{ display: "none", [DARK]: { display: "inline-flex" } }}>
          <LightModeRoundedIcon />
        </Box>
      </IconButton>
    </Tooltip>
  );
}
