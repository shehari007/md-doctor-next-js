"use client";

import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import HomeRounded from "@mui/icons-material/HomeRounded";
import { Link } from "@/i18n/navigation";
import { brandGradient } from "@/theme/theme";

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 10, md: 16 } }}>
      <Stack
        component={motion.div}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        spacing={2.5}
        sx={{ alignItems: "center", textAlign: "center" }}
      >
        <Box
          sx={{
            fontSize: { xs: "5rem", md: "8rem" },
            fontWeight: 900,
            lineHeight: 1,
            background: brandGradient,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          404
        </Box>
        <Typography variant="h4" sx={{ fontWeight: 800 }}>
          {t("title")}
        </Typography>
        <Typography color="text.secondary">{t("subtitle")}</Typography>
        <Button
          component={Link}
          href="/"
          variant="contained"
          size="large"
          startIcon={<HomeRounded />}
        >
          {t("cta")}
        </Button>
      </Stack>
    </Container>
  );
}
