"use client";

import { Box, Container, Stack, Typography } from "@mui/material";
import { motion } from "motion/react";
import { brandGradient } from "@/theme/theme";

export default function PageHero({
  title,
  subtitle,
  eyebrow,
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
}) {
  return (
    <Box sx={{ position: "relative", overflow: "hidden", pt: { xs: 6, md: 9 }, pb: { xs: 3, md: 4 } }}>
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          top: -140,
          insetInlineStart: "50%",
          transform: "translateX(-50%)",
          width: 560,
          height: 360,
          background: "radial-gradient(circle at center, rgba(109,94,252,0.2), transparent 65%)",
          filter: "blur(18px)",
          pointerEvents: "none",
        }}
      />
      <Container maxWidth="md" sx={{ position: "relative" }}>
        <Stack
          component={motion.div}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          spacing={1.5}
          sx={{ textAlign: "center", alignItems: "center" }}
        >
          {eyebrow && (
            <Typography
              variant="overline"
              sx={{
                fontWeight: 700,
                letterSpacing: "0.14em",
                background: brandGradient,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {eyebrow}
            </Typography>
          )}
          <Typography variant="h2" sx={{ fontSize: { xs: "2.2rem", md: "3rem" } }}>
            {title}
          </Typography>
          {subtitle && (
            <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400, maxWidth: 560 }}>
              {subtitle}
            </Typography>
          )}
        </Stack>
      </Container>
    </Box>
  );
}
