import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import Hero from "@/components/marketing/Hero";
import Features from "@/components/marketing/Features";
import Shortcuts from "@/components/marketing/Shortcuts";
import Faq from "@/components/marketing/Faq";
import CtaBanner from "@/components/marketing/CtaBanner";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { homeJsonLd } from "@/lib/structured-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(locale, "home");
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <JsonLd data={await homeJsonLd(locale)} />
      <Hero />
      <Features />
      <Shortcuts />
      <Faq />
      <CtaBanner />
    </>
  );
}
