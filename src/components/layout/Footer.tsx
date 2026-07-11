"use client";

import { useTranslations } from "next-intl";
import {
  Box,
  Container,
  Divider,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/lib/config";
import { brandGradient } from "@/theme/theme";
import Logo from "./Logo";

export default function Footer() {
  const t = useTranslations("footer");
  const tn = useTranslations("nav");

  const columns = [
    {
      title: t("product"),
      links: [
        { label: t("openEditor"), href: "/editor", external: false },
        { label: tn("features"), href: "/#features", external: false },
        { label: tn("about"), href: "/about", external: false },
      ],
    },
    {
      title: t("resources"),
      links: [
        { label: t("sourceCode"), href: siteConfig.repoUrl, external: true },
        {
          label: t("reportIssue"),
          href: `${siteConfig.repoUrl}/issues`,
          external: true,
        },
        { label: t("documentation"), href: siteConfig.markdownGuideUrl, external: true },
      ],
    },
    {
      title: t("legal"),
      links: [
        { label: tn("privacy"), href: "/privacy", external: false },
        { label: tn("terms"), href: "/terms", external: false },
        { label: tn("contact"), href: "/contact", external: false },
      ],
    },
  ];

  const socials = [
    { icon: <GitHubIcon />, href: siteConfig.repoUrl, label: "GitHub", color: "#8b5cf6" },
    {
      icon: <EmailRoundedIcon />,
      href: `mailto:${siteConfig.email}`,
      label: "Email",
      color: "#22d3ee",
    },
    {
      icon: <CodeRoundedIcon />,
      href: siteConfig.authorUrl,
      label: siteConfig.author,
      color: "#f59e0b",
    },
  ];

  return (
    <Box
      component="footer"
      className="md-no-print"
      sx={{
        position: "relative",
        mt: "auto",
        borderTop: (theme) => `1px solid ${theme.palette.divider}`,
        bgcolor: (theme) =>
          theme.palette.mode === "light"
            ? "rgba(248,249,254,0.6)"
            : "rgba(8,10,18,0.5)",
        overflow: "hidden",
      }}
    >
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          insetInlineStart: 0,
          top: 0,
          height: 3,
          width: "100%",
          background: brandGradient,
        }}
      />
      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
        <Box
          sx={{
            display: "grid",
            gap: { xs: 4, md: 3 },
            // minmax(0, …) lets tracks shrink below min-content so long
            // localized labels can't force horizontal page overflow.
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, minmax(0, 1fr))",
              md: "1.6fr repeat(3, minmax(0, 1fr))",
            },
          }}
        >
          <Box sx={{ maxWidth: 320 }}>
            <Logo />
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
              {t("tagline")}
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 2.5 }}>
              {socials.map((s) => (
                <Tooltip key={s.label} title={s.label}>
                  <IconButton
                    component="a"
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    sx={{
                      border: (theme) => `1px solid ${theme.palette.divider}`,
                      transition: "all .2s ease",
                      "&:hover": {
                        color: "#fff",
                        bgcolor: s.color,
                        borderColor: s.color,
                        transform: "translateY(-2px)",
                      },
                    }}
                  >
                    {s.icon}
                  </IconButton>
                </Tooltip>
              ))}
            </Stack>
          </Box>

          {columns.map((col) => (
            <Box key={col.title}>
              <Typography
                variant="overline"
                sx={{ fontWeight: 700, color: "text.primary", letterSpacing: "0.08em" }}
              >
                {col.title}
              </Typography>
              <Stack spacing={1.1} sx={{ mt: 1.5 }}>
                {col.links.map((link) =>
                  link.external ? (
                    <Box
                      key={link.label}
                      component="a"
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={footerLinkSx}
                    >
                      {link.label}
                    </Box>
                  ) : (
                    <Box key={link.label} component={Link} href={link.href} sx={footerLinkSx}>
                      {link.label}
                    </Box>
                  ),
                )}
              </Stack>
            </Box>
          ))}
        </Box>

        <Divider sx={{ my: { xs: 3, md: 4 } }} />

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          sx={{
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
          }}
        >
          <Typography variant="body2" color="text.secondary">
            © {siteConfig.year} {siteConfig.name}. {t("rights")}
          </Typography>
          <Stack direction="row" spacing={0.6} sx={{ alignItems: "center" }}>
            <Typography variant="body2" color="text.secondary">
              {t("madeBy")}
            </Typography>
            <FavoriteRoundedIcon sx={{ fontSize: 15, color: "error.main" }} />
            <Box
              component="a"
              href={siteConfig.authorUrl}
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                fontWeight: 700,
                textDecoration: "none",
                background: brandGradient,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {siteConfig.author}
            </Box>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}

const footerLinkSx = {
  color: "text.secondary",
  textDecoration: "none",
  fontSize: "0.9rem",
  width: "fit-content",
  transition: "color .18s ease",
  "&:hover": { color: "primary.main" },
} as const;
