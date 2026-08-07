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
import { BASE_URL } from "@/lib/seo";
import Header from "@/components/layout/Header";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Tints the mobile browser chrome and the installed PWA title bar.
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f6fc" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0c16" },
  ],
  colorScheme: "dark light",
  // Ask the browser to resize the layout viewport when the on-screen keyboard
  // opens (Android/Chromium) so the editor toolbars stay visible while typing.
  interactiveWidget: "resizes-content",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  const title = `${t("title")} · ${t("tagline")}`;

  return {
    metadataBase: new URL(BASE_URL),
    title: { default: title, template: `%s · ${t("title")}` },
    description: t("description"),
    applicationName: t("title"),
    authors: [{ name: siteConfig.author, url: siteConfig.authorUrl }],
    creator: siteConfig.author,
    publisher: siteConfig.author,
    category: "productivity",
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
    // NOTE: `alternates` is deliberately NOT set here. Next merges metadata
    // shallowly, so a canonical declared on the layout is inherited by every
    // page that does not set its own — which previously made /en/about,
    // /en/editor and the rest all canonicalise to /en, telling Google they were
    // duplicates of the homepage. Each page now declares its own self-
    // referencing canonical via buildPageMetadata(); a page that forgets is
    // better off with no canonical than with a wrong one.
    openGraph: {
      type: "website",
      siteName: t("title"),
      locale,
      alternateLocale: routing.locales.filter((l) => l !== locale),
    },
    twitter: { card: "summary_large_image" },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    // Icons come from the file conventions in src/app: icon.svg, apple-icon.tsx
    // and the web manifest. A crawlable URL is required — Google ignores
    // favicons declared as `data:` URIs, which is what this used to ship.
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
