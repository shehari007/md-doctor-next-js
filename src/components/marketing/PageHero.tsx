import type { ReactNode } from "react";
import { Box, Container, Typography } from "@mui/material";

/**
 * Server Component: the opening block of every content page. Renders the
 * page's single <h1>. The eyebrow reads like a file name (`about.md`), in
 * keeping with the site being a rendered Markdown document.
 */
export default function PageHero({
  title,
  subtitle,
  eyebrow,
  meta,
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  meta?: ReactNode;
}) {
  return (
    <Box component="header" sx={{ borderBottom: "1px solid", borderColor: "divider" }}>
      <Container maxWidth="lg" sx={{ pt: { xs: 6, md: 9 }, pb: { xs: 5, md: 7 } }}>
        {eyebrow && (
          <Typography variant="overline" component="p" sx={{ color: "primary.main", mb: 2 }}>
            {eyebrow}
          </Typography>
        )}
        <Typography variant="h1" sx={{ fontSize: { xs: "2.4rem", md: "3.5rem" }, maxWidth: 900 }}>
          {title}
        </Typography>
        {subtitle && (
          <Typography sx={{ mt: 2.5, maxWidth: 680, color: "text.secondary", fontSize: { xs: "1.05rem", md: "1.15rem" } }}>
            {subtitle}
          </Typography>
        )}
        {meta && (
          <Box sx={{ mt: 3, fontFamily: "var(--md-font-mono)", fontSize: "0.78rem", color: "text.secondary" }}>
            {meta}
          </Box>
        )}
      </Container>
    </Box>
  );
}
