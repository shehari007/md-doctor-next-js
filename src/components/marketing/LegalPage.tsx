import { Box, Container, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import PageHero from "./PageHero";

type LegalNamespace = "privacy" | "terms";

/** Server Component: numbered sections, typeset like a printed document. */
export default function LegalPage({
  namespace,
  sectionCount,
}: {
  namespace: LegalNamespace;
  sectionCount: number;
}) {
  const t = useTranslations(namespace);
  const tp = useTranslations("privacy");
  const sections = Array.from({ length: sectionCount }, (_, i) => i + 1);

  return (
    <Box sx={{ pb: { xs: 8, md: 12 } }}>
      <PageHero
        eyebrow={`${namespace}.md`}
        title={t("title")}
        subtitle={t("intro")}
        meta={t("updated")}
      />
      <Container maxWidth="lg" sx={{ pt: { xs: 3, md: 5 } }}>
        <Box component="ol" sx={{ listStyle: "none", m: 0, p: 0, maxWidth: 820 }}>
          {sections.map((n) => (
            <Box
              component="li"
              key={n}
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "2.25rem minmax(0, 1fr)", md: "3.5rem minmax(0, 1fr)" },
                py: { xs: 3, md: 3.5 },
                borderBottom: "1px solid",
                borderColor: "divider",
              }}
            >
              <Box sx={{ fontFamily: "var(--md-font-mono)", fontSize: "0.82rem", color: "primary.main", pt: 0.6 }}>
                {String(n).padStart(2, "0")}
              </Box>
              <Box>
                <Typography variant="h2" sx={{ fontSize: { xs: "1.3rem", md: "1.45rem" }, mb: 1 }}>
                  {t(`s${n}Title`)}
                </Typography>
                <Typography color="text.secondary">{t(`s${n}Body`)}</Typography>
              </Box>
            </Box>
          ))}
        </Box>

        {namespace === "privacy" && (
          <Typography color="text.secondary" sx={{ mt: 4 }}>
            <Link href="/contact" className="md-link md-link--accent">
              {tp("contactNote")}
            </Link>
          </Typography>
        )}
      </Container>
    </Box>
  );
}
