import type { MetadataRoute } from "next";

import { BASE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        // Everything here is public marketing copy plus a client-side editor;
        // documents never leave the browser, so there is nothing to hide.
        allow: "/",
        // `/_next/` must stay crawlable — Google needs the CSS and JS to render
        // the page, and blocking it degrades rendering-based indexing.
        disallow: ["/api/"],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}
