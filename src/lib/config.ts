/**
 * Central site configuration. Update the GitHub handle / repo URL here to point
 * at your own account, and every credit link across the app reads from it.
 */
export const siteConfig = {
  name: "MD Doctor",
  author: "Muhammad Sheharyar Butt",
  authorHandle: "shehariyar",
  authorUrl: "https://github.com/shehariyar",
  repoUrl: "https://github.com/shehariyar/md-doctor-next-js",
  email: "shehariyar@gmail.com",
  markdownGuideUrl: "https://www.markdownguide.org/basic-syntax/",
  // Public deployment URL, used for canonical/OG/sitemap. Override with the
  // NEXT_PUBLIC_SITE_URL env var when deploying.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://md-doctor.vercel.app",
  year: 2026,
} as const;
