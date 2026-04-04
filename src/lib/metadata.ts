import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface GenerateMetadataOptions {
  title?: string;
  description?: string;
  image?: string;
  /** Canonical URL path, e.g. "/about" */
  canonicalPath?: string;
  noIndex?: boolean;
  keywords?: string[];
}

/**
 * Build a full Metadata object for a page.
 * Falls back to siteConfig defaults when fields are omitted.
 */
export function generatePageMetadata({
  title,
  description,
  image,
  canonicalPath,
  noIndex = false,
  keywords,
}: GenerateMetadataOptions = {}): Metadata {
  const resolvedTitle = title
    ? `${title} | ${siteConfig.name}`
    : siteConfig.name;
  const resolvedDescription = description ?? siteConfig.description;
  const resolvedImage = image ?? siteConfig.ogImage;
  const canonicalUrl = canonicalPath
    ? `${siteConfig.url}${canonicalPath}`
    : siteConfig.url;

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    keywords: keywords ?? [...siteConfig.keywords],

    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: canonicalUrl,
    },

    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      url: canonicalUrl,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
      images: [
        {
          url: resolvedImage,
          width: 1200,
          height: 630,
          alt: resolvedTitle,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription,
      site: siteConfig.social.twitter,
      creator: siteConfig.social.twitter,
      images: [resolvedImage],
    },

    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, "max-image-preview": "large" },
  };
}
