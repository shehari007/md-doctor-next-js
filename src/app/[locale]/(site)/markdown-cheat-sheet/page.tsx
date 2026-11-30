import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import "katex/dist/katex.min.css";
import CheatSheet from "@/components/marketing/CheatSheet";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, cheatSheetJsonLd } from "@/lib/structured-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(locale, "cheatsheet");
}

export default async function CheatSheetPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [article, breadcrumb] = await Promise.all([
    cheatSheetJsonLd(locale),
    breadcrumbJsonLd(locale, "cheatsheet"),
  ]);
  return (
    <>
      <JsonLd data={article} />
      <JsonLd data={breadcrumb} />
      <CheatSheet />
    </>
  );
}
