import { Box, Container, Stack, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import ButtonLink from "@/components/ui/ButtonLink";
import { fontMono } from "@/theme/theme";
import OpenFileButton from "./OpenFileButton";
import Specimen from "./Specimen";

/**
 * Server Component. The headline is the LCP element, so it renders fully
 * visible in the first HTML response — no entrance animation that would hold
 * it at opacity 0 until JavaScript hydrates.
 */
export default function Hero() {
  const t = useTranslations("home");
  const te = useTranslations("editor");

  const facts = [t("factLicense"), t("factNoAccount"), t("factPrivate"), t("factLanguages")];

  return (
    <Box
      component="section"
      aria-labelledby="hero-title"
      sx={{ borderBottom: "1px solid", borderColor: "divider" }}
    >
      <Container
        maxWidth="lg"
        sx={{
          py: { xs: 6, md: 10 },
          display: "grid",
          gap: { xs: 6, md: 7 },
          gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 1.05fr) minmax(0, 1fr)" },
          alignItems: "center",
        }}
      >
        <Box>
          <Typography variant="overline" component="p" sx={{ color: "primary.main", mb: 2.5 }}>
            {t("heroEyebrow")}
          </Typography>
          <Typography
            id="hero-title"
            variant="h1"
            sx={{ fontSize: { xs: "2.55rem", sm: "3.3rem", md: "3.9rem" } }}
          >
            {t("heroTitleTop")} <span className="md-mark">{t("heroTitleHighlight")}</span>
          </Typography>
          <Typography
            sx={{ mt: 3, maxWidth: 560, color: "text.secondary", fontSize: { xs: "1.05rem", md: "1.14rem" } }}
          >
            {t("heroSubtitle")}
          </Typography>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ mt: 4 }}>
            <ButtonLink
              href="/editor"
              variant="contained"
              size="large"
              endIcon={<ArrowForwardRounded className="md-flip-rtl" />}
            >
              {t("ctaPrimary")}
            </ButtonLink>
            <OpenFileButton label={t("ctaOpenFile")} errorLabel={te("importError")} />
          </Stack>

          <Box
            component="ul"
            sx={{
              listStyle: "none",
              p: 0,
              m: 0,
              mt: 4,
              display: "flex",
              flexWrap: "wrap",
              rowGap: 0.75,
              fontFamily: fontMono,
              fontSize: "0.78rem",
              color: "text.secondary",
              "& li:not(:last-of-type)::after": {
                content: '"·"',
                mx: 1.25,
                color: "text.disabled",
              },
            }}
          >
            {facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </Box>
        </Box>

        <Specimen
          sourceLabel={t("specimenSource")}
          renderedLabel={t("specimenRendered")}
          caption={t("specimenCaption")}
        />
      </Container>
    </Box>
  );
}
