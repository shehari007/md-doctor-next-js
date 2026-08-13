"use client";

import { Box, Button, Chip, Container, Paper, Stack, Typography } from "@mui/material";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import GitHubIcon from "@mui/icons-material/GitHub";
import { siteConfig } from "@/lib/config";
import { radii } from "@/theme/theme";
import PageHero from "./PageHero";

const STACK = [
  "Next.js 16",
  "React 19",
  "Material UI",
  "Motion",
  "next-intl",
  "Dexie / IndexedDB",
  "react-markdown",
  "KaTeX",
  "Mermaid",
  "TypeScript",
];

export default function AboutContent() {
  const t = useTranslations("about");

  return (
    <Box sx={{ pb: { xs: 8, md: 12 } }}>
      <PageHero eyebrow={siteConfig.name} title={t("title")} subtitle={t("subtitle")} />
      <Container maxWidth="md">
        <Stack
          spacing={2.5}
          component={motion.div}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {(["p1", "p2", "p3", "p4"] as const).map((p) => (
            <Typography key={p} sx={{ fontSize: "1.06rem", color: "text.secondary" }}>
              {t(p)}
            </Typography>
          ))}
        </Stack>

        <Box sx={{ mt: 5 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
            {t("stackTitle")}
          </Typography>
          <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1 }}>
            {STACK.map((item) => (
              <Chip
                key={item}
                label={item}
                variant="outlined"
                sx={{ borderColor: "divider", fontWeight: 600 }}
              />
            ))}
          </Stack>
        </Box>

        <Paper
          elevation={0}
          sx={{
            mt: 5,
            p: { xs: 3, md: 4 },
            borderRadius: `${radii.card}px`,
            border: "1px solid",
            borderColor: "divider",
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { sm: "center" },
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              {t("openTitle")}
            </Typography>
            <Typography color="text.secondary">{t("openBody")}</Typography>
          </Box>
          <Button
            component="a"
            href={siteConfig.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="contained"
            startIcon={<GitHubIcon />}
            sx={{ flexShrink: 0 }}
          >
            GitHub
          </Button>
        </Paper>
      </Container>
    </Box>
  );
}
