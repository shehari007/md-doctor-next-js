"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  Box,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Button,
  Switch,
  Snackbar,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import MenuOpenRounded from "@mui/icons-material/MenuOpenRounded";
import FileDownloadRounded from "@mui/icons-material/FileDownloadRounded";
import FileUploadRounded from "@mui/icons-material/FileUploadRounded";
import FullscreenRounded from "@mui/icons-material/FullscreenRounded";
import FullscreenExitRounded from "@mui/icons-material/FullscreenExitRounded";
import EditNoteRounded from "@mui/icons-material/EditNoteRounded";
import VerticalSplitRounded from "@mui/icons-material/VerticalSplitRounded";
import VisibilityRounded from "@mui/icons-material/VisibilityRounded";
import ArticleRounded from "@mui/icons-material/ArticleRounded";
import CodeRounded from "@mui/icons-material/CodeRounded";
import PictureAsPdfRounded from "@mui/icons-material/PictureAsPdfRounded";
import ContentCopyRounded from "@mui/icons-material/ContentCopyRounded";
import CloudDoneRounded from "@mui/icons-material/CloudDoneRounded";
import CloudOffRounded from "@mui/icons-material/CloudOffRounded";
import SettingsRounded from "@mui/icons-material/SettingsRounded";
import RestartAltRounded from "@mui/icons-material/RestartAltRounded";
import DeleteSweepRounded from "@mui/icons-material/DeleteSweepRounded";
import SaveRounded from "@mui/icons-material/SaveRounded";

import { useStorage } from "@/lib/storage/StorageProvider";
import {
  listDocuments,
  putDocument,
  deleteDocument,
  newId,
  type MdDocument,
} from "@/lib/storage/db";
import { deriveTitle, getStats } from "@/lib/markdown/utils";
import { getStarterDoc } from "@/lib/markdown/starters";
import { insertImage, insertLink, runAction, type EditorAction } from "@/lib/editor/commands";
import {
  downloadHtml,
  downloadMarkdown,
  printToPdf,
  copyToClipboard,
} from "@/lib/export/exporters";
import { readFileAsMarkdown, ACCEPTED_IMPORT_TYPES } from "@/lib/import/importer";
import { takeStashedDocument } from "@/lib/handoff";

import EditorToolbar from "./EditorToolbar";
import EditorTextArea from "./EditorTextArea";
import Preview from "./Preview";
import InsertDialog, { type InsertMode } from "./InsertDialog";
import DocumentDrawer from "./DocumentDrawer";

type ViewMode = "split" | "editor" | "preview";

