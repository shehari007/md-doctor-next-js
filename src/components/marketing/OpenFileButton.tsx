"use client";

import { useRef, useState } from "react";
import { Button, Snackbar } from "@mui/material";
import FileOpenRounded from "@mui/icons-material/FileOpenRounded";
import { useRouter } from "@/i18n/navigation";
import { stashDocument } from "@/lib/handoff";

// Mirrors ACCEPTED_IMPORT_TYPES; inlined so the homepage bundle doesn't pull
// in the importer (and turndown) until a file is actually chosen.
const ACCEPT = ".md,.markdown,.mdown,.mkd,.txt,.html,.htm";

/** Pick a local Markdown/HTML file and open it straight in the editor. */
export default function OpenFileButton({
  label,
  errorLabel,
}: {
  label: string;
  errorLabel: string;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState(false);

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const { readFileAsMarkdown } = await import("@/lib/import/importer");
      const markdown = await readFileAsMarkdown(file);
      if (!stashDocument(markdown)) throw new Error("storage unavailable");
      router.push("/editor");
    } catch {
      setError(true);
    }
  };

  return (
    <>
      <Button
        variant="outlined"
        color="inherit"
        size="large"
        startIcon={<FileOpenRounded />}
        onClick={() => inputRef.current?.click()}
      >
        {label}
      </Button>
      <input ref={inputRef} type="file" accept={ACCEPT} hidden onChange={handleChange} />
      <Snackbar
        open={error}
        autoHideDuration={3000}
        onClose={() => setError(false)}
        message={errorLabel}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      />
    </>
  );
}
