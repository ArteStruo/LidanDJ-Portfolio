import type { MetadataRoute } from "next";

import { galleryPhotos } from "@/lib/gallery-media";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: absoluteUrl("/"),
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      images: [absoluteUrl("/preview.png")],
    },
    { url: absoluteUrl("/music"), lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/contact"), lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/about"), lastModified, changeFrequency: "monthly", priority: 0.8 },
    {
      url: absoluteUrl("/gallery"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
      images: galleryPhotos.map((p) => absoluteUrl(p.src.src)),
    },
  ];
}
