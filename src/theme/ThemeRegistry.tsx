"use client";

import { useMemo, type ReactNode } from "react";
import { ThemeProvider, useColorScheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { COLOR_MODE_STORAGE_KEY, getTheme, type Direction } from "./theme";

export type ColorMode = "light" | "dark";

/**
 * The resolved light/dark scheme. `mode` is `undefined` on the server and on
 * the first client render (the scheme is only known in the browser), so render
 * mode-specific UI with CSS (`[data-theme="dark"] &`) rather than this value.
 */
export function useColorMode() {
  const { mode, systemMode, setMode } = useColorScheme();
  const resolved = (mode === "system" ? systemMode : mode) as ColorMode | undefined;
  return {
    mode: resolved,
    toggle: () => setMode(resolved === "dark" ? "light" : "dark"),
    setMode: (next: ColorMode) => setMode(next),
  };
}

export default function ThemeRegistry({
  children,
  direction,
}: {
  children: ReactNode;
  direction: Direction;
}) {
  const theme = useMemo(() => getTheme(direction), [direction]);

  // RTL is handled through the theme's `direction`, MUI's direction-aware
  // components, and CSS logical properties (inset-inline, border-inline, …).
  // We deliberately avoid stylis-plugin-rtl, which can crash during SSR.
  return (
    <AppRouterCacheProvider options={{ key: "mui" }}>
      <ThemeProvider
        theme={theme}
        defaultMode="system"
        modeStorageKey={COLOR_MODE_STORAGE_KEY}
        disableTransitionOnChange
      >
        <CssBaseline enableColorScheme />
        {children}
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
