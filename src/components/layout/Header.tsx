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
  useScrollTrigger,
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
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 8 });
  const { direction } = useTheme();

  const navLinks = [
    { href: "/", label: t("home") },
    { href: "/editor", label: t("editor") },
    { href: "/about", label: t("about") },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <AppBar
      position="sticky"
      className="md-no-print"
      sx={{
        backdropFilter: "blur(14px)",
        backgroundColor: (theme) =>
          scrolled
            ? theme.palette.mode === "light"
              ? "rgba(255,255,255,0.82)"
              : "rgba(10,12,22,0.72)"
            : "transparent",
        borderBottom: (theme) =>
          scrolled ? `1px solid ${theme.palette.divider}` : "1px solid transparent",
        transition: "background-color .25s ease, border-color .25s ease",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: { xs: 62, md: 70 }, gap: 1 }}>
          <Box
            component={Link}
            href="/"
            sx={{ display: "inline-flex", textDecoration: "none", color: "inherit" }}
            aria-label={siteConfig.name}
          >
            <Logo />
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          <Stack
            direction="row"
            spacing={0.5}
            sx={{ display: { xs: "none", md: "flex" }, marginInlineEnd: 1 }}
          >
            {navLinks.map((link) => (
              <Button
                key={link.href}
                component={Link}
                href={link.href}
                color="inherit"
                sx={{
                  fontWeight: 600,
                  color: isActive(link.href) ? "primary.main" : "text.secondary",
                  "&:hover": { color: "text.primary", background: "transparent" },
                }}
              >
                {link.label}
              </Button>
            ))}
          </Stack>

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
        <List>
          {navLinks.map((link) => (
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
