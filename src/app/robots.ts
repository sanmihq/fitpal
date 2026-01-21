import type { MetadataRoute } from "next";
import { SEO_CONFIG } from "@/config/seo.config";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = SEO_CONFIG.url ?? "http://localhost:3000";

  return {
    rules: {
      userAgent: "*", // Allow all crawlers
      allow: "/", // Allow main pages
      disallow: "/private/", // Disallow private routes (if any)
    },
    sitemap: `${baseUrl}/sitemap.xml`, // Points to your FitPal sitemap
  };
}
