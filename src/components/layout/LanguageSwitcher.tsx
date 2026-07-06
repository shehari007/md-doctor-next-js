"use client";

import { useState, useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  IconButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Tooltip,
  Typography,
} from "@mui/material";
import TranslateRoundedIcon from "@mui/icons-material/TranslateRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import { usePathname, useRouter } from "@/i18n/navigation";
import { localeMeta, locales, type AppLocale } from "@/i18n/routing";

export default function LanguageSwitcher() {
  const t = useTranslations("nav");
  const locale = useLocale() as AppLocale;
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const open = Boolean(anchorEl);

  const handleSelect = (next: AppLocale) => {
    setAnchorEl(null);
    if (next === locale) return;
    startTransition(() => {
      router.replace(pathname, { locale: next });
    });
  };

  return (
    <>
      <Tooltip title={t("language")}>
        <IconButton
          onClick={(e) => setAnchorEl(e.currentTarget)}
          color="inherit"
          aria-label={t("language")}
          disabled={isPending}
        >
          <TranslateRoundedIcon />
        </IconButton>
      </Tooltip>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{ paper: { sx: { borderRadius: 2.5, minWidth: 210, mt: 0.5 } } }}
      >
        {locales.map((code) => {
          const meta = localeMeta[code];
          const selected = code === locale;
          return (
            <MenuItem
              key={code}
              selected={selected}
              onClick={() => handleSelect(code)}
              sx={{ py: 1, gap: 1 }}
            >
              <Typography component="span" sx={{ fontSize: "1.25rem", lineHeight: 1 }}>
                {meta.flag}
              </Typography>
              <ListItemText
                primary={meta.label}
                secondary={meta.english}
                slotProps={{
                  primary: { sx: { fontWeight: 600 } },
                  secondary: { sx: { fontSize: "0.72rem" } },
                }}
              />
              {selected && (
                <ListItemIcon sx={{ minWidth: "auto" }}>
                  <CheckRoundedIcon fontSize="small" color="primary" />
                </ListItemIcon>
              )}
            </MenuItem>
          );
        })}
      </Menu>
    </>
  );
}
