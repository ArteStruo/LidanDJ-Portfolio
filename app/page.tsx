import type { Metadata } from "next";

import { HomeAboutBooking } from "@/components/home/HomeAboutBooking";
import { HomeEventsSection, getUpcomingEvents } from "@/components/home/HomeEventsSection";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeLatestMix } from "@/components/home/HomeLatestMix";
import { HomeMoments } from "@/components/home/HomeMoments";
import { JsonLd } from "@/components/seo/JsonLd";
import { readEventsData, readMusicData } from "@/lib/content-store";
import { SITE_URL, absoluteUrl, site } from "@/lib/site";

const TITLE = "DJ Lidan | Progressive House DJ & Producer in Colombo, Sri Lanka";
const DESCRIPTION =
  "Official site of DJ Lidan (Nadil Kottegoda), progressive and melodic house DJ from Colombo. Play his latest mixes, see where he plays next and book him for clubs, festivals and private events in Sri Lanka.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: "DJ Lidan performing live" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [site.ogImage],
  },
};

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [{ events }, { tracks }] = await Promise.all([readEventsData(), readMusicData()]);
  const upcoming = getUpcomingEvents(events);

  const eventsLd = upcoming.length
    ? {
        "@context": "https://schema.org",
        "@graph": upcoming.map((event) => ({
          "@type": "MusicEvent",
          name: `DJ Lidan at ${event.venue}`,
          startDate: event.parsedDate.toISOString().slice(0, 10),
          eventStatus: "https://schema.org/EventScheduled",
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
          location: {
            "@type": "Place",
            name: event.venue,
            address: {
              "@type": "PostalAddress",
              addressLocality: event.location,
              addressCountry: site.countryCode,
            },
          },
          image: [absoluteUrl(site.ogImage)],
          performer: { "@id": `${SITE_URL}/#person` },
          organizer: { "@type": "Organization", name: event.venue },
          url: absoluteUrl("/#events"),
        })),
      }
    : null;

  return (
    <>
      {eventsLd ? <JsonLd data={eventsLd} /> : null}
      <HomeHero latest={tracks[0]} />
      <HomeLatestMix tracks={tracks} />
      <HomeEventsSection upcoming={upcoming} />
      <HomeMoments />
      <HomeAboutBooking />
    </>
  );
}
