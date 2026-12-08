import Image from "next/image";
import Link from "next/link";

import { ArrowRight, Equalizer, PlayIcon } from "@/components/site/icons";
import type { MusicTrack } from "@/lib/content-store";
import { facts } from "@/lib/site";

import heroPhoto from "@/public/images/gallery/FlyingDust-afters-f.jpeg";

export function HomeHero({ latest }: { latest?: MusicTrack }) {
  return (
    <section aria-labelledby="hero-title" className="relative isolate min-h-[100svh] overflow-hidden">
      {/* Photo: full-bleed on phones, right-hand panel on desktop */}
      <div className="absolute inset-0 -z-10 overflow-hidden lg:left-auto lg:w-[46%]">
        <Image
          src={heroPhoto}
          alt="DJ Lidan smiling and raising a hand behind Pioneer DJ decks at Flying Dust Afters"
          fill
          preload
          placeholder="blur"
          sizes="(min-width: 1024px) 46vw, 100vw"
          className="hero-photo object-cover object-[50%_20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/70 to-night/10 lg:bg-gradient-to-r lg:from-night lg:via-night/20 lg:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 hidden h-40 bg-gradient-to-t from-night to-transparent lg:block" />
      </div>

      <div className="wrap relative flex min-h-[100svh] flex-col justify-end pb-10 pt-32 lg:justify-center lg:pb-16">
        <div data-enter className="max-w-[44rem] lg:w-[56%]">
          <p className="index-label" style={{ "--i": 0 } as React.CSSProperties}>
            <b>Colombo</b>
            <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
            Progressive &amp; melodic house
          </p>

          <h1 id="hero-title" className="mt-6" style={{ "--i": 1 } as React.CSSProperties}>
            <span className="display block whitespace-nowrap text-[clamp(4.5rem,11vw,10rem)]">
              DJ <span className="text-brand">Lidan</span>
            </span>
            <span className="mt-5 block max-w-xl text-[clamp(1.25rem,2.2vw,1.75rem)] font-medium leading-snug tracking-tight text-ink">
              Progressive house DJ and producer from Colombo, Sri Lanka.
            </span>
          </h1>

          <p className="lead mt-5 max-w-lg" style={{ "--i": 2 } as React.CSSProperties}>
            Slow-building, melodic sets for clubs, festivals and afters, from a tight two
            hours to a twelve-hour marathon.
          </p>

          <div
            className="mt-9 flex flex-col gap-3 sm:flex-row"
            style={{ "--i": 3 } as React.CSSProperties}
          >
            <a href="#listen" className="btn btn-primary">
              <PlayIcon className="size-3.5" />
              Play the latest mix
            </a>
            <Link href="/contact" className="btn btn-ghost">
              Book a date
              <ArrowRight />
            </Link>
          </div>

          <dl
            className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-6"
            style={{ "--i": 4 } as React.CSSProperties}
          >
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col">
                <dt className="meta mt-1">{f.label}</dt>
                <dd className="display order-first text-4xl text-ink sm:text-5xl">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      {/* Desktop: what "the latest mix" actually is, sitting on the photo's lower edge */}
      {latest ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-12 hidden lg:block">
          <div className="wrap flex justify-end">
            <a
              href="#listen"
              className="animate-rise group pointer-events-auto flex w-[22rem] items-center gap-4 rounded-2xl border border-line-strong bg-night/75 p-3 pr-5 backdrop-blur-md transition-[transform,border-color] duration-300 [animation-delay:600ms] hover:-translate-y-0.5 hover:border-ink/40"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
                <Equalizer className="h-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="meta block">Latest mix</span>
                <span className="mt-0.5 block truncate font-medium text-ink">
                  {latest.title.replace(/\s*\(.*\)\s*$/, "")}
                </span>
              </span>
              <ArrowRight className="size-4 shrink-0 text-ink-2 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-ink" />
            </a>
          </div>
        </div>
      ) : null}
    </section>
  );
}
