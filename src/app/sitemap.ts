import type { MetadataRoute } from "next";

import { locales } from "@/i18n/routing";
import { ROUTES, absoluteUrl, languageAlternates } from "@/lib/seo";

/**
 * Served at `/sitemap.xml` (a root metadata route — it is deliberately *not*
 * locale-prefixed; `next.config.ts` redirects `/{locale}/sitemap.xml` here).
 *
 * One <url> per locale × route, each carrying the full hreflang cluster, which
 * is the shape Google expects for a `localePrefix: "always"` site.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    ROUTES.map((route) => ({
      url: absoluteUrl(locale, route.path),
      // A hand-maintained content date, not build time — see SiteRoute.
      lastModified: route.lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: { languages: languageAlternates(route.path) },
    })),
  );
}
