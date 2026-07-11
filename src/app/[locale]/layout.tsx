import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { cookies } from "next/headers";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Box } from "@mui/material";

import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/sora";
import "katex/dist/katex.min.css";
import "../globals.css";

import { routing, getDirection } from "@/i18n/routing";
import type { ColorMode } from "@/theme/theme";
import ThemeRegistry from "@/theme/ThemeRegistry";
import { StorageProvider } from "@/lib/storage/StorageProvider";
import { siteConfig } from "@/lib/config";
import Header from "@/components/layout/Header";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Ask the browser to resize the layout viewport when the on-screen keyboard
  // opens (Android/Chromium) so the editor toolbars stay visible while typing.
  interactiveWidget: "resizes-content",
};

const ICON_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='24' fill='%236d5efc'/%3E%3Ctext x='50' y='70' font-size='58' text-anchor='middle' fill='white' font-family='Arial' font-weight='bold'%3EM%3C/text%3E%3C/svg%3E";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  const title = `${t("title")} · ${t("tagline")}`;
  const description = t("description");

  // hreflang alternates for every supported locale.
  const languages = Object.fromEntries(
    routing.locales.map((l) => [l, `/${l}`]),
  );

  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: title, template: `%s · ${t("title")}` },
    description,
    applicationName: t("title"),
    authors: [{ name: siteConfig.author, url: siteConfig.authorUrl }],
    creator: siteConfig.author,
    publisher: siteConfig.author,
    keywords: [
      "markdown",
      "markdown editor",
      "md editor",
      "online markdown",
      "markdown to pdf",
      "markdown to html",
      "export pdf",
      "live preview",
      "next.js",
      "open source",
    ],
    alternates: {
      canonical: `/${locale}`,
      languages: { ...languages, "x-default": "/en" },
    },
    openGraph: {
      type: "website",
      siteName: t("title"),
      title,
      description,
      url: `/${locale}`,
      locale,
      alternateLocale: routing.locales.filter((l) => l !== locale),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    icons: { icon: [{ url: ICON_SVG }], apple: [{ url: ICON_SVG }] },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  const dir = getDirection(locale);
  const cookieStore = await cookies();
  const initialMode: ColorMode =
    cookieStore.get("md-color-mode")?.value === "light" ? "light" : "dark";

  return (
    <html lang={locale} dir={dir} data-theme={initialMode} suppressHydrationWarning>
      <body>
        <NextIntlClientProvider>
          <ThemeRegistry initialMode={initialMode} direction={dir}>
            <StorageProvider>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  minHeight: "100dvh",
                }}
              >
                <Header />
                <Box component="main" sx={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>
                  {children}
                </Box>
              </Box>
            </StorageProvider>
          </ThemeRegistry>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
