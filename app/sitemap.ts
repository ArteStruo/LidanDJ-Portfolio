import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/site";

/**
 * Sitemap for Google Search Console.
 *
 * - Only canonical, indexable pages on https://www.lidanmusic.com.
 * - `lastModified` is the date the page's content last really changed. Google
 *   ignores lastmod when it changes on every request, so bump these by hand
 *   when you edit a page (YYYY-MM-DD).
 * - No changefreq/priority: Google ignores both.
 * - Images use their stable /public paths, not the hashed /_next/static URLs,
 *   so they stay valid between deployments.
 */
const pages: { path: string; updated: string; images?: string[] }[] = [
  {
    path: "/",
    updated: "2026-12-08",
    images: [
      "/images/gallery/FlyingDust-afters-f.jpeg",
      "/images/gallery/Studio-3.jpeg",
      "/images/gallery/Crowd.jpeg",
      "/images/gallery/FlyingDust-afters-b.jpeg",
      "/images/gallery/unawatuna.jpeg",
      "/images/gallery/Generic-beats.jpeg",
    ],
  },
  { path: "/music", updated: "2026-12-08" },
  {
    path: "/gallery",
    updated: "2026-12-08",
    images: [
      "/images/gallery/Crowd.jpeg",
      "/images/gallery/Crowd-1.jpeg",
      "/images/gallery/FlyingDust-afters-b.jpeg",
      "/images/gallery/FlyingDust-afters-f.jpeg",
      "/images/gallery/Generic-beats.jpeg",
      "/images/gallery/Studio-1.jpeg",
      "/images/gallery/Studio-2.jpeg",
      "/images/gallery/Studio-3.jpeg",
      "/images/gallery/unawatuna.jpeg",
    ],
  },
  {
    path: "/about",
    updated: "2026-12-08",
    images: [
      "/images/gallery/Studio-2.jpeg",
      "/images/gallery/FlyingDust-afters-f.jpeg",
      "/images/gallery/Studio-1.jpeg",
    ],
  },
  { path: "/contact", updated: "2026-12-08" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, updated, images }) => ({
    url: absoluteUrl(path),
    lastModified: updated,
    ...(images ? { images: images.map((src) => absoluteUrl(src)) } : {}),
  }));
}