export default function MarkdownEditor() {
  const t = useTranslations("editor");
  const ts = useTranslations("storage");
  const tc = useTranslations("common");
  const locale = useLocale();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const isPhone = useMediaQuery(theme.breakpoints.down("sm"));
  const { consent, ready, ensureConsent, openPrompt, deny, clearAll } = useStorage();

  const starter = useMemo(() => getStarterDoc(locale), [locale]);

  const taRef = useRef<HTMLTextAreaElement | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const loadedRef = useRef(false);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const docIdRef = useRef<string | null>(null);

  const [content, setContent] = useState<string>(starter);
  const [docId, setDocId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>("split");
  const [insertMode, setInsertMode] = useState<InsertMode | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [autoSave, setAutoSave] = useState(true);
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved">("idle");
  const [exportAnchor, setExportAnchor] = useState<null | HTMLElement>(null);
  const [settingsAnchor, setSettingsAnchor] = useState<null | HTMLElement>(null);
  const [confirm, setConfirm] = useState<null | "reset" | "clear">(null);
  const [snack, setSnack] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);

  const title = useMemo(() => deriveTitle(content, t("untitled")), [content, t]);
  const stats = useMemo(() => getStats(content), [content]);

  const effectiveMode: ViewMode =
    isMobile && viewMode === "split" ? "editor" : viewMode;
  const showEditor = effectiveMode !== "preview";
  const showPreview = effectiveMode !== "editor";

  /* --------------------------------------------------------- load on mount */
  useEffect(() => {
    if (!ready || loadedRef.current) return;
    loadedRef.current = true;
    // A document handed over from the homepage ("Open a .md file") or the
    // cheat sheet ("Try in editor") wins over the last saved one. It opens as
    // a new document, so nothing already saved is overwritten.
    const handed = takeStashedDocument();
    if (handed !== null) {
      setContent(handed);
      setDocId(null);
      setSaveState("idle");
      return;
    }
    if (consent === "granted") {
      listDocuments().then((docs) => {
        if (docs.length > 0) {
          setContent(docs[0].content);
          setDocId(docs[0].id);
          setSaveState("saved");
        }
      });
    }
  }, [ready, consent]);

  /* ------------------------------------------------------------- autosave */
  const persist = useCallback(
    (nextContent: string, id: string | null) => {
      const now = Date.now();
      const targetId = id ?? newId();
      const doc: MdDocument = {
        id: targetId,
        title: deriveTitle(nextContent, t("untitled")),
        content: nextContent,
        createdAt: now,
        updatedAt: now,
      };
      setSaveState("saving");
      docIdRef.current = targetId;
      putDocument(doc)
        .then(() => {
          setDocId(targetId);
          setSaveState("saved");
        })
        .catch(() => setSaveState("idle"));
    },
    [t],
  );

  useEffect(() => {
    docIdRef.current = docId;
  }, [docId]);

  useEffect(() => {
    if (!autoSave || consent !== "granted") return;
    if (!loadedRef.current) return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    setSaveState((s) => (s === "saved" ? "idle" : s));
    saveTimer.current = setTimeout(() => persist(content, docIdRef.current), 700);
    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [content, consent, autoSave]);

  /* ------------------------------------------------------------- actions */
  const focusEditor = () => taRef.current?.focus();

  const handleToolbarAction = (action: EditorAction) => {
    if (taRef.current) runAction(taRef.current, action);
    focusEditor();
  };

  const handleInsertSubmit = (text: string, url: string) => {
    if (!taRef.current) return;
    if (insertMode === "link") insertLink(taRef.current, text, url);
    else insertImage(taRef.current, text, url);
    focusEditor();
  };

  const handleNewDoc = () => {
    setContent("");
    setDocId(null);
    setSaveState("idle");
    setTimeout(focusEditor, 0);
  };

  const handleOpenDoc = (doc: MdDocument) => {
    setContent(doc.content);
    setDocId(doc.id);
    setSaveState("saved");
  };

  const handleDeleteDoc = async (id: string) => {
    await deleteDocument(id);
    if (id === docId) handleNewDoc();
  };

  const handleResetDoc = () => {
    setContent(starter);
    setDocId(null);
    docIdRef.current = null;
    setSaveState("idle");
    setConfirm(null);
    setTimeout(focusEditor, 0);
  };

  const handleClearAll = async () => {
    await clearAll();
    setDocId(null);
    docIdRef.current = null;
    setSaveState("idle");
    setConfirm(null);
    setSnack(ts("cleared"));
  };

  const handleImportClick = () => fileInputRef.current?.click();

  const importFile = async (file: File) => {
    try {
      const md = await readFileAsMarkdown(file);
      setContent(md);
      setDocId(null);
      setSaveState("idle");
      setSnack(file.name);
    } catch {
      setSnack(t("importError"));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (file) importFile(file);
  };

  /* -------------------------------------------- drag & drop a file to open */
  const hasFiles = (e: React.DragEvent) => Array.from(e.dataTransfer.types).includes("Files");

  const handleDragOver = (e: React.DragEvent) => {
    if (!hasFiles(e)) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
    if (!dragging) setDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    // Ignore leave events fired when moving between child elements.
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    if (!hasFiles(e)) return;
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) importFile(file);
  };

  const requestSave = () => {
    if (ensureConsent()) persist(content, docId);
  };

  const previewHtml = () => previewRef.current?.innerHTML ?? "";

  const doExport = (kind: "md" | "html" | "pdf" | "copyMd" | "copyHtml") => {
    setExportAnchor(null);
    switch (kind) {
      case "md":
        downloadMarkdown(title, content);
        break;
      case "html":
        downloadHtml(title, previewHtml());
        break;
      case "pdf":
        printToPdf(title, previewHtml());
        break;
      case "copyMd":
        copyToClipboard(content).then((ok) => ok && setSnack(t("copiedMarkdown")));
        break;
      case "copyHtml":
        copyToClipboard(previewHtml()).then((ok) => ok && setSnack(t("copiedHTML")));
        break;
    }
  };

  // Ctrl/Cmd+S to save.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        requestSave();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [content, docId, consent]);

  const saveChip = () => {
    if (consent !== "granted") {
      return (
        <Tooltip title={t("saveDoc")}>
          <Chip
            icon={<CloudOffRounded />}
            label={t("saveDoc")}
            size="small"
            variant="outlined"
            onClick={requestSave}
            sx={{ cursor: "pointer" }}
          />
        </Tooltip>
      );
    }
    return (
      <Chip
        icon={<CloudDoneRounded />}
        label={saveState === "saving" ? "…" : t("savedLocally")}
        size="small"
        color={saveState === "saved" ? "success" : "default"}
        variant="outlined"
      />
    );
  };

  return (
    <Box
      className="md-editor"
      sx={{
        position: fullscreen ? "fixed" : "relative",
        // inset: 0 alone sizes the fullscreen box; a fixed 100dvh height would
        // ignore keyboard-driven viewport resizes and jump with the URL bar.
        inset: fullscreen ? 0 : "auto",
        zIndex: fullscreen ? (theme) => theme.zIndex.modal + 1 : "auto",
        flex: 1,
        minHeight: 0,
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.default",
      }}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <h1 className="sr-only">{t("pageHeading")}</h1>

      {dragging && (
        <Box
          aria-hidden
          sx={{
            position: "absolute",
            inset: 8,
            zIndex: 40,
            display: "grid",
            placeItems: "center",
            pointerEvents: "none",
            border: "2px dashed",
            borderColor: "primary.main",
            borderRadius: 2,
            bgcolor: "var(--md-accent-soft)",
            backdropFilter: "blur(2px)",
          }}
        >
          <Typography sx={{ fontWeight: 700, color: "primary.main" }}>{t("dropToImport")}</Typography>
        </Box>
      )}

      {/* Top action strip */}
      <Stack
        direction="row"
        useFlexGap
        spacing={{ xs: 0.5, sm: 1 }}
        className="md-no-print"
        sx={{
          alignItems: "center",
          px: { xs: 1, sm: 2 },
          py: 1,
          borderBottom: "1px solid",
          borderColor: "divider",
          bgcolor: "background.paper",
        }}
      >
        <Tooltip title={t("documents")}>
          <IconButton onClick={() => setDrawerOpen(true)} size="small">
            <MenuOpenRounded />
          </IconButton>
        </Tooltip>
        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Typography noWrap sx={{ fontWeight: 700 }}>
            {title}
          </Typography>
        </Box>

        {/* CSS-gated (not isMobile) so the server-rendered HTML is already
            correct on phones — no desktop flash before hydration. */}
        <Box sx={{ display: { xs: "none", md: "flex" } }}>{saveChip()}</Box>

        <ToggleButtonGroup
          exclusive
          size="small"
          value={effectiveMode}
          onChange={(_, v) => v && setViewMode(v)}
        >
          <ToggleButton value="editor">
            <Tooltip title={t("viewEditor")}>
              <EditNoteRounded fontSize="small" />
            </Tooltip>
          </ToggleButton>
          <ToggleButton
            value="split"
            sx={{ display: { xs: "none", md: "inline-flex" } }}
          >
            <Tooltip title={t("viewSplit")}>
              <VerticalSplitRounded fontSize="small" />
            </Tooltip>
          </ToggleButton>
          <ToggleButton value="preview">
            <Tooltip title={t("viewPreview")}>
              <VisibilityRounded fontSize="small" />
            </Tooltip>
          </ToggleButton>
        </ToggleButtonGroup>

        <Tooltip title={t("import")}>
          <IconButton onClick={handleImportClick} size="small">
            <FileUploadRounded />
          </IconButton>
        </Tooltip>
        <Tooltip title={t("export")}>
          <IconButton onClick={(e) => setExportAnchor(e.currentTarget)} size="small">
            <FileDownloadRounded />
          </IconButton>
        </Tooltip>
        <Tooltip title={t("settings")}>
          <IconButton onClick={(e) => setSettingsAnchor(e.currentTarget)} size="small">
            <SettingsRounded />
          </IconButton>
        </Tooltip>
        <Tooltip title={t("fullscreen")}>
          <IconButton
            onClick={() => setFullscreen((f) => !f)}
            size="small"
            sx={{ display: { xs: "none", sm: "inline-flex" } }}
          >
            {fullscreen ? <FullscreenExitRounded /> : <FullscreenRounded />}
          </IconButton>
        </Tooltip>
      </Stack>

      {/* Formatting toolbar */}
      {showEditor && (
        <EditorToolbar
          onAction={handleToolbarAction}
          onLink={() => setInsertMode("link")}
          onImage={() => setInsertMode("image")}
        />
      )}

      {/* Panes */}
      <Box
        sx={{
          flex: 1,
          minHeight: 0,
          display: "flex",
          flexDirection: "row",
        }}
      >
        {showEditor && (
          <Box
            sx={{
              flex: showPreview ? "1 1 50%" : "1 1 100%",
              minWidth: 0,
              display: "flex",
              flexDirection: "column",
              // Panes never sit side by side below md, so no divider there.
              // Colour inline: a responsive `1px solid` would land in a media
              // query after `borderColor` and reset it to currentColor.
              borderInlineEnd: {
                xs: "none",
                md: showPreview ? "1px solid var(--mui-palette-divider)" : "none",
              },
            }}
          >
            <EditorTextArea
              value={content}
              onChange={setContent}
              textareaRef={taRef}
              onRequestLink={() => setInsertMode("link")}
              onRequestImage={() => setInsertMode("image")}
            />
          </Box>
        )}

        {/* Preview stays mounted (even when hidden) so exports always work.
            Split-mode visibility is CSS-gated so server HTML is correct on
            phones (split collapses to editor-only below md). */}
        <Box
          sx={{
            flex: showPreview ? "1 1 50%" : "0 0 0",
            display: {
              xs: viewMode === "preview" ? "block" : "none",
              md: showPreview ? "block" : "none",
            },
            minWidth: 0,
            overflowY: "auto",
            px: { xs: 2.5, md: 4 },
            py: 3,
          }}
        >
          <Preview ref={previewRef} content={content} />
        </Box>
      </Box>

      {/* Status bar */}
      <Stack
        direction="row"
        useFlexGap
        className="md-no-print"
        sx={{
          alignItems: "center",
          flexWrap: "wrap",
          columnGap: { xs: 1.5, sm: 2 },
          rowGap: 0.5,
          px: { xs: 1.5, sm: 2 },
          py: 0.6,
          borderTop: "1px solid",
          borderColor: "divider",
          bgcolor: "background.paper",
          color: "text.secondary",
          fontSize: "0.78rem",
        }}
      >
        <span>{stats.words} {t("words")}</span>
        {/* Keep the status bar to a single row on phones. */}
        <Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}>
          {stats.characters} {t("characters")}
        </Box>
        <Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}>
          {stats.lines} {t("lines")}
        </Box>
        <span>{t("readingTime", { minutes: stats.readingMinutes })}</span>
        <Box sx={{ flex: 1 }} />
        <Box sx={{ display: { xs: "flex", md: "none" } }}>{saveChip()}</Box>
      </Stack>

      {/* Export menu */}
      <Menu
        anchorEl={exportAnchor}
        open={Boolean(exportAnchor)}
        onClose={() => setExportAnchor(null)}
        slotProps={{ paper: { sx: { borderRadius: 2, minWidth: 240 } } }}
      >
        <MenuItem onClick={() => doExport("md")}>
          <ListItemIcon><ArticleRounded fontSize="small" /></ListItemIcon>
          <ListItemText>{t("exportMarkdown")}</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => doExport("html")}>
          <ListItemIcon><CodeRounded fontSize="small" /></ListItemIcon>
          <ListItemText>{t("exportHTML")}</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => doExport("pdf")}>
          <ListItemIcon><PictureAsPdfRounded fontSize="small" /></ListItemIcon>
          <ListItemText>{t("exportPDF")}</ListItemText>
        </MenuItem>
        <Divider />
        <MenuItem onClick={() => doExport("copyMd")}>
          <ListItemIcon><ContentCopyRounded fontSize="small" /></ListItemIcon>
          <ListItemText>{t("copyMarkdown")}</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => doExport("copyHtml")}>
          <ListItemIcon><ContentCopyRounded fontSize="small" /></ListItemIcon>
          <ListItemText>{t("copyHTML")}</ListItemText>
        </MenuItem>
      </Menu>

      {/* Settings menu */}
      <Menu
        anchorEl={settingsAnchor}
        open={Boolean(settingsAnchor)}
        onClose={() => setSettingsAnchor(null)}
        slotProps={{ paper: { sx: { borderRadius: 2, minWidth: 264 } } }}
      >
        <MenuItem
          onClick={() => {
            setAutoSave((v) => !v);
            if (autoSave === false) requestSave();
          }}
        >
          <ListItemIcon><SaveRounded fontSize="small" /></ListItemIcon>
          <ListItemText>{t("autoSaveLabel")}</ListItemText>
          <Switch
            edge="end"
            size="small"
            checked={autoSave}
            onChange={() => {}}
            tabIndex={-1}
          />
        </MenuItem>
        {!autoSave && (
          <MenuItem
            onClick={() => {
              setSettingsAnchor(null);
              requestSave();
            }}
          >
            <ListItemIcon><CloudDoneRounded fontSize="small" /></ListItemIcon>
            <ListItemText>{t("saveNow")}</ListItemText>
          </MenuItem>
        )}
        {/* Fullscreen lives here on phones — the strip button is hidden on xs.
            Rendered conditionally (not display:none): MenuList arrow-key
            navigation would try to focus a CSS-hidden item and get stuck.
            The menu only exists post-interaction, so no SSR concern. */}
        {isPhone && (
          <MenuItem
            onClick={() => {
              setSettingsAnchor(null);
              setFullscreen((f) => !f);
            }}
          >
            <ListItemIcon>
              {fullscreen ? (
                <FullscreenExitRounded fontSize="small" />
              ) : (
                <FullscreenRounded fontSize="small" />
              )}
            </ListItemIcon>
            <ListItemText>{t("fullscreen")}</ListItemText>
          </MenuItem>
        )}
        <Divider />
        <MenuItem
          onClick={() => {
            setSettingsAnchor(null);
            setConfirm("reset");
          }}
        >
          <ListItemIcon><RestartAltRounded fontSize="small" /></ListItemIcon>
          <ListItemText>{t("resetDoc")}</ListItemText>
        </MenuItem>
        <Divider />
        {consent === "granted" ? (
          <MenuItem
            onClick={() => {
              setSettingsAnchor(null);
              deny();
              setSnack(ts("disabled"));
            }}
          >
            <ListItemIcon><CloudOffRounded fontSize="small" /></ListItemIcon>
            <ListItemText>{ts("disable")}</ListItemText>
          </MenuItem>
        ) : (
          <MenuItem
            onClick={() => {
              setSettingsAnchor(null);
              openPrompt();
            }}
          >
            <ListItemIcon><CloudDoneRounded fontSize="small" /></ListItemIcon>
            <ListItemText>{ts("allow")}</ListItemText>
          </MenuItem>
        )}
        <MenuItem
          onClick={() => {
            setSettingsAnchor(null);
            setConfirm("clear");
          }}
        >
          <ListItemIcon><DeleteSweepRounded fontSize="small" color="error" /></ListItemIcon>
          <ListItemText sx={{ color: "error.main" }}>{ts("clear")}</ListItemText>
        </MenuItem>
      </Menu>

      {/* Confirm dialog (reset document / clear all data) */}
      <Dialog
        open={confirm !== null}
        onClose={() => setConfirm(null)}
        slotProps={{ paper: { sx: { borderRadius: 3 } } }}
      >
        <DialogTitle sx={{ fontWeight: 800 }}>
          {confirm === "clear" ? ts("clear") : t("resetTitle")}
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            {confirm === "clear" ? ts("clearConfirm") : t("resetConfirm")}
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button color="inherit" onClick={() => setConfirm(null)}>
            {tc("cancel")}
          </Button>
          <Button
            variant="contained"
            color={confirm === "clear" ? "error" : "primary"}
            onClick={confirm === "clear" ? handleClearAll : handleResetDoc}
          >
            {confirm === "clear" ? tc("delete") : t("resetDoc")}
          </Button>
        </DialogActions>
      </Dialog>

      <input
        ref={fileInputRef}
        type="file"
        accept={ACCEPTED_IMPORT_TYPES}
        hidden
        onChange={handleFileChange}
      />

      <InsertDialog
        mode={insertMode}
        onClose={() => setInsertMode(null)}
        onSubmit={handleInsertSubmit}
      />

      <DocumentDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        currentId={docId}
        onOpenDoc={handleOpenDoc}
        onNewDoc={handleNewDoc}
        onDeleteDoc={handleDeleteDoc}
      />

      <Snackbar
        open={snack !== null}
        autoHideDuration={2600}
        onClose={() => setSnack(null)}
        message={snack ?? ""}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      />
    </Box>
  );
}
