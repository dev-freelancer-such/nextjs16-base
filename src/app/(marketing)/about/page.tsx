import { generatePageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { BreadcrumbSchema } from "@/lib/schemas";
import { siteConfig } from "@/config/site";

export const metadata = generatePageMetadata({
  title: "About",
  description: "Learn more about us and our mission.",
  canonicalPath: "/about",
});

export default function AboutPage() {
  const breadcrumbs = [
    { name: "Home", url: siteConfig.url },
    { name: "About", url: `${siteConfig.url}/about` },
  ];

  return (
    <>
      <JsonLd data={BreadcrumbSchema({ items: breadcrumbs })} />
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="mb-4 text-4xl font-bold tracking-tight">About Us</h1>
        <p className="text-lg text-slate-600">
          We build fast, scalable products that help teams move faster.
        </p>
      </section>
    </>
  );
}
