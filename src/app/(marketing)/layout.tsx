import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

/**
 * (marketing) route group layout
 * Wraps public-facing pages with the shared Header + Footer.
 * Route group parentheses don't affect the URL path.
 */
export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
