import { Box, Container, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import ButtonLink from "@/components/ui/ButtonLink";
import StaticMarkdown from "@/components/markdown/StaticMarkdown";
import { CHEAT_SHEET, type CheatSheetItem } from "@/lib/markdown/cheatsheet";
import { fontMono, radii } from "@/theme/theme";
import PageHero from "./PageHero";
import SectionHeading from "./SectionHeading";
import SnippetActions from "./SnippetActions";

const paneLabelSx = {
  fontFamily: fontMono,
  fontSize: "0.68rem",
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: "text.secondary",
} as const;

/** Static stand-in for the Mermaid flowchart (Mermaid needs a browser DOM). */
function MermaidIllustration({ note }: { note: string }) {
  const nodes = ["Write", "Preview", "Export"];
  return (
    <Box>
      <svg viewBox="0 0 330 64" width="100%" style={{ maxWidth: 360, display: "block" }} role="img" aria-label="Write → Preview → Export">
        {nodes.map((label, i) => (
          <g key={label} transform={`translate(${i * 115}, 12)`}>
            <rect
              width="90"
              height="40"
              rx="6"
              style={{ fill: "var(--md-accent-soft)", stroke: "var(--mui-palette-primary-main)" }}
              strokeWidth="1.25"
            />
            <text
              x="45"
              y="25"
              textAnchor="middle"
              style={{ fill: "var(--mui-palette-text-primary)", fontSize: 13, fontFamily: "var(--font-sans), sans-serif" }}
            >
              {label}
            </text>
            {i < nodes.length - 1 && (
              <path
                d="M94 20h17m-5-4 5 4-5 4"
                fill="none"
                strokeWidth="1.5"
                style={{ stroke: "var(--mui-palette-text-secondary)" }}
              />
            )}
          </g>
        ))}
      </svg>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
        {note}
      </Typography>
    </Box>
  );
}

function Entry({ item }: { item: CheatSheetItem }) {
  const t = useTranslations("cheatsheet");

  return (
    <Box
      component="article"
      id={item.id}
      aria-labelledby={`${item.id}-title`}
      sx={{ py: { xs: 4, md: 5 }, borderTop: "1px solid", borderColor: "divider", scrollMarginTop: 80 }}
    >
      <Typography id={`${item.id}-title`} variant="h3" sx={{ fontSize: { xs: "1.35rem", md: "1.5rem" } }}>
        {t(`items.${item.id}.title`)}
      </Typography>
      <Typography color="text.secondary" sx={{ mt: 0.75, mb: 2.5, maxWidth: 700 }}>
        {t(`items.${item.id}.desc`)}
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "repeat(2, minmax(0, 1fr))" },
          border: "1px solid",
          borderColor: "divider",
          borderRadius: `${radii.card}px`,
          overflow: "hidden",
          bgcolor: "background.paper",
        }}
      >
        {/* Source */}
        <Box
          sx={{
            minWidth: 0,
            borderInlineEnd: { md: "1px solid" },
            borderBottom: { xs: "1px solid", md: "none" },
            borderColor: { xs: "divider", md: "divider" },
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 1,
              px: 2,
              py: 0.75,
              borderBottom: "1px solid",
              borderColor: "divider",
            }}
          >
            <Box component="span" sx={paneLabelSx}>
              {t("source")}
            </Box>
            <SnippetActions
              source={item.source}
              copyLabel={t("copy")}
              copiedLabel={t("copied")}
              tryLabel={t("tryIt")}
            />
          </Box>
          <Box
            component="pre"
            dir="ltr"
            sx={{
              m: 0,
              p: 2,
              overflowX: "auto",
              fontFamily: fontMono,
              fontSize: "0.84rem",
              lineHeight: 1.65,
              bgcolor: "var(--md-pre-bg)",
              height: { md: "calc(100% - 41px)" },
            }}
          >
            <code>{item.source}</code>
          </Box>
        </Box>

        {/* Result */}
        <Box sx={{ minWidth: 0 }}>
          <Box sx={{ ...paneLabelSx, px: 2, py: 1.35, borderBottom: "1px solid", borderColor: "divider" }}>
            {t("result")}
          </Box>
          <Box dir="ltr" sx={{ p: 2 }}>
            {item.illustration === "mermaid" ? (
              <MermaidIllustration note={t("mermaidNote")} />
            ) : (
              <StaticMarkdown source={item.source} />
            )}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

/** Server Component: the full cheat sheet with an in-page table of contents. */
export default function CheatSheet() {
  const t = useTranslations("cheatsheet");

  return (
    <Box sx={{ pb: { xs: 8, md: 12 } }}>
      <PageHero eyebrow="cheat-sheet.md" title={t("title")} subtitle={t("subtitle")} />

      <Container
        maxWidth="lg"
        sx={{
          pt: { xs: 4, md: 6 },
          display: "grid",
          gap: { xs: 4, md: 8 },
          gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "200px minmax(0, 1fr)" },
          alignItems: "start",
        }}
      >
        {/* Table of contents */}
        <Box
          component="nav"
          aria-label={t("onThisPage")}
          sx={{ position: { md: "sticky" }, top: { md: 88 }, maxHeight: { md: "calc(100dvh - 110px)" }, overflowY: { md: "auto" } }}
        >
          <Typography variant="overline" component="p" color="text.secondary" sx={{ mb: 1 }}>
            {t("onThisPage")}
          </Typography>
          <Box
            component="ol"
            sx={{
              listStyle: "none",
              p: 0,
              m: 0,
              display: { xs: "flex", md: "block" },
              flexWrap: "wrap",
              gap: 1,
              "& > li": { mb: { md: 2 } },
            }}
          >
            {CHEAT_SHEET.map((group) => (
              <li key={group.id}>
                <a href={`#${group.id}`} className="md-link md-link--accent">
                  {t(`groups.${group.id}`)}
                </a>
                <Box
                  component="ol"
                  sx={{
                    display: { xs: "none", md: "block" },
                    listStyle: "none",
                    p: 0,
                    m: 0,
                    mt: 1,
                    paddingInlineStart: 1.5,
                    borderInlineStart: "1px solid",
                    borderColor: "divider",
                    "& li": { py: 0.4, fontSize: "0.88rem" },
                  }}
                >
                  {group.items.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className="md-link">
                        {t(`items.${item.id}.title`)}
                      </a>
                    </li>
                  ))}
                </Box>
              </li>
            ))}
          </Box>
        </Box>

        <Box>
          {CHEAT_SHEET.map((group) => (
            <Box
              component="section"
              key={group.id}
              id={group.id}
              aria-labelledby={`${group.id}-title`}
              sx={{ mb: { xs: 6, md: 8 }, scrollMarginTop: 80 }}
            >
              <SectionHeading id={`${group.id}-title`} title={t(`groups.${group.id}`)} />
              {group.items.map((item) => (
                <Entry key={item.id} item={item} />
              ))}
            </Box>
          ))}

          <Box sx={{ pt: 4, borderTop: "1px solid", borderColor: "divider" }}>
            <Typography variant="h2" sx={{ fontSize: { xs: "1.7rem", md: "2.1rem" }, mb: 1.5 }}>
              {t("ctaTitle")}
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3, maxWidth: 600 }}>
              {t("ctaBody")}
            </Typography>
            <ButtonLink
              href="/editor"
              variant="contained"
              size="large"
              endIcon={<ArrowForwardRounded className="md-flip-rtl" />}
            >
              {t("ctaButton")}
            </ButtonLink>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
