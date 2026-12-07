import type { Metadata } from "next";
import Image from "next/image";

import { ClipCard } from "@/components/gallery/ClipCard";
import { VideoCard } from "@/components/gallery/VideoCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbLd } from "@/components/seo/breadcrumbs";
import { SocialIcon } from "@/components/site/icons";
import { SectionHeading } from "@/components/site/SectionHeading";
import { featuredVideos, galleryClips, galleryPhotos } from "@/lib/gallery-media";
import { SITE_URL, absoluteUrl, site, socials } from "@/lib/site";

const TITLE = "Gallery: Live Sets, Photos & Videos";
const DESCRIPTION =
  "Photos and videos of DJ Lidan playing progressive house across Sri Lanka: Looks Cavo Studio, Flying Dust Afters, Unawatuna, Generic Beats and a forest party at the edge of Sinharaja.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: `${TITLE} | DJ Lidan`,
    description: DESCRIPTION,
    url: "/gallery",
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: "DJ Lidan live photos and videos" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | DJ Lidan`,
    description: DESCRIPTION,
    images: [site.ogImage],
  },
};

// Spans for a 12-column editorial grid, in photo order.
const spans = [
  "md:col-span-7 md:row-span-2",
  "md:col-span-5",
  "md:col-span-5",
  "md:col-span-4 md:row-span-2",
  "md:col-span-8",
  "md:col-span-4",
  "md:col-span-4",
  "md:col-span-6",
  "md:col-span-6",
];

export default function GalleryPage() {
  const [mainVideo, ...otherVideos] = featuredVideos;

  const galleryLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ImageGallery",
        "@id": `${SITE_URL}/gallery#gallery`,
        name: "DJ Lidan gallery",
        url: absoluteUrl("/gallery"),
        about: { "@id": `${SITE_URL}/#person` },
        image: galleryPhotos.map((p) => ({
          "@type": "ImageObject",
          contentUrl: absoluteUrl(p.src.src),
          width: p.src.width,
          height: p.src.height,
          caption: p.alt,
          contentLocation: p.place,
        })),
      },
      ...featuredVideos.map((v) => ({
        "@type": "VideoObject",
        name: v.title,
        description: `${v.title}: DJ Lidan live at ${v.place}.`,
        thumbnailUrl: `https://i.ytimg.com/vi/${v.youtubeId}/maxresdefault.jpg`,
        uploadDate: v.date,
        duration: v.isoDuration,
        embedUrl: `https://www.youtube.com/embed/${v.youtubeId}`,
        contentUrl: `https://www.youtube.com/watch?v=${v.youtubeId}`,
      })),
    ],
  };

  return (
    <>
      <JsonLd data={galleryLd} />
      <JsonLd data={breadcrumbLd("Gallery", "/gallery")} />

      <section aria-labelledby="gallery-title" className="pb-24 pt-32 md:pb-32 md:pt-40">
        <div className="wrap">
          <SectionHeading as="h1" index="Gallery" label="Photos & video" id="gallery-title" title="Live in Sri Lanka">
            Clubs in Colombo, garden afters, a beach in Unawatuna and a forest edge near
            Sinharaja: this is what a DJ Lidan set looks like from the floor.
          </SectionHeading>
          <VideoCard video={mainVideo} priority />
        </div>
      </section>

      <section aria-labelledby="photos-title" className="border-t border-line py-24 md:py-32">
        <div className="wrap">
          <SectionHeading index="02" label="Photos" id="photos-title" title="Photographs" />
          <ul className="grid auto-rows-[220px] grid-cols-2 gap-3 md:auto-rows-[260px] md:grid-cols-12 md:gap-4">
            {galleryPhotos.map((photo, i) => (
              <li
                key={photo.src.src}
                className={`photo group rounded-2xl ${i === 0 ? "col-span-2 row-span-2" : "col-span-1"} ${spans[i] ?? "md:col-span-4"}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  placeholder="blur"
                  sizes={i === 0 ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 40vw, 50vw"}
                  className={`object-cover ${photo.grayscale ? "grayscale" : ""}`}
                  style={{ objectPosition: photo.focus ?? "50% 30%" }}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="clips-title" className="border-t border-line py-24 md:py-32">
        <div className="wrap">
          <SectionHeading index="03" label="Clips" id="clips-title" title="From the floor" />
          <div className="grid gap-4 sm:grid-cols-3">
            {galleryClips.map((clip) => (
              <ClipCard key={clip.src} clip={clip} />
            ))}
          </div>
          {otherVideos.length > 0 ? (
            <div className="mt-16 grid gap-10 md:grid-cols-12 md:items-center">
              <div className="md:col-span-8">
                {otherVideos.map((v) => (
                  <VideoCard key={v.youtubeId} video={v} />
                ))}
              </div>
              <div className="md:col-span-4">
                <h3 className="text-2xl font-semibold tracking-tight">More from the booth</h3>
                <p className="mt-3 text-ink-2">
                  Short clips from recent sets are posted on Instagram and TikTok.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {(["instagram", "tiktok"] as const).map((key) => (
                    <a
                      key={key}
                      href={socials[key].href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost"
                    >
                      <SocialIcon name={key} />
                      {socials[key].handle}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
