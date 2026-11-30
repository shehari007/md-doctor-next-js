import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { Box } from "@mui/material";
import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";

import "../globals.css";

import { routing, getDirection } from "@/i18n/routing";
import { COLOR_MODE_STORAGE_KEY, COLOR_SCHEME_ATTRIBUTE } from "@/theme/theme";
import { fontVariables } from "@/theme/fonts";
import ThemeRegistry from "@/theme/ThemeRegistry";
import { StorageProvider } from "@/lib/storage/StorageProvider";
import { siteConfig } from "@/lib/config";
import { BASE_URL } from "@/lib/seo";
import Header from "@/components/layout/Header";

/** Message namespaces read by client components (header, editor, forms). */
const CLIENT_NAMESPACES = ["nav", "common", "editor", "storage", "contact", "notFound"];

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Tints the mobile browser chrome and the installed PWA title bar.
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f3ef" },
    { media: "(prefers-color-scheme: dark)", color: "#121413" },
  ],
  colorScheme: "light dark",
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
  const google = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
  const bing = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;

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
      "markdown cheat sheet",
      "markdown preview",
      "free markdown editor",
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
    // Search Console / Bing Webmaster ownership tags, set per deployment.
    ...(google || bing
      ? {
          verification: {
            ...(google ? { google } : {}),
            ...(bing ? { other: { "msvalidate.01": bing } } : {}),
          },
        }
      : {}),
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
  const [messages, nav] = await Promise.all([
    getMessages(),
    getTranslations({ locale, namespace: "nav" }),
  ]);
  // Marketing pages are Server Components and read their copy on the server.
  // Only ship the namespaces client components actually use, instead of the
  // whole catalogue (FAQ, cheat sheet, legal copy…) in every page payload.
  const clientMessages = Object.fromEntries(
    CLIENT_NAMESPACES.filter((ns) => ns in messages).map((ns) => [ns, messages[ns]]),
  );

  // No cookies or headers are read here, so every page is statically
  // prerendered. The colour scheme is resolved in the browser before first
  // paint by InitColorSchemeScript (stored choice, else the OS preference).
  return (
    <html
      lang={locale}
      dir={dir}
      className={fontVariables}
      // Smooth in-page anchor jumps, but instant scroll on route changes.
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>
        <InitColorSchemeScript
          attribute={COLOR_SCHEME_ATTRIBUTE}
          modeStorageKey={COLOR_MODE_STORAGE_KEY}
          defaultMode="system"
        />
        <a href="#main" className="md-skip">
          {nav("skipToContent")}
        </a>
        <NextIntlClientProvider messages={clientMessages}>
          <ThemeRegistry direction={dir}>
            <StorageProvider>
              <Box
                className="md-shell"
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  minHeight: "100dvh",
                }}
              >
                <Header />
                <Box
                  component="main"
                  id="main"
                  tabIndex={-1}
                  sx={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", outline: "none" }}
                >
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
