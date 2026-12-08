import Image from "next/image";
import Link from "next/link";

import { ArrowRight } from "@/components/site/icons";
import { SectionHeading } from "@/components/site/SectionHeading";

import crowd from "@/public/images/gallery/Crowd.jpeg";
import flyingDustBack from "@/public/images/gallery/FlyingDust-afters-b.jpeg";
import unawatuna from "@/public/images/gallery/unawatuna.jpeg";
import genericBeats from "@/public/images/gallery/Generic-beats.jpeg";

export function HomeMoments() {
  return (
    <section aria-labelledby="moments-title" className="border-t border-line py-24 md:py-32">
      <div className="wrap">
        <SectionHeading
          index="03"
          label="Moments"
          id="moments-title"
          title="From the booth"
          action={
            <Link href="/gallery" className="link-arrow">
              <span className="link-draw">Open the gallery</span>
              <ArrowRight />
            </Link>
          }
        />

        <div className="grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-4">
          <Link
            href="/gallery"
            aria-label="Open the gallery"
            className="photo group col-span-2 aspect-[4/5] rounded-2xl md:col-span-7 md:row-span-2 md:aspect-auto"
          >
            <Image
              src={crowd}
              alt="Black and white photo from behind DJ Lidan at the decks, facing a packed crowd with hands in the air"
              fill
              placeholder="blur"
              sizes="(min-width: 768px) 58vw, 100vw"
              className="object-cover object-[50%_55%] grayscale"
            />
          </Link>
          <div className="photo col-span-1 aspect-square rounded-2xl md:col-span-5 md:aspect-[16/10]">
            <Image
              src={flyingDustBack}
              alt="DJ Lidan from behind at the decks in a 'Look mom I can fly' T-shirt at a daytime garden party"
              fill
              placeholder="blur"
              sizes="(min-width: 768px) 40vw, 50vw"
              className="object-cover object-[50%_35%]"
            />
          </div>
          <div className="photo col-span-1 aspect-square rounded-2xl md:col-span-5 md:aspect-[16/10]">
            <Image
              src={unawatuna}
              alt="DJ Lidan mixing on a Pioneer controller under pink blossoms at an Unawatuna beach party"
              fill
              placeholder="blur"
              sizes="(min-width: 768px) 40vw, 50vw"
              className="object-cover object-[50%_40%]"
            />
          </div>
          <div className="photo col-span-2 aspect-[16/9] rounded-2xl md:col-span-12 md:aspect-[21/8]">
            <Image
              src={genericBeats}
              alt="DJ Lidan with fellow DJs at the Generic Beats booth in front of the neon sign"
              fill
              placeholder="blur"
              sizes="100vw"
              className="object-cover object-[50%_30%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
