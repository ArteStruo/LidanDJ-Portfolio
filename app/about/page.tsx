import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbLd } from "@/components/seo/breadcrumbs";
import { ArrowRight } from "@/components/site/icons";
import { SectionHeading } from "@/components/site/SectionHeading";
import { dualIdentityContent } from "@/lib/about/dualIdentity.data";
import { SITE_URL, absoluteUrl, facts, site } from "@/lib/site";

import livePhoto from "@/public/images/gallery/FlyingDust-afters-f.jpeg";
import portrait from "@/public/images/gallery/Studio-2.jpeg";
import studioPhoto from "@/public/images/gallery/Studio-1.jpeg";

const TITLE = "About DJ Lidan (Nadil Kottegoda)";
const DESCRIPTION =
  "The story behind DJ Lidan: Nadil Kottegoda, a Colombo progressive house DJ and producer known for melodic, slow-building sets of up to twelve hours.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "profile",
    url: "/about",
    title: `${TITLE} | Progressive House DJ`,
    description: DESCRIPTION,
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: "About DJ Lidan" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Progressive House DJ`,
    description: DESCRIPTION,
    images: [site.ogImage],
  },
};

const stages = ["Listener", "Collector", "Producer", "Storyteller", "Performer"];

export default function AboutPage() {
  const { artist, real } = dualIdentityContent;

  const profileLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: absoluteUrl("/about"),
    name: TITLE,
    description: DESCRIPTION,
    mainEntity: { "@id": `${SITE_URL}/#person` },
  };

  return (
    <>
      <JsonLd data={profileLd} />
      <JsonLd data={breadcrumbLd("About", "/about")} />

      {/* Intro */}
      <section aria-labelledby="about-title" className="pb-24 pt-32 md:pb-32 md:pt-40">
        <div className="wrap grid items-end gap-12 lg:grid-cols-12">
          <div data-enter className="lg:col-span-7">
            <p className="index-label" style={{ "--i": 0 } as React.CSSProperties}>
              <b>About</b>
              <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
              DJ Lidan · {site.legalName}
            </p>
            <h1
              id="about-title"
              className="display mt-6 text-[clamp(3.5rem,8vw,7.5rem)]"
              style={{ "--i": 1 } as React.CSSProperties}
            >
              Two names,
              <br />
              <span className="text-brand">one sound</span>
            </h1>
            <p className="lead mt-8 max-w-xl" style={{ "--i": 2 } as React.CSSProperties}>
              Nadil Kottegoda makes the music in a Colombo studio. Lidan plays it to a
              room. One plans the journey, the other takes the floor on it.
            </p>
          </div>
          <div className="photo aspect-[4/5] rounded-2xl lg:col-span-5">
            <Image
              src={portrait}
              alt="Portrait of DJ Lidan seated in a patterned black shirt with headphones around his neck"
              fill
              preload
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-[50%_25%]"
            />
          </div>
        </div>
      </section>

      {/* Two identities */}
      <section aria-label="The DJ and the producer" className="border-t border-line">
        <div className="wrap grid lg:grid-cols-2">
          {[
            { side: artist, photo: livePhoto, alt: "DJ Lidan smiling behind Pioneer DJ decks during a live set", index: "01", list: artist.tags },
            { side: real, photo: studioPhoto, alt: "Nadil Kottegoda in profile under a softbox light in the studio", index: "02", list: real.highlights },
          ].map(({ side, photo, alt, index, list }, i) => (
            <article
              key={side.title}
              className={`py-24 md:py-32 ${i === 0 ? "lg:border-r lg:border-line lg:pr-16" : "border-t border-line lg:border-t-0 lg:pl-16"}`}
            >
              <div className="photo aspect-[4/3] rounded-2xl">
                <Image
                  src={photo}
                  alt={alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className={`object-cover ${i === 0 ? "object-[50%_30%] grayscale" : "object-[50%_35%]"}`}
                />
              </div>
              <p className="index-label mt-10">
                <b>{index}</b>
                <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
                {side.label}
              </p>
              <h2 className="h2 mt-4">{side.title}</h2>
              <p className="lead mt-6">{side.story}</p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {list.map((item) => (
                  <li key={item} className="rounded-full border border-line-strong px-4 py-2 text-sm text-ink-2">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Path */}
      <section aria-labelledby="path-title" className="border-t border-line py-24 md:py-32">
        <div className="wrap">
          <SectionHeading index="03" label="The path" id="path-title" title="From listener to performer">
            Every set he plays carries all five stages: the ear of a fan, the crate of a
            collector, the craft of a producer, the arc of a storyteller and the nerve of a
            performer.
          </SectionHeading>
          <ol className="grid border-t border-line sm:grid-cols-5">
            {stages.map((stage, i) => (
              <li
                key={stage}
                className="flex items-baseline justify-between gap-4 border-b border-line py-6 sm:flex-col sm:border-b-0 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0"
              >
                <span className="meta text-brand">{String(i + 1).padStart(2, "0")}</span>
                <span className="display text-[clamp(2rem,2.6vw,2.75rem)]">{stage}</span>
              </li>
            ))}
          </ol>

          <dl className="mt-20 grid gap-8 sm:grid-cols-3">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col">
                <dt className="mt-2 font-semibold">{f.label}</dt>
                <dd className="display order-first text-7xl">{f.value}</dd>
                <dd className="mt-1 text-ink-2">{f.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Philosophy: type moment */}
      <section aria-labelledby="philosophy-title" className="border-t border-line bg-panel py-28 md:py-40">
        <div className="wrap">
          <h2 id="philosophy-title" className="index-label">
            <b>04</b>
            <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
            Philosophy
          </h2>
          <figure className="mt-10">
            <blockquote className="display max-w-5xl text-[clamp(3rem,8vw,7.5rem)]">
              “I don’t just play tracks. I build <span className="text-brand">emotional spaces</span>.”
            </blockquote>
            <figcaption className="meta mt-8">Lidan</figcaption>
          </figure>
        </div>
      </section>

      {/* Close */}
      <section aria-labelledby="about-cta" className="border-t border-line py-24 md:py-32">
        <div className="wrap flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <h2 id="about-cta" className="h2 max-w-3xl">
            Bring the journey to your night
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="btn btn-primary">
              Book a date
              <ArrowRight />
            </Link>
            <Link href="/music" className="btn btn-ghost">
              Hear the mixes
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
