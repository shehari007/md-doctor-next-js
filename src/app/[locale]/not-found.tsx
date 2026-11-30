"use client";

import { Box, Container, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import ArrowBackRounded from "@mui/icons-material/ArrowBackRounded";
import ButtonLink from "@/components/ui/ButtonLink";
import { fontMono } from "@/theme/theme";

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <Container maxWidth="md" sx={{ py: { xs: 10, md: 16 } }}>
      <Box
        dir="ltr"
        sx={{
          fontFamily: fontMono,
          fontSize: "0.85rem",
          color: "text.secondary",
          mb: 3,
          textAlign: "start",
        }}
      >
        <Box component="span" sx={{ color: "primary.main" }}>
          &gt;
        </Box>{" "}
        404 · page-not-found.md
      </Box>
      <Typography variant="h1" sx={{ fontSize: { xs: "2.6rem", md: "3.6rem" } }} className="md-caret">
        {t("title")}
      </Typography>
      <Typography color="text.secondary" sx={{ mt: 2, mb: 4, fontSize: "1.1rem" }}>
        {t("subtitle")}
      </Typography>
      <ButtonLink
        href="/"
        variant="contained"
        size="large"
        startIcon={<ArrowBackRounded className="md-flip-rtl" />}
      >
        {t("cta")}
      </ButtonLink>
    </Container>
  );
}
