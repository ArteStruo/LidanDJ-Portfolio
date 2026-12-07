import type { Metadata } from "next";

import { MusicPageClient } from "@/components/music/MusicPageClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbLd } from "@/components/seo/breadcrumbs";
import { readMusicData } from "@/lib/content-store";
import { SITE_URL, absoluteUrl, site } from "@/lib/site";

const TITLE = "Mixes & Music: Progressive House Sets";
const DESCRIPTION =
  "Stream DJ Lidan's progressive and melodic house mixes: guest mixes, extended live sets and originals from Colombo, Sri Lanka.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/music" },
  openGraph: {
    title: `${TITLE} | DJ Lidan`,
    description: DESCRIPTION,
    url: "/music",
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: "DJ Lidan mixes and music" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | DJ Lidan`,
    description: DESCRIPTION,
    images: [site.ogImage],
  },
};

export const dynamic = "force-dynamic";

export default async function MusicPage() {
  const { tracks } = await readMusicData();

  const playlistLd = {
    "@context": "https://schema.org",
    "@type": "MusicPlaylist",
    "@id": `${SITE_URL}/music#playlist`,
    name: "DJ Lidan: mixes & music",
    url: absoluteUrl("/music"),
    numTracks: tracks.length,
    creator: { "@id": `${SITE_URL}/#person` },
    track: tracks.map((t, i) => ({
      "@type": "MusicRecording",
      position: i + 1,
      name: t.title,
      url: t.url,
      genre: t.genre || "Electronic",
    })),
  };

  return (
    <>
      <JsonLd data={playlistLd} />
      <JsonLd data={breadcrumbLd("Music", "/music")} />
      <MusicPageClient tracks={tracks} />
    </>
  );
}
