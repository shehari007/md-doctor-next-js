import { Box, Container, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import { FAQ_IDS } from "@/lib/faq";
import SectionHeading from "./SectionHeading";

/**
 * Server Component. Answers are always visible (not collapsed) so they are
 * easy to scan and fully weighted by search engines; the same copy feeds the
 * FAQPage structured data on the homepage.
 */
export default function Faq() {
  const t = useTranslations("home");

  return (
    <Box
      component="section"
      id="faq"
      aria-labelledby="faq-title"
      sx={{ py: { xs: 8, md: 12 }, scrollMarginTop: 72 }}
    >
      <Container maxWidth="lg">
        <SectionHeading id="faq-title" title={t("faqTitle")} />
        <Box
          sx={{
            display: "grid",
            columnGap: { md: 8 },
            gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "repeat(2, minmax(0, 1fr))" },
          }}
        >
          {FAQ_IDS.map((id) => (
            <Box key={id} sx={{ py: 3, borderTop: "1px solid", borderColor: "divider" }}>
              <Typography variant="h3" sx={{ fontSize: "1.3rem", mb: 1 }}>
                {t(`faq.${id}.q`)}
              </Typography>
              <Typography color="text.secondary">{t(`faq.${id}.a`)}</Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
