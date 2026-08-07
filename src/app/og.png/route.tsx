import { renderOgCard } from "@/lib/og";

/**
 * The social share card, served at a stable `/og.png`.
 *
 * This is a plain route handler rather than an `opengraph-image.tsx` metadata
 * file on purpose. The file convention did not merge into these pages — the
 * rendered head carried no `og:image` at all — and its generated URL is a
 * content hash, which is awkward to reference by hand. A fixed path is also a
 * nicer thing to paste into Slack, a README badge, or a Search Console check.
 *
 * The card is identical in every locale (see lib/og.tsx for why the copy is
 * Latin-only), so one static asset serves the whole site.
 */
export const dynamic = "force-static";

export function GET() {
  return renderOgCard();
}
