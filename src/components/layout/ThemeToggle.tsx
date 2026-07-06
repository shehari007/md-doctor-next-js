"use client";

import { IconButton, Tooltip } from "@mui/material";
import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import { useColorMode } from "@/theme/ThemeRegistry";

export default function ThemeToggle() {
  const { mode, toggle } = useColorMode();
  const t = useTranslations("nav");

  const handleToggle = () => {
    // Keep the <html data-theme> attribute in sync for CSS-driven styling.
    const next = mode === "light" ? "dark" : "light";
    if (typeof document !== "undefined") {
      document.documentElement.dataset.theme = next;
    }
    toggle();
  };

  return (
    <Tooltip title={t("toggleTheme")}>
      <IconButton onClick={handleToggle} color="inherit" aria-label={t("toggleTheme")}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={mode}
            initial={{ y: -12, opacity: 0, rotate: -30 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            exit={{ y: 12, opacity: 0, rotate: 30 }}
            transition={{ duration: 0.2 }}
            style={{ display: "inline-flex" }}
          >
            {mode === "light" ? (
              <DarkModeRoundedIcon />
            ) : (
              <LightModeRoundedIcon />
            )}
          </motion.span>
        </AnimatePresence>
      </IconButton>
    </Tooltip>
  );
}
