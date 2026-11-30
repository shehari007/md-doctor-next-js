import { useTranslations } from "next-intl";
import { Box, Container, Typography } from "@mui/material";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/lib/config";
import { fontMono } from "@/theme/theme";
import Logo from "./Logo";

interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

/** Server Component: plain links, no client JavaScript. */
export default function Footer() {
  const t = useTranslations("footer");
  const tn = useTranslations("nav");

  const columns: { title: string; links: FooterLink[] }[] = [
    {
      title: t("product"),
      links: [
        { label: t("openEditor"), href: "/editor" },
        { label: tn("cheatSheet"), href: "/markdown-cheat-sheet" },
        { label: tn("features"), href: "/#features" },
        { label: t("faq"), href: "/#faq" },
      ],
    },
    {
      title: t("resources"),
      links: [
        { label: tn("about"), href: "/about" },
        { label: t("sourceCode"), href: siteConfig.repoUrl, external: true },
        { label: t("reportIssue"), href: `${siteConfig.repoUrl}/issues`, external: true },
      ],
    },
    {
      title: t("legal"),
      links: [
        { label: tn("privacy"), href: "/privacy" },
        { label: tn("terms"), href: "/terms" },
        { label: tn("contact"), href: "/contact" },
      ],
    },
  ];

  return (
    <Box
      component="footer"
      className="md-no-print"
      sx={{ mt: "auto", borderTop: "1px solid", borderColor: "divider" }}
    >
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <Box
          sx={{
            display: "grid",
            gap: { xs: 4, md: 3 },
            // minmax(0, …) lets tracks shrink below min-content so long
            // localized labels can't force horizontal page overflow.
            gridTemplateColumns: {
              xs: "repeat(2, minmax(0, 1fr))",
              md: "1.6fr repeat(3, minmax(0, 1fr))",
            },
          }}
        >
          <Box sx={{ gridColumn: { xs: "1 / -1", md: "auto" }, maxWidth: 340 }}>
            <Link href="/" aria-label={siteConfig.name} style={{ textDecoration: "none" }}>
              <Logo />
            </Link>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
              {t("tagline")}
            </Typography>
          </Box>

          {columns.map((col) => (
            <Box component="nav" key={col.title} aria-label={col.title}>
              <Typography variant="overline" component="p" color="text.secondary">
                {col.title}
              </Typography>
              <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0, mt: 1.5, display: "grid", gap: 1.1 }}>
                {col.links.map((link) => (
                  <Box component="li" key={link.label} sx={{ fontSize: "0.92rem" }}>
                    {link.external ? (
                      <a href={link.href} target="_blank" rel="noopener noreferrer" className="md-link">
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href} className="md-link">
                        {link.label}
                      </Link>
                    )}
                  </Box>
                ))}
              </Box>
            </Box>
          ))}
        </Box>

        <Box
          sx={{
            mt: { xs: 5, md: 7 },
            pt: 3,
            borderTop: "1px solid",
            borderColor: "divider",
            display: "flex",
            flexWrap: "wrap",
            gap: 1.5,
            justifyContent: "space-between",
            fontFamily: fontMono,
            fontSize: "0.78rem",
            color: "text.secondary",
          }}
        >
          <span>
            © {siteConfig.year} {siteConfig.name} · {t("license")}
          </span>
          <span>
            {t("madeBy")}{" "}
            <a href={siteConfig.authorUrl} target="_blank" rel="noopener noreferrer" className="md-link md-link--accent">
              {siteConfig.author}
            </a>
          </span>
        </Box>
      </Container>
    </Box>
  );
}
