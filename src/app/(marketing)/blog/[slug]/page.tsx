import type { BlogPost, PageProps } from "@/types";
import { generatePageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { ArticleSchema, BreadcrumbSchema } from "@/lib/schemas";
import { siteConfig } from "@/config/site";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

// Replace with your actual data-fetching logic (CMS, MDX, database, etc.)
async function getPost(slug: string): Promise<BlogPost | null> {
  // TODO: implement
  void slug;
  return null;
}

export async function generateMetadata({
  params,
}: PageProps<{ slug: string }>): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return generatePageMetadata({ title: "Post Not Found", noIndex: true });
  }

  return generatePageMetadata({
    title: post.title,
    description: post.description,
    image: post.image,
    canonicalPath: `/blog/${post.slug}`,
    keywords: post.tags,
  });
}

export default async function BlogPostPage({
  params,
}: PageProps<{ slug: string }>) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) notFound();

  const breadcrumbs = [
    { name: "Home", url: siteConfig.url },
    { name: "Blog", url: `${siteConfig.url}/blog` },
    { name: post.title, url: `${siteConfig.url}/blog/${post.slug}` },
  ];

  return (
    <>
      <JsonLd
        data={ArticleSchema({
          title: post.title,
          description: post.description,
          url: `${siteConfig.url}/blog/${post.slug}`,
          image: post.image,
          datePublished: post.date,
          authorName: post.author,
        })}
      />
      <JsonLd data={BreadcrumbSchema({ items: breadcrumbs })} />
      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="mb-4 text-4xl font-bold tracking-tight">{post.title}</h1>
        <p className="text-slate-600">{post.description}</p>
        <div className="prose mt-8">{post.content}</div>
      </article>
    </>
  );
}
