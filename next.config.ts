import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { locales } from "./src/i18n/routing";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

// Every page on this site lives behind a locale prefix (`/en`, `/ar`, …), so the
// address bar never shows a bare origin. Crawlers and humans therefore try
// `/en/sitemap.xml` — which used to fall through to the `[locale]/[...rest]`
// catch-all and answer with an HTML 404. Search Console reads that as
// "sitemap is HTML" and drops the submission. Metadata routes are global, so
// point every localised spelling back at the single canonical file.
const localeGroup = locales.join("|");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // MUI + emotion are transpiled fine by Next 16; keep the bundle lean.
  experimental: {
    optimizePackageImports: ["@mui/material", "@mui/icons-material"],
  },

  async redirects() {
    return [
      {
        source: `/:locale(${localeGroup})/sitemap.xml`,
        destination: "/sitemap.xml",
        permanent: true,
      },
      {
        source: `/:locale(${localeGroup})/robots.txt`,
        destination: "/robots.txt",
        permanent: true,
      },
      {
        source: `/:locale(${localeGroup})/llms.txt`,
        destination: "/llms.txt",
        permanent: true,
      },
      {
        source: `/:locale(${localeGroup})/manifest.webmanifest`,
        destination: "/manifest.webmanifest",
        permanent: true,
      },
      // Names other tools and submitters commonly guess.
      { source: "/sitemap_index.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/sitemap-index.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/sitemap", destination: "/sitemap.xml", permanent: true },
    ];
  },

  async headers() {
    return [
      {
        // Let the CDN and crawlers cache the feed for an hour while still
        // revalidating in the background; the default `max-age=0` makes every
        // crawl a full origin hit.
        source: "/:file(sitemap.xml|robots.txt|llms.txt)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
