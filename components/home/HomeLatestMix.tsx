import Link from "next/link";

import { MixPlayer } from "@/components/music/MixPlayer";
import { ArrowRight } from "@/components/site/icons";
import { SectionHeading } from "@/components/site/SectionHeading";
import type { MusicTrack } from "@/lib/content-store";

export function HomeLatestMix({ tracks }: { tracks: MusicTrack[] }) {
  return (
    <section id="listen" aria-labelledby="listen-title" className="border-t border-line py-24 md:py-32">
      <div className="wrap">
        <SectionHeading
          index="01"
          label="Listen"
          id="listen-title"
          title="Latest mixes"
          action={
            <Link href="/music" className="link-arrow">
              <span className="link-draw">All music</span>
              <ArrowRight />
            </Link>
          }
        >
          Guest mixes, extended sets and originals. Press play and keep browsing.
        </SectionHeading>
        <MixPlayer tracks={tracks} limit={5} lazy />
      </div>
    </section>
  );
}
