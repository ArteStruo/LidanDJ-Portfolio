import type { MetadataRoute } from "next";

import { SITE_URL, isProductionDeploy } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Preview deployments (*.vercel.app) must never be crawled or indexed.
  if (!isProductionDeploy) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // /admin is left crawlable on purpose: its pages carry noindex, and
        // Google can only see a noindex on pages it is allowed to fetch.
        disallow: ["/api/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
