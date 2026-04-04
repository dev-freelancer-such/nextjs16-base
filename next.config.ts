import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Strict React mode for catching potential issues early
  reactStrictMode: true,

  // Typed routes for type-safe <Link href>
  typedRoutes: true,

  // Enable experimental features for scalability
  experimental: {
    // Optimize CSS – reduces layout shift and improves LCP
    optimizeCss: true,
  },

  // Security headers
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },

  // Optimise images from remote hosts (add your CDN/CMS domains here)
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      // { hostname: "images.ctfassets.net" }, // e.g. Contentful
    ],
  },
};

export default nextConfig;
