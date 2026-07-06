"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useTranslations } from "next-intl";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Stack,
  Box,
} from "@mui/material";
import CloudOffRoundedIcon from "@mui/icons-material/CloudOffRounded";
import { clearAllDocuments } from "./db";

export type ConsentState = "unknown" | "granted" | "denied";
const CONSENT_KEY = "md-storage-consent";

interface StorageContextValue {
  ready: boolean;
  consent: ConsentState;
  /** Ask for consent if we don't have an answer yet. Returns true if already granted. */
  ensureConsent: () => boolean;
  grant: () => void;
  deny: () => void;
  openPrompt: () => void;
  clearAll: () => Promise<void>;
}

const StorageContext = createContext<StorageContextValue | null>(null);

export function useStorage(): StorageContextValue {
  const ctx = useContext(StorageContext);
  if (!ctx) throw new Error("useStorage must be used within StorageProvider");
  return ctx;
}

export function StorageProvider({ children }: { children: ReactNode }) {
  const t = useTranslations("storage");
  const [ready, setReady] = useState(false);
  const [consent, setConsent] = useState<ConsentState>("unknown");
  const [promptOpen, setPromptOpen] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(CONSENT_KEY) as ConsentState | null;
      if (stored === "granted" || stored === "denied") setConsent(stored);
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  const persist = useCallback((value: ConsentState) => {
    setConsent(value);
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch {
      /* ignore */
    }
  }, []);

  const grant = useCallback(() => {
    persist("granted");
    setPromptOpen(false);
  }, [persist]);

  const deny = useCallback(() => {
    persist("denied");
    setPromptOpen(false);
  }, [persist]);

  const openPrompt = useCallback(() => setPromptOpen(true), []);

  const ensureConsent = useCallback(() => {
    if (consent === "granted") return true;
    if (consent === "unknown") setPromptOpen(true);
    return false;
  }, [consent]);

  const clearAll = useCallback(async () => {
    await clearAllDocuments();
  }, []);

  const value = useMemo<StorageContextValue>(
    () => ({ ready, consent, ensureConsent, grant, deny, openPrompt, clearAll }),
    [ready, consent, ensureConsent, grant, deny, openPrompt, clearAll],
  );

  return (
    <StorageContext.Provider value={value}>
      {children}

      <Dialog
        open={promptOpen}
        onClose={() => setPromptOpen(false)}
        maxWidth="xs"
        slotProps={{ paper: { sx: { borderRadius: 3, p: 1 } } }}
      >
        <Box sx={{ display: "flex", justifyContent: "center", pt: 3 }}>
          <Box
            sx={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              bgcolor: "primary.main",
              color: "primary.contrastText",
              boxShadow: "0 12px 30px -12px rgba(109,94,252,0.9)",
            }}
          >
            <CloudOffRoundedIcon fontSize="large" />
          </Box>
        </Box>
        <DialogTitle sx={{ textAlign: "center", fontWeight: 800 }}>
          {t("title")}
        </DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ textAlign: "center" }}>
            {t("body")}
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Stack spacing={1.25} sx={{ width: "100%" }}>
            <Button fullWidth variant="contained" size="large" onClick={grant}>
              {t("allow")}
            </Button>
            <Button fullWidth color="inherit" onClick={deny}>
              {t("deny")}
            </Button>
          </Stack>
        </DialogActions>
      </Dialog>
    </StorageContext.Provider>
  );
}
