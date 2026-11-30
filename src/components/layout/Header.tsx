"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  AppBar,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Toolbar,
  Tooltip,
  useTheme,
} from "@mui/material";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import GitHubIcon from "@mui/icons-material/GitHub";
import EditNoteRoundedIcon from "@mui/icons-material/EditNoteRounded";
import { Link, usePathname } from "@/i18n/navigation";
import { siteConfig } from "@/lib/config";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { direction } = useTheme();

  const navLinks = [
    { href: "/editor", label: t("editor") },
    { href: "/markdown-cheat-sheet", label: t("cheatSheet") },
    { href: "/about", label: t("about") },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <AppBar
      position="sticky"
      className="md-no-print"
      sx={{
        color: "text.primary",
        bgcolor: "var(--md-header-bg)",
        backdropFilter: "saturate(1.4) blur(12px)",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: { xs: 58, md: 64 }, gap: 1 }}>
          <Box
            component={Link}
            href="/"
            sx={{ display: "inline-flex", textDecoration: "none", color: "inherit", py: 1 }}
            aria-label={`${siteConfig.name} — ${t("home")}`}
          >
            <Logo />
          </Box>

          <Box
            component="nav"
            aria-label={t("primaryNav")}
            sx={{ display: { xs: "none", md: "flex" }, gap: 0.5, marginInlineStart: 4 }}
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Button
                  key={link.href}
                  component={Link}
                  href={link.href}
                  color="inherit"
                  aria-current={active ? "page" : undefined}
                  sx={{
                    position: "relative",
                    fontWeight: 600,
                    color: active ? "text.primary" : "text.secondary",
                    "&:hover": { color: "text.primary", background: "transparent" },
                    "&::after": {
                      content: '""',
                      position: "absolute",
                      insetInline: 16,
                      bottom: -13,
                      height: 2,
                      bgcolor: "primary.main",
                      opacity: active ? 1 : 0,
                    },
                  }}
                >
                  {link.label}
                </Button>
              );
            })}
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          <Stack direction="row" spacing={0.25} sx={{ alignItems: "center" }}>
            <Tooltip title={t("github")}>
              <IconButton
                color="inherit"
                component="a"
                href={siteConfig.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                sx={{ display: { xs: "none", sm: "inline-flex" } }}
                aria-label={t("github")}
              >
                <GitHubIcon />
              </IconButton>
            </Tooltip>
            <LanguageSwitcher />
            <ThemeToggle />

            <Button
              component={Link}
              href="/editor"
              variant="contained"
              startIcon={<EditNoteRoundedIcon />}
              sx={{ display: { xs: "none", md: "inline-flex" }, marginInlineStart: 1 }}
            >
              {t("openEditor")}
            </Button>

            <IconButton
              color="inherit"
              onClick={() => setDrawerOpen(true)}
              sx={{ display: { xs: "inline-flex", md: "none" } }}
              aria-label={t("openMenu")}
            >
              <MenuRoundedIcon />
            </IconButton>
          </Stack>
        </Toolbar>
      </Container>

      <Drawer
        anchor={direction === "rtl" ? "left" : "right"}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        slotProps={{ paper: { sx: { width: 280 } } }}
      >
        <Box sx={{ p: 2 }}>
          <Logo />
        </Box>
        <Divider />
        <List component="nav" aria-label={t("primaryNav")}>
          {[{ href: "/", label: t("home") }, ...navLinks].map((link) => (
            <ListItemButton
              key={link.href}
              component={Link}
              href={link.href}
              onClick={() => setDrawerOpen(false)}
              selected={isActive(link.href)}
            >
              <ListItemText
                primary={link.label}
                slotProps={{ primary: { sx: { fontWeight: 600 } } }}
              />
            </ListItemButton>
          ))}
        </List>
        <Divider sx={{ my: 1 }} />
        <Box sx={{ p: 2 }}>
          <Button
            fullWidth
            variant="contained"
            component={Link}
            href="/editor"
            startIcon={<EditNoteRoundedIcon />}
            onClick={() => setDrawerOpen(false)}
          >
            {t("openEditor")}
          </Button>
          <Button
            fullWidth
            color="inherit"
            component="a"
            href={siteConfig.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            startIcon={<GitHubIcon />}
            sx={{ mt: 1 }}
          >
            {t("github")}
          </Button>
        </Box>
      </Drawer>
    </AppBar>
  );
}
