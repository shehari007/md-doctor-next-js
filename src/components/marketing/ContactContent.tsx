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
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import SendRounded from "@mui/icons-material/SendRounded";
import GitHubIcon from "@mui/icons-material/GitHub";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import { siteConfig } from "@/lib/config";
import { radii } from "@/theme/theme";
import PageHero from "./PageHero";

export default function ContactContent() {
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

  const cards = [
    {
      icon: <GitHubIcon />,
      label: t("githubCard"),
      href: siteConfig.repoUrl,
      color: "#8b5cf6",
    },
    {
      icon: <EmailRoundedIcon />,
      label: t("emailCard"),
      href: `mailto:${siteConfig.email}`,
      color: "#22d3ee",
    },
  ];

  return (
    <Box sx={{ pb: { xs: 8, md: 12 } }}>
      <PageHero title={t("title")} subtitle={t("subtitle")} />
      <Container maxWidth="md">
        <Paper
          component={motion.form}
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          elevation={0}
          sx={{
            p: { xs: 2.5, md: 4 },
            borderRadius: `${radii.card}px`,
            border: "1px solid",
            borderColor: "divider",
          }}
        >
          <Stack spacing={2.5}>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <TextField
                fullWidth
                label={t("nameLabel")}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <TextField
                fullWidth
                type="email"
                label={t("emailLabel")}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </Stack>
            <TextField
              fullWidth
              multiline
              minRows={5}
              label={t("messageLabel")}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            <Box>
              <Button type="submit" variant="contained" size="large" endIcon={<SendRounded />}>
                {t("send")}
              </Button>
            </Box>
            <Typography variant="caption" color="text.secondary">
              {t("note")}
            </Typography>
          </Stack>
        </Paper>

        <Typography variant="overline" color="text.secondary" sx={{ display: "block", mt: 5, mb: 1.5, fontWeight: 700 }}>
          {t("orReach")}
        </Typography>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
          {cards.map((card) => (
            <Paper
              key={card.label}
              component="a"
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              elevation={0}
              sx={{
                flex: 1,
                p: 2.5,
                borderRadius: `${radii.card}px`,
                border: "1px solid",
                borderColor: "divider",
                display: "flex",
                alignItems: "center",
                gap: 2,
                textDecoration: "none",
                color: "text.primary",
                transition: "all .2s ease",
                "&:hover": { borderColor: card.color, transform: "translateY(-3px)" },
              }}
            >
              <Box
                sx={{
                  width: 46,
                  height: 46,
                  borderRadius: `${radii.control}px`,
                  display: "grid",
                  placeItems: "center",
                  color: "#fff",
                  background: `linear-gradient(135deg, ${card.color}, ${card.color}bb)`,
                }}
              >
                {card.icon}
              </Box>
              <Typography sx={{ fontWeight: 600 }}>{card.label}</Typography>
            </Paper>
          ))}
        </Stack>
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
