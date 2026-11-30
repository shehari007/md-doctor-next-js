"use client";

import { useState } from "react";
import {
  Box,
  Button,
  Container,
  Paper,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useTranslations } from "next-intl";
import SendRounded from "@mui/icons-material/SendRounded";
import GitHubIcon from "@mui/icons-material/GitHub";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import { siteConfig } from "@/lib/config";
import { radii } from "@/theme/theme";

/**
 * Client Component (the form needs state). The page header is rendered on the
 * server and passed in, so its <h1> doesn't depend on hydration.
 */
export default function ContactContent({ pageHero }: { pageHero: React.ReactNode }) {
  const t = useTranslations("contact");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [snack, setSnack] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setSnack(t("validation"));
      return;
    }
    const subject = encodeURIComponent(`[${siteConfig.name}] ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n${form.name} (${form.email})`);
    setSnack(t("sent"));
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  const directLinks = [
    { icon: <GitHubIcon fontSize="small" />, label: t("githubCard"), href: siteConfig.repoUrl, external: true },
    {
      icon: <EmailRoundedIcon fontSize="small" />,
      label: t("emailCard"),
      href: `mailto:${siteConfig.email}`,
      external: false,
    },
  ];

  return (
    <Box sx={{ pb: { xs: 8, md: 12 } }}>
      {pageHero}
      <Container
        maxWidth="lg"
        sx={{
          pt: { xs: 5, md: 8 },
          display: "grid",
          gap: { xs: 6, md: 10 },
          gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 1fr) 300px" },
          alignItems: "start",
        }}
      >
        <Paper
          component="form"
          onSubmit={handleSubmit}
          noValidate
          elevation={0}
          sx={{
            p: { xs: 2.5, md: 4 },
            borderRadius: `${radii.surface}px`,
            border: "1px solid",
            borderColor: "divider",
          }}
        >
          <Stack spacing={2.5}>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <TextField
                fullWidth
                required
                name="name"
                autoComplete="name"
                label={t("nameLabel")}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <TextField
                fullWidth
                required
                type="email"
                name="email"
                autoComplete="email"
                label={t("emailLabel")}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </Stack>
            <TextField
              fullWidth
              required
              multiline
              name="message"
              minRows={6}
              label={t("messageLabel")}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              sx={{ alignItems: { sm: "center" }, justifyContent: "space-between" }}
            >
              <Typography variant="body2" color="text.secondary">
                {t("note")}
              </Typography>
              <Button
                type="submit"
                variant="contained"
                size="large"
                endIcon={<SendRounded className="md-flip-rtl" />}
                sx={{ flexShrink: 0 }}
              >
                {t("send")}
              </Button>
            </Stack>
          </Stack>
        </Paper>

        <Box component="aside">
          <Typography variant="overline" component="h2" color="text.secondary">
            {t("orReach")}
          </Typography>
          <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0, mt: 1.5, borderTop: "1px solid", borderColor: "divider" }}>
            {directLinks.map((link) => (
              <Box component="li" key={link.label} sx={{ borderBottom: "1px solid", borderColor: "divider" }}>
                <Box
                  component="a"
                  href={link.href}
                  {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    py: 2,
                    color: "text.primary",
                    textDecoration: "none",
                    fontWeight: 600,
                    "& svg": { color: "primary.main" },
                    "&:hover": { color: "primary.main" },
                  }}
                >
                  {link.icon}
                  {link.label}
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>

      <Snackbar
        open={snack !== null}
        autoHideDuration={3000}
        onClose={() => setSnack(null)}
        message={snack ?? ""}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      />
    </Box>
  );
}
