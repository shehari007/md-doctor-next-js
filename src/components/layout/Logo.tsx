"use client";

import { Box, Typography } from "@mui/material";
import { brandGradient } from "@/theme/theme";

export default function Logo({
  size = 34,
  withWordmark = true,
}: {
  size?: number;
  withWordmark?: boolean;
}) {
  return (
    <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1.1 }}>
      <Box
        sx={{
          width: size,
          height: size,
          borderRadius: `${Math.round(size * 0.3)}px`,
          background: brandGradient,
          display: "grid",
          placeItems: "center",
          boxShadow: "0 8px 20px -8px rgba(109,94,252,0.85)",
          flexShrink: 0,
        }}
        aria-hidden
      >
        <svg
          width={size * 0.62}
          height={size * 0.62}
          viewBox="0 0 24 24"
          fill="none"
          stroke="#fff"
          strokeWidth={2.4}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 18V6l4 5 4-5v12" />
          <path d="M17 6v9" />
          <path d="M14 12l3 3 3-3" />
        </svg>
      </Box>
      {withWordmark && (
        <Typography
          component="span"
          sx={{
            fontWeight: 800,
            fontSize: size * 0.55,
            letterSpacing: "-0.02em",
            lineHeight: 1,
            whiteSpace: "nowrap",
          }}
        >
          MD{" "}
          <Box
            component="span"
            sx={{
              background: brandGradient,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Doctor
          </Box>
        </Typography>
      )}
    </Box>
  );
}
