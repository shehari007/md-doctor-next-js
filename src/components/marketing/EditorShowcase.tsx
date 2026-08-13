"use client";

import { Box, Paper, Stack, Typography } from "@mui/material";
import { brandGradient, radii } from "@/theme/theme";

const mono =
  '"SFMono-Regular", ui-monospace, "Cascadia Code", Menlo, Consolas, monospace';

function Dot({ color }: { color: string }) {
  return <Box sx={{ width: 12, height: 12, borderRadius: "50%", bgcolor: color }} />;
}

export default function EditorShowcase() {
  return (
    <Paper
      elevation={0}
      sx={{
        borderRadius: `${radii.surface}px`,
        overflow: "hidden",
        border: "1px solid",
        borderColor: "divider",
        boxShadow: (theme) =>
          theme.palette.mode === "light"
            ? "0 40px 80px -40px rgba(24,27,52,0.4)"
            : "0 40px 90px -40px rgba(0,0,0,0.8)",
        maxWidth: 940,
        mx: "auto",
      }}
    >
      {/* Window chrome */}
      <Stack
        direction="row"
        spacing={1.2}
        sx={{
          alignItems: "center",
          px: 2,
          py: 1.2,
          borderBottom: "1px solid",
          borderColor: "divider",
          bgcolor: (theme) =>
            theme.palette.mode === "light" ? "#fbfbfe" : "rgba(255,255,255,0.02)",
        }}
      >
        <Dot color="#ff5f57" />
        <Dot color="#febc2e" />
        <Dot color="#28c840" />
        <Box sx={{ flex: 1 }} />
        <Box
          sx={{
            px: 1.6,
            py: 0.4,
            borderRadius: "6px",
            fontSize: "0.72rem",
            fontWeight: 600,
            color: "text.secondary",
            border: "1px solid",
            borderColor: "divider",
          }}
        >
          md-doctor · welcome.md
        </Box>
        <Box sx={{ flex: 1 }} />
      </Stack>

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" } }}>
        {/* Source pane */}
        <Box
          sx={{
            p: 2.5,
            fontFamily: mono,
            fontSize: "0.8rem",
            lineHeight: 1.9,
            borderInlineEnd: { sm: "1px solid" },
            borderBottom: { xs: "1px solid", sm: "none" },
            borderColor: "divider",
            bgcolor: (theme) =>
              theme.palette.mode === "light" ? "#fcfcff" : "rgba(255,255,255,0.015)",
            overflowX: "auto",
          }}
        >
          <Box sx={{ color: "primary.main", fontWeight: 700 }}># Release notes</Box>
          <Box sx={{ color: "text.secondary" }}>Ship **fast**, write _clearly_.</Box>
          <Box sx={{ height: 8 }} />
          <Box sx={{ color: "secondary.main" }}>## Highlights</Box>
          <Box>- ✅ Live preview</Box>
          <Box>- ✅ Export to PDF</Box>
          <Box>- [ ] World domination</Box>
          <Box sx={{ height: 8 }} />
          <Box sx={{ color: "warning.main" }}>```ts</Box>
          <Box>const md = new Doctor();</Box>
          <Box sx={{ color: "warning.main" }}>```</Box>
        </Box>

        {/* Rendered pane */}
        <Box sx={{ p: 2.5 }}>
          <Typography variant="h6" sx={{ fontWeight: 800, mb: 0.5 }}>
            Release notes
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
            Ship <b>fast</b>, write <i>clearly</i>.
          </Typography>
          <Box
            sx={{
              display: "inline-block",
              px: 1,
              py: 0.2,
              mb: 1,
              borderRadius: 1,
              fontSize: "0.9rem",
              fontWeight: 700,
              background: brandGradient,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Highlights
          </Box>
          <Stack spacing={0.6} sx={{ mb: 1.5 }}>
            <Typography variant="body2">✅ Live preview</Typography>
            <Typography variant="body2">✅ Export to PDF</Typography>
            <Typography variant="body2" sx={{ color: "text.disabled" }}>
              ☐ World domination
            </Typography>
          </Stack>
          <Box
            sx={{
              p: 1.4,
              borderRadius: `${radii.chip}px`,
              fontFamily: mono,
              fontSize: "0.78rem",
              border: "1px solid",
              borderColor: "divider",
              bgcolor: (theme) =>
                theme.palette.mode === "light" ? "#f7f8fc" : "rgba(255,255,255,0.03)",
            }}
          >
            <Box component="span" sx={{ color: "#cf222e" }}>const</Box>{" "}
            <Box component="span" sx={{ color: "#0550ae" }}>md</Box> ={" "}
            <Box component="span" sx={{ color: "#8250df" }}>new</Box>{" "}
            <Box component="span" sx={{ color: "#953800" }}>Doctor</Box>();
          </Box>
        </Box>
      </Box>
    </Paper>
  );
}
