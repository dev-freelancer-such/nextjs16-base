import { generatePageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { BreadcrumbSchema } from "@/lib/schemas";
import { siteConfig } from "@/config/site";

export const metadata = generatePageMetadata({
  title: "Blog",
  description: "Read the latest articles from our team.",
  canonicalPath: "/blog",
});

export default function BlogPage() {
  const breadcrumbs = [
    { name: "Home", url: siteConfig.url },
    { name: "Blog", url: `${siteConfig.url}/blog` },
  ];

  return (
    <>
      <JsonLd data={BreadcrumbSchema({ items: breadcrumbs })} />
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="mb-4 text-4xl font-bold tracking-tight">Blog</h1>
        <p className="text-lg text-slate-600">
          Latest articles and updates from our team.
        </p>
        {/* TODO: map over posts fetched from CMS / MDX */}
      </section>
    </>
  );
}
