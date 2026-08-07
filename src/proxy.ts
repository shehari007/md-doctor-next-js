import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  /**
   * Match every page route, and nothing else.
   *
   * The `.*\..*` clause skips anything with a file extension, which covers
   * /sitemap.xml, /robots.txt, /icon.svg and /manifest.webmanifest. It does NOT
   * cover Next's *extension-less* metadata routes — /apple-icon is served as
   * `/apple-icon?<hash>` — so without the explicit names below they get treated
   * as pages and 307-redirected to /en/apple-icon, breaking the icon.
   *
   * Each name is anchored with `$` so a future page like /icons or /manifesto
   * still gets localised normally.
   */
  matcher: [
    "/((?!api/|api$|_next/|_vercel/|apple-icon$|opengraph-image$|twitter-image$|icon$|manifest$|.*\\..*).*)",
  ],
};
