import { MixPlayer } from "@/components/music/MixPlayer";
import { ArrowUpRight, SocialIcon } from "@/components/site/icons";
import { SectionHeading } from "@/components/site/SectionHeading";
import type { MusicTrack } from "@/lib/content-store";
import { facts, socials } from "@/lib/site";

const channels = [
  { key: "soundcloud", line: "Full mixes, guest sessions and originals" },
  { key: "instagram", line: "Clips from the booth and new dates first" },
  { key: "tiktok", line: "Short cuts from recent sets" },
] as const;

/** Music page body. Server component; only the player itself is client-side. */
export function MusicPageClient({ tracks }: { tracks: MusicTrack[] }) {
  return (
    <>
      <section aria-labelledby="music-title" className="pb-24 pt-32 md:pb-32 md:pt-40">
        <div className="wrap">
          <SectionHeading
            as="h1"
            index="Music"
            label={`${tracks.length} mixes & tracks`}
            id="music-title"
            title="Mixes & music"
          >
            Progressive and melodic house mixes by DJ Lidan, recorded in Colombo and on the
            road: guest mixes, extended live sets and originals.
          </SectionHeading>
          <MixPlayer tracks={tracks} />
        </div>
      </section>

      <section aria-labelledby="follow-title" className="border-t border-line py-24 md:py-32">
        <div className="wrap">
          <SectionHeading index="02" label="Follow" id="follow-title" title="Where to listen" />
          <ul className="grid gap-4 md:grid-cols-3">
            {channels.map(({ key, line }) => (
              <li key={key}>
                <a
                  href={socials[key].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-arrow group flex h-full flex-col items-start justify-between gap-12 rounded-2xl border border-line bg-panel p-6 font-normal transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-line-strong md:p-8"
                >
                  <span className="flex w-full items-center justify-between">
                    <SocialIcon name={key} className="size-8" />
                    <ArrowUpRight className="size-5 text-ink-2 transition-colors group-hover:text-ink" />
                  </span>
                  <span>
                    <span className="block text-2xl font-semibold tracking-tight">{socials[key].label}</span>
                    <span className="mt-1 block text-ink-2">{line}</span>
                    <span className="meta mt-4 block">{socials[key].handle}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <dl className="mt-16 grid gap-8 border-t border-line pt-10 sm:grid-cols-3">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col">
                <dt className="mt-2 font-semibold">{f.label}</dt>
                <dd className="display order-first text-7xl text-brand">{f.value}</dd>
                <dd className="mt-1 text-ink-2">{f.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
