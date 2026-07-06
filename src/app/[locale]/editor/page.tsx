import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import MarkdownEditor from "@/components/editor/MarkdownEditor";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "nav" });
  return { title: t("editor") };
}

export default async function EditorPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <MarkdownEditor />;
}
