import { Box, Container, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import { fontMono } from "@/theme/theme";
import SectionHeading from "./SectionHeading";

/** Each feature with a language-neutral syntax sample shown beside it. */
const FEATURES = [
  { key: "editor", sample: "Tab · Enter · ⌘Z" },
  { key: "preview", sample: "| a | b |  - [x]" },
  { key: "cursor", sample: "/table" },
  { key: "export", sample: ".md → .html → .pdf" },
  { key: "offline", sample: "IndexedDB · 0 uploads" },
  { key: "i18n", sample: "EN · TR · AR · UR" },
] as const;

/** Server Component: an indexed list, read like a document's contents page. */
export default function Features() {
  const t = useTranslations("home");

  return (
    <Box
      component="section"
      id="features"
      aria-labelledby="features-title"
      sx={{ py: { xs: 8, md: 12 }, scrollMarginTop: 72 }}
    >
      <Container maxWidth="lg">
        <SectionHeading id="features-title" title={t("featuresTitle")} subtitle={t("featuresSubtitle")} />

        <Box
          component="ol"
          sx={{ listStyle: "none", m: 0, p: 0, borderTop: "1px solid", borderColor: "divider" }}
        >
          {FEATURES.map((feature, i) => (
            <Box
              component="li"
              key={feature.key}
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "2.5rem minmax(0, 1fr)",
                  md: "3.5rem minmax(0, 0.9fr) minmax(0, 1.25fr) minmax(0, 0.75fr)",
                },
                columnGap: { xs: 1, md: 3 },
                rowGap: 1,
                alignItems: "baseline",
                py: { xs: 3, md: 3.5 },
                borderBottom: "1px solid",
                borderColor: "divider",
              }}
            >
              <Box sx={{ fontFamily: fontMono, fontSize: "0.82rem", color: "primary.main" }}>
                {String(i + 1).padStart(2, "0")}
              </Box>
              <Typography variant="h3" sx={{ fontSize: { xs: "1.35rem", md: "1.5rem" } }}>
                {t(`features.${feature.key}.title`)}
              </Typography>
              <Typography color="text.secondary" sx={{ gridColumn: { xs: 2, md: "auto" } }}>
                {t(`features.${feature.key}.desc`)}
              </Typography>
              <Box
                dir="ltr"
                sx={{
                  gridColumn: { xs: 2, md: "auto" },
                  justifySelf: { xs: "start", md: "end" },
                }}
              >
                <code className="md-chip">{feature.sample}</code>
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
