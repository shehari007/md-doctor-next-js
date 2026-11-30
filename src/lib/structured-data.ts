import { getTranslations } from "next-intl/server";

import { siteConfig } from "@/lib/config";
import { BASE_URL, OG_IMAGE, absoluteUrl, routeFor, type RouteKey } from "@/lib/seo";
import { FAQ_IDS } from "@/lib/faq";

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
  const [meta, seo, home] = await Promise.all([
    getTranslations({ locale, namespace: "meta" }),
    getTranslations({ locale, namespace: "seo" }),
    getTranslations({ locale, namespace: "home" }),
  ]);

  const name = meta("title");
  const homeUrl = absoluteUrl(locale);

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
          "GitHub Flavored Markdown: tables, task lists, footnotes",
          "LaTeX math via KaTeX",
          "Mermaid diagrams",
          "Syntax-highlighted code blocks",
          "Slash-command insert menu and keyboard shortcuts",
          "HTML to Markdown import",
          "Browser-local document storage; nothing is uploaded",
        ],
        license: "https://opensource.org/licenses/MIT",
        codeRepository: siteConfig.repoUrl,
        author: { "@id": PERSON_ID },
        publisher: { "@id": PERSON_ID },
        isPartOf: { "@id": SITE_ID },
      },
      {
        // The same Q&A copy that is visible on the page (Faq.tsx).
        "@type": "FAQPage",
        "@id": `${homeUrl}#faq`,
        url: homeUrl,
        inLanguage: locale,
        isPartOf: { "@id": SITE_ID },
        mainEntity: FAQ_IDS.map((id) => ({
          "@type": "Question",
          name: home(`faq.${id}.q`),
          acceptedAnswer: { "@type": "Answer", text: home(`faq.${id}.a`) },
        })),
      },
    ],
  };
}

/** The cheat sheet as a TechArticle authored by the site's Person entity. */
export async function cheatSheetJsonLd(locale: string) {
  const [titles, seo] = await Promise.all([
    getTranslations({ locale, namespace: "titles" }),
    getTranslations({ locale, namespace: "seo" }),
  ]);
  const route = routeFor("cheatsheet");
  const url = absoluteUrl(locale, route.path);

  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${url}#article`,
    headline: titles("cheatsheet"),
    description: seo("cheatsheet"),
    url,
    mainEntityOfPage: url,
    inLanguage: locale,
    image: OG_IMAGE.url,
    datePublished: "2026-11-30",
    dateModified: route.lastModified,
    proficiencyLevel: "Beginner",
    about: { "@type": "Thing", name: "Markdown" },
    author: personNode(),
    publisher: { "@id": PERSON_ID },
    isPartOf: { "@id": SITE_ID },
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
