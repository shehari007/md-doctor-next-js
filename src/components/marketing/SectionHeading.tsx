import { Box, Typography } from "@mui/material";
import { fontMono } from "@/theme/theme";

/**
 * Section title styled like a rendered Markdown heading: the `##` source
 * marker sits in front as a CSS pseudo-element, so it is decorative only and
 * never becomes part of the heading text that crawlers and screen readers see.
 */
export default function SectionHeading({
  id,
  title,
  subtitle,
  marker = "##",
}: {
  id: string;
  title: string;
  subtitle?: string;
  marker?: string;
}) {
  return (
    <Box sx={{ mb: { xs: 4, md: 6 }, maxWidth: 760 }}>
      <Typography
        id={id}
        variant="h2"
        sx={{
          fontSize: { xs: "2rem", md: "2.7rem" },
          "&::before": {
            content: `"${marker}"`,
            fontFamily: fontMono,
            fontSize: "0.42em",
            fontWeight: 500,
            letterSpacing: 0,
            color: "primary.main",
            verticalAlign: "0.45em",
            marginInlineEnd: "0.7em",
          },
        }}
      >
        {title}
      </Typography>
      {subtitle && (
        <Typography sx={{ mt: 1.5, color: "text.secondary", fontSize: { xs: "1.02rem", md: "1.12rem" } }}>
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}
