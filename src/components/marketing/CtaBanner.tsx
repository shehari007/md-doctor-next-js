"use client";

import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import { Link } from "@/i18n/navigation";
import { brandGradient, radii } from "@/theme/theme";

export default function CtaBanner() {
  const t = useTranslations("home");

  return (
    <Container maxWidth="lg" sx={{ pb: { xs: 8, md: 12 } }}>
      <Box
        component={motion.div}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        sx={{
          position: "relative",
          overflow: "hidden",
          borderRadius: `${radii.surface}px`,
          px: { xs: 3, md: 8 },
          py: { xs: 6, md: 8 },
          textAlign: "center",
          color: "#fff",
          background: brandGradient,
          boxShadow: "0 40px 80px -40px rgba(109,94,252,0.8)",
        }}
      >
        <Box
          aria-hidden
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.25), transparent 40%)",
            pointerEvents: "none",
          }}
        />
        <Stack spacing={2.5} sx={{ position: "relative", alignItems: "center" }}>
          <Typography variant="h3" sx={{ fontSize: { xs: "1.9rem", md: "2.7rem" }, fontWeight: 800 }}>
            {t("ctaTitle")}
          </Typography>
          <Typography variant="h6" sx={{ fontWeight: 400, opacity: 0.92, maxWidth: 560 }}>
            {t("ctaSubtitle")}
          </Typography>
          <Button
            component={Link}
            href="/editor"
            size="large"
            endIcon={<ArrowForwardRounded />}
            sx={{
              bgcolor: "#fff",
              color: "#1a1c2e",
              px: 4,
              "&:hover": { bgcolor: "rgba(255,255,255,0.9)" },
            }}
          >
            {t("ctaButton")}
          </Button>
        </Stack>
      </Box>
    </Container>
  );
}
