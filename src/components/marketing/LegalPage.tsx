"use client";

import { Box, Container, Paper, Stack, Typography } from "@mui/material";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { radii } from "@/theme/theme";
import PageHero from "./PageHero";

type LegalNamespace = "privacy" | "terms";

export default function LegalPage({
  namespace,
  sectionCount,
}: {
  namespace: LegalNamespace;
  sectionCount: number;
}) {
  const t = useTranslations(namespace);
  const sections = Array.from({ length: sectionCount }, (_, i) => i + 1);

  return (
    <Box sx={{ pb: { xs: 8, md: 12 } }}>
      <PageHero title={t("title")} subtitle={t("intro")} eyebrow={t("updated")} />
      <Container maxWidth="md">
        <Stack spacing={2.5}>
          {sections.map((n, i) => (
            <Paper
              key={n}
              component={motion.div}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.3) }}
              elevation={0}
              sx={{
                p: { xs: 2.5, md: 3.5 },
                borderRadius: `${radii.card}px`,
                border: "1px solid",
                borderColor: "divider",
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                {t(`s${n}Title` as "s1Title")}
              </Typography>
              <Typography color="text.secondary">
                {t(`s${n}Body` as "s1Body")}
              </Typography>
            </Paper>
          ))}
        </Stack>

        {namespace === "privacy" && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 4, textAlign: "center" }}
          >
            {t("contactNote" as "intro")}
          </Typography>
        )}
      </Container>
    </Box>
  );
}
