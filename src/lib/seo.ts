import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { routing, locales } from "@/i18n/routing";
import { siteConfig } from "@/lib/config";

/** Origin with any trailing slash stripped, e.g. `https://mddoctor.msyb.dev`. */
export const BASE_URL = siteConfig.url.replace(/\/+$/, "");

/**
 * Share card served by src/app/og.png/route.tsx. Declared explicitly on every
 * page: Next's `opengraph-image` file convention did not resolve into these
 * routes, so relying on it shipped pages with no og:image at all.
 */
export const OG_IMAGE = {
  url: `${BASE_URL}/og.png`,
  width: 1200,
  height: 630,
  alt: "MD Doctor — free online Markdown editor",
} as const;

export type RouteKey =
  | "home"
  | "editor"
  | "cheatsheet"
  | "about"
  | "privacy"
  | "terms"
  | "contact";

export interface SiteRoute {
  key: RouteKey;
  /** Appended after the locale prefix; "" is the locale landing page. */
  path: string;
  /** Key in the `nav` namespace, used for <title> and breadcrumb labels. */
  navKey: string;
  priority: number;
  changeFrequency: "daily" | "weekly" | "monthly" | "yearly";
  /**
   * Date this page's *content* last meaningfully changed — bump it by hand when
   * you edit the page. It must NOT be `new Date()`: a sitemap where every URL
   * claims it changed at deploy time is a signal Google explicitly distrusts,
   * and once it decides `lastmod` is unreliable it ignores the field site-wide.
   */
  lastModified: string;
}

/**
 * Single source of truth for every indexable route. The sitemap, the hreflang
 * cluster and the per-page metadata all read from here, so a page can never
 * appear in one and be missing from another.
 */
export const ROUTES: readonly SiteRoute[] = [
  { key: "home", path: "", navKey: "home", priority: 1.0, changeFrequency: "weekly", lastModified: "2026-11-30" },
  { key: "editor", path: "/editor", navKey: "editor", priority: 0.9, changeFrequency: "weekly", lastModified: "2026-11-30" },
  { key: "cheatsheet", path: "/markdown-cheat-sheet", navKey: "cheatSheet", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-11-30" },
  { key: "about", path: "/about", navKey: "about", priority: 0.6, changeFrequency: "monthly", lastModified: "2026-07-06" },
  { key: "contact", path: "/contact", navKey: "contact", priority: 0.5, changeFrequency: "yearly", lastModified: "2026-07-06" },
  { key: "privacy", path: "/privacy", navKey: "privacy", priority: 0.3, changeFrequency: "yearly", lastModified: "2026-07-06" },
  { key: "terms", path: "/terms", navKey: "terms", priority: 0.3, changeFrequency: "yearly", lastModified: "2026-07-06" },
] as const;

export function routeFor(key: RouteKey): SiteRoute {
  const route = ROUTES.find((r) => r.key === key);
  if (!route) throw new Error(`Unknown route key: ${key}`);
  return route;
}

/** Absolute, canonical URL for a locale + path pair. */
export function absoluteUrl(locale: string, path = ""): string {
  return `${BASE_URL}/${locale}${path}`;
}

/**
 * hreflang cluster for one path across every locale, including `x-default`.
 *
 * The entries must point at the *same page* in each language. Previously only
 * the locale layout declared alternates, so `/en/about` advertised `/tr` as its
 * Turkish equivalent — pairing About with the homepage and inviting Google to
 * discard the cluster.
 */
export function languageAlternates(path = ""): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map((l) => [l, absoluteUrl(l, path)])),
    "x-default": absoluteUrl(routing.defaultLocale, path),
  };
}

export function alternatesFor(locale: string, path = ""): Metadata["alternates"] {
  return {
    canonical: absoluteUrl(locale, path),
    languages: languageAlternates(path),
  };
}

/**
 * Full metadata for a content page: self-referencing canonical, a correct
 * hreflang cluster, a page-specific description and matching Open Graph tags.
 *
 * Next merges metadata shallowly — a page that sets `openGraph` replaces the
 * parent's object outright — so every page must emit the complete set. Doing it
 * here keeps the six pages consistent.
 */
export async function buildPageMetadata(
  locale: string,
  key: RouteKey,
): Promise<Metadata> {
  const route = routeFor(key);
  const [meta, titles, seo] = await Promise.all([
    getTranslations({ locale, namespace: "meta" }),
    getTranslations({ locale, namespace: "titles" }),
    getTranslations({ locale, namespace: "seo" }),
  ]);

  const isHome = key === "home";
  // <title> leads with the query people search ("free online markdown
  // editor", "markdown cheat sheet"), brand last. Home already contains the
  // brand, so it opts out of the layout's "%s · MD Doctor" template.
  const pageTitle = titles(key);
  const title = isHome ? { absolute: pageTitle } : pageTitle;
  const ogTitle = isHome ? pageTitle : `${pageTitle} · ${meta("title")}`;
  const description = seo(key);
  const url = absoluteUrl(locale, route.path);

  return {
    title,
    description,
    alternates: alternatesFor(locale, route.path),
    openGraph: {
      type: "website",
      siteName: meta("title"),
      title: ogTitle,
      description,
      url,
      locale,
      alternateLocale: locales.filter((l) => l !== locale),
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
