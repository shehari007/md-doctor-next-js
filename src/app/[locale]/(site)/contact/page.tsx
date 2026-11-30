import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import ContactContent from "@/components/marketing/ContactContent";
import PageHero from "@/components/marketing/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(locale, "contact");
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "contact" });
  return (
    <>
      <JsonLd data={await breadcrumbJsonLd(locale, "contact")} />
      <ContactContent
        pageHero={<PageHero eyebrow="contact.md" title={t("title")} subtitle={t("subtitle")} />}
      />
    </>
  );
}
