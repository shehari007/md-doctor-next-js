import { getTranslations } from "next-intl/server";

import { siteConfig } from "@/lib/config";
import { BASE_URL, absoluteUrl, routeFor, type RouteKey } from "@/lib/seo";

/**
 * Stable @ids so the nodes emitted on different pages resolve to the same
 * entities instead of Google seeing a fresh, unrelated graph per URL.
 */
const PERSON_ID = `${BASE_URL}/#person`;
const SITE_ID = `${BASE_URL}/#website`;
const APP_ID = `${BASE_URL}/#webapp`;

function personNode() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: siteConfig.author,
    url: siteConfig.authorUrl,
    sameAs: [siteConfig.authorUrl],
  };
}

/**
 * Homepage graph: the site, its author, and the app itself, linked by @id.
 * Emitting them together lets Google resolve the publisher of the WebSite and
 * the author of the WebApplication as one entity.
 */
export async function homeJsonLd(locale: string) {
  const [meta, seo] = await Promise.all([
    getTranslations({ locale, namespace: "meta" }),
    getTranslations({ locale, namespace: "seo" }),
  ]);

  const name = meta("title");

  return {
    "@context": "https://schema.org",
    "@graph": [
      personNode(),
      {
        "@type": "WebSite",
        "@id": SITE_ID,
        url: `${BASE_URL}/`,
        name,
        alternateName: `${name} — ${meta("tagline")}`,
        description: seo("home"),
        inLanguage: locale,
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": ["WebApplication", "SoftwareApplication"],
        "@id": APP_ID,
        name,
        url: absoluteUrl(locale),
        description: seo("home"),
        applicationCategory: "https://schema.org/DeveloperApplication",
        applicationSubCategory: "Text Editor",
        operatingSystem: "Any (modern web browser)",
        browserRequirements: "Requires JavaScript",
        inLanguage: locale,
        isAccessibleForFree: true,
        // Honest, verifiable claims only — no invented ratings or review counts.
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
        featureList: [
          "Live side-by-side Markdown preview",
          "Export to Markdown, HTML and PDF",
          "GitHub Flavored Markdown and tables",
          "LaTeX math via KaTeX",
          "Mermaid diagrams",
          "Syntax-highlighted code blocks",
          "Offline-capable, browser-local document storage",
        ],
        license: "https://opensource.org/licenses/MIT",
        codeRepository: siteConfig.repoUrl,
        author: { "@id": PERSON_ID },
        publisher: { "@id": PERSON_ID },
        isPartOf: { "@id": SITE_ID },
      },
    ],
  };
}

/** Breadcrumb trail: locale home → this page. */
export async function breadcrumbJsonLd(locale: string, key: RouteKey) {
  const [nav, meta] = await Promise.all([
    getTranslations({ locale, namespace: "nav" }),
    getTranslations({ locale, namespace: "meta" }),
  ]);
  const route = routeFor(key);

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: meta("title"),
        item: absoluteUrl(locale),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: nav(route.navKey),
        item: absoluteUrl(locale, route.path),
      },
    ],
  };
}
