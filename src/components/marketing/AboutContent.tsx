import { Box, Container, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import GitHubIcon from "@mui/icons-material/GitHub";
import { siteConfig } from "@/lib/config";
import PageHero from "./PageHero";

const STACK = [
  "Next.js 16",
  "React 19",
  "Material UI",
  "next-intl",
  "Dexie / IndexedDB",
  "react-markdown",
  "KaTeX",
  "Mermaid",
  "TypeScript",
];

/** Server Component. */
export default function AboutContent() {
  const t = useTranslations("about");

  const facts = [
    { term: t("factLicense"), value: "MIT" },
    { term: t("factStorage"), value: t("factStorageValue") },
    {
      term: t("factLanguages"),
      // <bdi> isolates each name so mixed Latin/Arabic text keeps its order.
      value: ["English", "Türkçe", "العربية", "اردو"].map((name, i) => (
        <span key={name}>
          {i > 0 && " · "}
          <bdi>{name}</bdi>
        </span>
      )),
    },
    { term: t("factAuthor"), value: siteConfig.author },
  ];

  return (
    <Box sx={{ pb: { xs: 8, md: 12 } }}>
      <PageHero eyebrow="about.md" title={t("title")} subtitle={t("subtitle")} />
      <Container
        maxWidth="lg"
        sx={{
          pt: { xs: 5, md: 8 },
          display: "grid",
          gap: { xs: 6, md: 10 },
          gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 1fr) 320px" },
          alignItems: "start",
        }}
      >
        <Box sx={{ maxWidth: 680 }}>
          <Typography
            sx={{ fontFamily: "var(--md-font-serif)", fontSize: { xs: "1.35rem", md: "1.55rem" }, lineHeight: 1.45, mb: 3 }}
          >
            {t("p1")}
          </Typography>
          {(["p2", "p3", "p4"] as const).map((p) => (
            <Typography key={p} sx={{ fontSize: "1.06rem", color: "text.secondary", mb: 2.5 }}>
              {t(p)}
            </Typography>
          ))}

          <Typography variant="h2" sx={{ fontSize: "1.6rem", mt: 6, mb: 2 }}>
            {t("stackTitle")}
          </Typography>
          <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0, display: "flex", flexWrap: "wrap", gap: 1 }}>
            {STACK.map((item) => (
              <li key={item}>
                <code className="md-chip">{item}</code>
              </li>
            ))}
          </Box>
        </Box>

        <Box component="aside" sx={{ position: { md: "sticky" }, top: { md: 96 } }}>
          <Box
            component="dl"
            sx={{
              m: 0,
              borderTop: "1px solid",
              borderColor: "divider",
              "& dt": {
                fontFamily: "var(--md-font-mono)",
                fontSize: "0.7rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "text.secondary",
                pt: 2,
              },
              "& dd": { m: 0, pb: 2, mt: 0.5, fontWeight: 600, borderBottom: "1px solid", borderColor: "divider" },
            }}
          >
            {facts.map((f) => (
              <Box key={f.term} sx={{ display: "contents" }}>
                <dt>{f.term}</dt>
                <dd>{f.value}</dd>
              </Box>
            ))}
          </Box>
          <Typography variant="h2" sx={{ fontSize: "1.3rem", mt: 4, mb: 1 }}>
            {t("openTitle")}
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 2 }}>
            {t("openBody")}
          </Typography>
          <a href={siteConfig.repoUrl} target="_blank" rel="noopener noreferrer" className="md-link md-link--accent">
            <GitHubIcon sx={{ fontSize: 18, verticalAlign: "-3px", marginInlineEnd: 0.75 }} />
            {siteConfig.repoUrl.replace("https://", "")}
          </a>
        </Box>
      </Container>
    </Box>
  );
}
