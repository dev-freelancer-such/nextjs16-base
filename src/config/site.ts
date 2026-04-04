export const siteConfig = {
  name: "My App",
  shortName: "MyApp",
  description: "A scalable Next.js application with great SEO support.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  ogImage: "/og-image.png",
  locale: "en_US",
  keywords: ["nextjs", "react", "typescript", "scalable"],

  social: {
    twitter: "@myapp",
    github: "https://github.com/myapp",
  },

  links: {
    home: "/",
    about: "/about",
    contact: "/contact",
    blog: "/blog",
  },
} as const;

export type SiteConfig = typeof siteConfig;
