import Link from "next/link";

import { ArrowRight } from "@/components/site/icons";
import { SectionHeading } from "@/components/site/SectionHeading";
import type { HomeEvent } from "@/lib/home-content";
import { pastShows } from "@/lib/site";

export type UpcomingEvent = HomeEvent & { parsedDate: Date };

/** Events from the CMS are stored as "12 Dec" + "2026"; keep future ones, soonest first. */
export function getUpcomingEvents(events: HomeEvent[], now = new Date()): UpcomingEvent[] {
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);

  return events
    .map((event) => ({ ...event, parsedDate: new Date(`${event.date} ${event.year}`) }))
    .filter((event) => !Number.isNaN(event.parsedDate.getTime()) && event.parsedDate >= today)
    .sort((a, b) => a.parsedDate.getTime() - b.parsedDate.getTime());
}

export function HomeEventsSection({ upcoming }: { upcoming: UpcomingEvent[] }) {
  const hasUpcoming = upcoming.length > 0;

  return (
    <section id="events" aria-labelledby="events-title" className="border-t border-line py-24 md:py-32">
      <div className="wrap">
        <SectionHeading
          index="02"
          label="Live"
          id="events-title"
          title={hasUpcoming ? "Upcoming dates" : "Recent stages"}
          action={
            <Link href="/contact" className="link-arrow">
              <span className="link-draw">Book a date</span>
              <ArrowRight />
            </Link>
          }
        >
          {hasUpcoming
            ? "Where to hear DJ Lidan next, across Sri Lanka's progressive and melodic house nights."
            : "No public dates are announced right now. These are some of the rooms, gardens and forests he has played."}
        </SectionHeading>

        {hasUpcoming ? (
          <ul className="border-t border-line">
            {upcoming.map((event) => (
              <li
                key={`${event.date}-${event.year}-${event.venue}`}
                className="grid grid-cols-[5.5rem_1fr] items-center gap-x-6 gap-y-1 border-b border-line py-6 md:grid-cols-[9rem_1fr_auto] md:py-8"
              >
                <p className="display row-span-2 text-4xl leading-none text-brand md:row-span-1 md:text-6xl">
                  <time dateTime={event.parsedDate.toISOString().slice(0, 10)}>
                    {event.date}
                    <span className="meta mt-2 block font-sans normal-case">{event.year}</span>
                  </time>
                </p>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight md:text-3xl">{event.venue}</h3>
                  <p className="mt-1 text-ink-2">{event.location}</p>
                </div>
                {event.tag ? (
                  <p className="meta col-start-2 md:col-start-auto md:text-right">{event.tag}</p>
                ) : null}
              </li>
            ))}
          </ul>
        ) : (
          <ol className="grid border-t border-line md:grid-cols-2 md:gap-x-12">
            {pastShows.map((show, i) => (
              <li
                key={show.name}
                className="flex items-baseline justify-between gap-6 border-b border-line py-5"
              >
                <span className="flex items-baseline gap-5">
                  <span className="meta w-6">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-xl font-semibold tracking-tight md:text-2xl">{show.name}</span>
                </span>
                <span className="meta shrink-0 text-right">
                  {show.place ? (
                    <span className="hidden sm:inline">
                      {show.place}
                      {show.year ? " · " : ""}
                    </span>
                  ) : null}
                  {show.year}
                </span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
