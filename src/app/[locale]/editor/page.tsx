import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import MarkdownEditor from "@/components/editor/MarkdownEditor";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(locale, "editor");
}

export default async function EditorPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <JsonLd data={await breadcrumbJsonLd(locale, "editor")} />
      <MarkdownEditor />
    </>
  );
}
