import { generatePageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { BreadcrumbSchema } from "@/lib/schemas";
import { siteConfig } from "@/config/site";

export const metadata = generatePageMetadata({
  title: "Contact",
  description: "Get in touch with our team.",
  canonicalPath: "/contact",
});

export default function ContactPage() {
  const breadcrumbs = [
    { name: "Home", url: siteConfig.url },
    { name: "Contact", url: `${siteConfig.url}/contact` },
  ];

  return (
    <>
      <JsonLd data={BreadcrumbSchema({ items: breadcrumbs })} />
      <section className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="mb-4 text-4xl font-bold tracking-tight">Contact</h1>
        <p className="text-lg text-slate-600">
          Reach out to us via email or social media.
        </p>
      </section>
    </>
  );
}
