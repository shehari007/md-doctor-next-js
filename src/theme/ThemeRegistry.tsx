"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { getTheme, type ColorMode, type Direction } from "./theme";

interface ColorModeContextValue {
  mode: ColorMode;
  toggle: () => void;
  setMode: (mode: ColorMode) => void;
}

const ColorModeContext = createContext<ColorModeContextValue>({
  mode: "dark",
  toggle: () => {},
  setMode: () => {},
});

export function useColorMode() {
  return useContext(ColorModeContext);
}

const COOKIE_KEY = "md-color-mode";

function persistMode(mode: ColorMode) {
  try {
    document.cookie = `${COOKIE_KEY}=${mode}; path=/; max-age=31536000; samesite=lax`;
    localStorage.setItem(COOKIE_KEY, mode);
  } catch {
    /* storage unavailable, ignore */
  }
}

export default function ThemeRegistry({
  children,
  initialMode,
  direction,
}: {
  children: ReactNode;
  initialMode: ColorMode;
  direction: Direction;
}) {
  const [mode, setModeState] = useState<ColorMode>(initialMode);

  const setMode = useCallback((next: ColorMode) => {
    setModeState(next);
    persistMode(next);
  }, []);

  const toggle = useCallback(() => {
    setModeState((prev) => {
      const next = prev === "light" ? "dark" : "light";
      persistMode(next);
      return next;
    });
  }, []);

  const theme = useMemo(() => getTheme(mode, direction), [mode, direction]);

  const contextValue = useMemo<ColorModeContextValue>(
    () => ({ mode, toggle, setMode }),
    [mode, toggle, setMode],
  );

  // RTL is handled through the theme's `direction`, MUI's direction-aware
  // components, and CSS logical properties (inset-inline, border-inline, …).
  // We deliberately avoid stylis-plugin-rtl, which can crash during SSR.
  return (
    <AppRouterCacheProvider options={{ key: "mui" }}>
      <ColorModeContext.Provider value={contextValue}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </ColorModeContext.Provider>
    </AppRouterCacheProvider>
  );
}
