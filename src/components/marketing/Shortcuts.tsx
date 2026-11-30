import { Fragment } from "react";
import { Box, Container, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import SectionHeading from "./SectionHeading";

const MOD = ["Ctrl", "⌘"];

/** Key combos match the handlers in EditorTextArea / MarkdownEditor. */
const SHORTCUTS: { id: string; keys: string[][] }[] = [
  { id: "slash", keys: [["/"]] },
  { id: "bold", keys: [MOD, ["B"]] },
  { id: "italic", keys: [MOD, ["I"]] },
  { id: "link", keys: [MOD, ["K"]] },
  { id: "save", keys: [MOD, ["S"]] },
  { id: "indent", keys: [["Tab"]] },
  { id: "list", keys: [["Enter"]] },
];

/** A keycap group: alternatives joined by "/", combos by "+". */
function Keys({ keys }: { keys: string[][] }) {
  return (
    <Box component="span" dir="ltr" sx={{ display: "inline-flex", alignItems: "center", gap: 0.6, flexWrap: "wrap" }}>
      {keys.map((alternatives, i) => (
        <Fragment key={i}>
          {i > 0 && <Box component="span" sx={{ color: "text.disabled" }}>+</Box>}
          {alternatives.map((key, j) => (
            <Fragment key={key}>
              {j > 0 && <Box component="span" sx={{ color: "text.disabled" }}>/</Box>}
              <kbd>{key}</kbd>
            </Fragment>
          ))}
        </Fragment>
      ))}
    </Box>
  );
}

/** Server Component: the keyboard workflow, as a real table. */
export default function Shortcuts() {
  const t = useTranslations("home");

  return (
    <Box
      component="section"
      aria-labelledby="shortcuts-title"
      sx={{ py: { xs: 8, md: 12 }, bgcolor: "background.paper", borderBlock: "1px solid", borderColor: "divider" }}
    >
      <Container
        maxWidth="lg"
        sx={{
          display: "grid",
          gap: { xs: 4, md: 8 },
          gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 0.9fr) minmax(0, 1.1fr)" },
          alignItems: "start",
        }}
      >
        <Box>
          <SectionHeading id="shortcuts-title" title={t("shortcutsTitle")} subtitle={t("shortcutsSubtitle")} />
          <Link href="/markdown-cheat-sheet" className="md-link md-link--accent">
            {t("cheatSheetCta")} <span className="md-flip-rtl" style={{ display: "inline-block" }}>→</span>
          </Link>
        </Box>

        <Box
          component="table"
          sx={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "0.95rem",
            "& th": {
              textAlign: "start",
              fontFamily: "var(--md-font-mono)",
              fontSize: "0.7rem",
              fontWeight: 500,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "text.secondary",
              pb: 1.5,
              borderBottom: "1px solid",
              borderColor: "divider",
            },
            "& td": { py: 1.6, borderBottom: "1px solid", borderColor: "divider", verticalAlign: "middle" },
            "& td:first-of-type": { width: "45%", paddingInlineEnd: 2 },
          }}
        >
          <thead>
            <tr>
              <th scope="col">{t("shortcutsKeyHeader")}</th>
              <th scope="col">{t("shortcutsActionHeader")}</th>
            </tr>
          </thead>
          <tbody>
            {SHORTCUTS.map((s) => (
              <tr key={s.id}>
                <td>
                  <Keys keys={s.keys} />
                </td>
                <td>
                  <Typography component="span">{t(`shortcuts.${s.id}`)}</Typography>
                </td>
              </tr>
            ))}
          </tbody>
        </Box>
      </Container>
    </Box>
  );
}
