import { Box, Container, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import ButtonLink from "@/components/ui/ButtonLink";

/** Server Component: closing call to action. */
export default function CtaBanner() {
  const t = useTranslations("home");

  return (
    <Box
      component="section"
      aria-labelledby="cta-title"
      sx={{ bgcolor: "background.paper", borderTop: "1px solid", borderColor: "divider" }}
    >
      <Container
        maxWidth="lg"
        sx={{
          py: { xs: 8, md: 11 },
          display: "grid",
          gap: 4,
          gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 1fr) auto" },
          alignItems: "end",
        }}
      >
        <Box sx={{ maxWidth: 760 }}>
          <Typography
            id="cta-title"
            variant="h2"
            className="md-caret"
            sx={{ fontSize: { xs: "2.1rem", md: "3rem" } }}
          >
            {t("ctaTitle")}
          </Typography>
          <Typography sx={{ mt: 2, color: "text.secondary", fontSize: "1.1rem" }}>
            {t("ctaSubtitle")}
          </Typography>
        </Box>
        <ButtonLink
          href="/editor"
          variant="contained"
          size="large"
          endIcon={<ArrowForwardRounded className="md-flip-rtl" />}
          sx={{ justifySelf: { xs: "start", md: "end" } }}
        >
          {t("ctaButton")}
        </ButtonLink>
      </Container>
    </Box>
  );
}
