"use client";

import { useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { useLocale, useTranslations } from "next-intl";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Drawer,
  IconButton,
  Stack,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/material";
import AddRounded from "@mui/icons-material/AddRounded";
import DeleteOutlineRounded from "@mui/icons-material/DeleteOutlineRounded";
import DescriptionRounded from "@mui/icons-material/DescriptionRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import { listDocuments, type MdDocument } from "@/lib/storage/db";
import { useStorage } from "@/lib/storage/StorageProvider";

interface Props {
  open: boolean;
  onClose: () => void;
  currentId: string | null;
  onOpenDoc: (doc: MdDocument) => void;
  onNewDoc: () => void;
  onDeleteDoc: (id: string) => void;
}

export default function DocumentDrawer({
  open,
  onClose,
  currentId,
  onOpenDoc,
  onNewDoc,
  onDeleteDoc,
}: Props) {
  const t = useTranslations("editor");
  const tc = useTranslations("common");
  const locale = useLocale();
  const { consent } = useStorage();
  const { direction } = useTheme();
  // The document toggle sits on the inline-start of the toolbar, so open from
  // the matching physical side (right in RTL, left in LTR).
  const anchor = direction === "rtl" ? "right" : "left";
  const [pendingDelete, setPendingDelete] = useState<MdDocument | null>(null);

  const docs = useLiveQuery(
    () => (consent === "granted" ? listDocuments() : Promise.resolve([])),
    [consent],
    [] as MdDocument[],
  );

  const formatDate = (ts: number) =>
    new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(ts);

  return (
    <>
      <Drawer
        anchor={anchor}
        open={open}
        onClose={onClose}
        slotProps={{ paper: { sx: { width: 320, maxWidth: "85vw" } } }}
      >
        <Stack
          direction="row"
          sx={{ p: 2, pb: 1, alignItems: "center", justifyContent: "space-between" }}
        >
          <Typography variant="h6" sx={{ fontWeight: 800 }}>
            {t("documents")}
          </Typography>
          <IconButton onClick={onClose} size="small">
            <CloseRounded />
          </IconButton>
        </Stack>

        <Box sx={{ px: 2, pb: 1 }}>
          <Button
            fullWidth
            variant="contained"
            startIcon={<AddRounded />}
            onClick={() => {
              onNewDoc();
              onClose();
            }}
          >
            {t("newDoc")}
          </Button>
        </Box>

        <Box sx={{ flex: 1, overflowY: "auto", px: 1, py: 1 }}>
          {docs && docs.length === 0 && (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ px: 2, py: 4, textAlign: "center" }}
            >
              {t("noDocuments")}
            </Typography>
          )}
          <Stack spacing={0.5}>
            {docs?.map((doc) => {
              const active = doc.id === currentId;
              return (
                <Box
                  key={doc.id}
                  onClick={() => {
                    onOpenDoc(doc);
                    onClose();
                  }}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    px: 1.5,
                    py: 1.1,
                    borderRadius: 2,
                    cursor: "pointer",
                    border: "1px solid",
                    borderColor: active ? "primary.main" : "transparent",
                    bgcolor: active ? "action.selected" : "transparent",
                    // Hover-gated so taps don't leave a sticky highlight.
                    "@media (hover: hover)": {
                      "&:hover": { bgcolor: "action.hover" },
                    },
                  }}
                >
                  <DescriptionRounded
                    fontSize="small"
                    sx={{ color: active ? "primary.main" : "text.secondary" }}
                  />
                  <Box sx={{ minWidth: 0, flex: 1 }}>
                    <Typography
                      noWrap
                      sx={{ fontWeight: 600, fontSize: "0.9rem" }}
                    >
                      {doc.title || t("untitled")}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" noWrap>
                      {formatDate(doc.updatedAt)}
                    </Typography>
                  </Box>
                  <Tooltip title={tc("delete")}>
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        setPendingDelete(doc);
                      }}
                      sx={{
                        color: "text.disabled",
                        "&:hover": { color: "error.main" },
                        // No hover on touch — show the destructive color so
                        // the button doesn't look disabled.
                        "@media (pointer: coarse)": { color: "error.main" },
                      }}
                    >
                      <DeleteOutlineRounded fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Box>
              );
            })}
          </Stack>
        </Box>
      </Drawer>

      <Dialog
        open={pendingDelete !== null}
        onClose={() => setPendingDelete(null)}
        slotProps={{ paper: { sx: { borderRadius: 3 } } }}
      >
        <DialogTitle sx={{ fontWeight: 800 }}>{t("deleteDoc")}</DialogTitle>
        <DialogContent>
          <DialogContentText>
            {t("deleteConfirm", { title: pendingDelete?.title || t("untitled") })}
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button color="inherit" onClick={() => setPendingDelete(null)}>
            {tc("cancel")}
          </Button>
          <Button
            color="error"
            variant="contained"
            onClick={() => {
              if (pendingDelete) onDeleteDoc(pendingDelete.id);
              setPendingDelete(null);
            }}
          >
            {tc("delete")}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
