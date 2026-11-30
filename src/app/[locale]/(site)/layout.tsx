import { setRequestLocale } from "next-intl/server";
import Footer from "@/components/layout/Footer";

export default async function SiteLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  // Layouts render in parallel with pages, so the server-rendered Footer needs
  // the locale set here too — otherwise next-intl falls back to reading request
  // headers, which opts every marketing page out of static rendering.
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      {children}
      <Footer />
    </>
  );
}
