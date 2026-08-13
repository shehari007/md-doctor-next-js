"use client";

import { type ReactNode } from "react";
import { Box, Container, Paper, Stack, Typography } from "@mui/material";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import HandymanRounded from "@mui/icons-material/HandymanRounded";
import VisibilityRounded from "@mui/icons-material/VisibilityRounded";
import BoltRounded from "@mui/icons-material/BoltRounded";
import ImportExportRounded from "@mui/icons-material/ImportExportRounded";
import ShieldRounded from "@mui/icons-material/ShieldRounded";
import TranslateRounded from "@mui/icons-material/TranslateRounded";
import { radii } from "@/theme/theme";

const MotionPaper = motion.create(Paper);

interface Feature {
  key: string;
  icon: ReactNode;
  color: string;
}

const FEATURES: Feature[] = [
  { key: "editor", icon: <HandymanRounded />, color: "#6d5efc" },
  { key: "preview", icon: <VisibilityRounded />, color: "#22d3ee" },
  { key: "cursor", icon: <BoltRounded />, color: "#f59e0b" },
  { key: "export", icon: <ImportExportRounded />, color: "#22c55e" },
  { key: "offline", icon: <ShieldRounded />, color: "#f43f5e" },
  { key: "i18n", icon: <TranslateRounded />, color: "#8b5cf6" },
];

export default function Features() {
  const t = useTranslations("home");

  return (
    <Box id="features" sx={{ py: { xs: 7, md: 11 }, scrollMarginTop: 80 }}>
      <Container maxWidth="lg">
        <Stack spacing={1.5} sx={{ mb: { xs: 5, md: 7 }, alignItems: "center", textAlign: "center" }}>
          <Typography variant="h3" sx={{ fontSize: { xs: "1.9rem", md: "2.6rem" } }}>
            {t("featuresTitle")}
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400, maxWidth: 620 }}>
            {t("featuresSubtitle")}
          </Typography>
        </Stack>

        <Box
          sx={{
            display: "grid",
            gap: 2.5,
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(3, 1fr)" },
          }}
        >
          {FEATURES.map((feature, i) => (
            <MotionPaper
              key={feature.key}
              elevation={0}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              whileHover={{ y: -4 }}
              sx={{
                p: 3,
                borderRadius: `${radii.card}px`,
                height: "100%",
                border: "1px solid",
                borderColor: "divider",
                transition: "border-color .2s ease, box-shadow .2s ease",
                "&:hover": {
                  borderColor: feature.color,
                  boxShadow: `0 20px 40px -28px ${feature.color}`,
                },
              }}
            >
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: `${radii.control}px`,
                  display: "grid",
                  placeItems: "center",
                  color: "#fff",
                  mb: 2,
                  background: `linear-gradient(135deg, ${feature.color}, ${feature.color}bb)`,
                  boxShadow: `0 12px 26px -12px ${feature.color}`,
                }}
              >
                {feature.icon}
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.8 }}>
                {t(`features.${feature.key}.title` as "features.editor.title")}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {t(`features.${feature.key}.desc` as "features.editor.desc")}
              </Typography>
            </MotionPaper>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
