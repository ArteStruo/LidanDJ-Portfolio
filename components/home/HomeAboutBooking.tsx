import Image from "next/image";
import Link from "next/link";

import { ArrowRight } from "@/components/site/icons";
import { bookingTypes, facts } from "@/lib/site";

import portrait from "@/public/images/gallery/Studio-3.jpeg";

export function HomeAboutBooking() {
  return (
    <section aria-labelledby="about-title" className="border-t border-line py-24 md:py-32">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="photo aspect-[4/5] rounded-2xl sm:aspect-[16/10] lg:col-span-5 lg:aspect-auto lg:min-h-[640px]">
          <Image
            src={portrait}
            alt="Studio portrait of DJ Lidan with Audio-Technica headphones around his neck, lit in red"
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover object-[50%_20%]"
          />
        </div>

        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="index-label">
            <b>04</b>
            <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
            About &amp; bookings
          </p>
          <h2 id="about-title" className="h2 mt-5">
            Built for the long night
          </h2>
          <div className="lead mt-6 max-w-2xl space-y-4">
            <p>
              Behind the name is Nadil Kottegoda, a Colombo DJ and producer who plays
              progressive and melodic house the patient way: long blends, deep grooves and
              a story that builds across the whole set.
            </p>
            <p>
              He reads the room first, then takes it somewhere, whether that is a two-hour
              club slot or a sunrise finish twelve hours in.
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-6 border-y border-line py-6">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col">
                <dt className="meta mt-1">{f.detail}</dt>
                <dd className="display order-first text-4xl sm:text-5xl">{f.value}</dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-10 text-base font-semibold">Available for</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {bookingTypes.map((t) => (
              <li key={t.value} className="rounded-full border border-line-strong px-4 py-2 text-sm text-ink-2">
                {t.label}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="btn btn-primary">
              Book a date
              <ArrowRight />
            </Link>
            <Link href="/about" className="btn btn-ghost">
              Read his story
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
