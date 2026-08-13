"use client";

import { Box, Button, Chip, Container, Stack, Typography } from "@mui/material";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import AutoAwesomeRounded from "@mui/icons-material/AutoAwesomeRounded";
import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import GitHubIcon from "@mui/icons-material/GitHub";
import CheckCircleRounded from "@mui/icons-material/CheckCircleRounded";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/lib/config";
import { brandGradient, radii } from "@/theme/theme";
import EditorShowcase from "./EditorShowcase";

const MotionBox = motion.create(Box);

export default function Hero() {
  const t = useTranslations("home");

  const trust = [t("trustOffline"), t("trustNoAccount"), t("trustPrivate")];

  return (
    <Box sx={{ position: "relative", overflow: "hidden", pt: { xs: 6, md: 9 }, pb: { xs: 6, md: 10 } }}>
      {/* Ambient gradient blobs */}
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          top: -160,
          insetInlineStart: "-10%",
          width: 520,
          height: 520,
          background: "radial-gradient(circle at center, rgba(109,94,252,0.28), transparent 62%)",
          filter: "blur(20px)",
          pointerEvents: "none",
        }}
      />
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          top: 40,
          insetInlineEnd: "-8%",
          width: 460,
          height: 460,
          background: "radial-gradient(circle at center, rgba(34,211,238,0.22), transparent 62%)",
          filter: "blur(20px)",
          pointerEvents: "none",
        }}
      />

      <Container maxWidth="lg" sx={{ position: "relative" }}>
        <Stack spacing={3} sx={{ alignItems: "center", textAlign: "center" }}>
          <MotionBox
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Chip
              icon={<AutoAwesomeRounded />}
              label={t("badge")}
              sx={{
                px: 1,
                fontWeight: 600,
                borderRadius: `${radii.chip}px`,
                border: "1px solid",
                borderColor: "divider",
                bgcolor: "background.paper",
              }}
            />
          </MotionBox>

          <MotionBox
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            sx={{ maxWidth: 860 }}
          >
            <Typography
              variant="h1"
              sx={{ fontSize: { xs: "2.5rem", sm: "3.4rem", md: "4.1rem" } }}
            >
              {t("heroTitleTop")}{" "}
              <Box
                component="span"
                sx={{
                  background: brandGradient,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {t("heroTitleHighlight")}
              </Box>
            </Typography>
          </MotionBox>

          <MotionBox
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            sx={{ maxWidth: 680 }}
          >
            <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400 }}>
              {t("heroSubtitle")}
            </Typography>
          </MotionBox>

          <MotionBox
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
          >
            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
              <Button
                component={Link}
                href="/editor"
                variant="contained"
                size="large"
                endIcon={<ArrowForwardRounded />}
                sx={{ background: brandGradient, px: 3.5 }}
              >
                {t("ctaPrimary")}
              </Button>
              <Button
                component="a"
                href={siteConfig.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outlined"
                size="large"
                color="inherit"
                startIcon={<GitHubIcon />}
                sx={{ borderColor: "divider" }}
              >
                {t("ctaSecondary")}
              </Button>
            </Stack>
          </MotionBox>

          <MotionBox
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.26 }}
          >
            <Stack
              direction="row"
              spacing={{ xs: 2, sm: 3 }}
              sx={{ flexWrap: "wrap", justifyContent: "center", rowGap: 1 }}
            >
              {trust.map((item) => (
                <Stack key={item} direction="row" spacing={0.6} sx={{ alignItems: "center" }}>
                  <CheckCircleRounded sx={{ fontSize: 18, color: "success.main" }} />
                  <Typography variant="body2" color="text.secondary">
                    {item}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </MotionBox>
        </Stack>

        <MotionBox
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          sx={{ mt: { xs: 5, md: 7 } }}
        >
          <EditorShowcase />
        </MotionBox>
      </Container>
    </Box>
  );
}
