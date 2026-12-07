"use client";

import { useState } from "react";

import { Equalizer, PauseIcon, PlayIcon } from "@/components/site/icons";
import type { MusicTrack } from "@/lib/content-store";
import { socials } from "@/lib/site";
import { buildWidgetUrl } from "@/lib/soundcloud/buildWidgetUrl";
import { useSoundCloudWidget } from "@/lib/soundcloud/useSoundCloudWidget";

type MixPlayerProps = {
  tracks: MusicTrack[];
  /** Show at most this many tracks in the list. */
  limit?: number;
  /** Defer the SoundCloud iframe until it nears the viewport (below-the-fold use). */
  lazy?: boolean;
};

const WIDGET_COLOUR = "#e3173e";

export function MixPlayer({ tracks, limit, lazy = false }: MixPlayerProps) {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);

  const { widgetRef, play, pause, load } = useSoundCloudWidget({
    events: {
      onPlay: () => setPlaying(true),
      onPause: () => setPlaying(false),
      onFinish: () => setPlaying(false),
    },
  });

  const list = typeof limit === "number" ? tracks.slice(0, limit) : tracks;
  const initialUrl = tracks[0]?.url ?? socials.soundcloud.href;

  function select(index: number) {
    if (index === current) {
      if (playing) pause();
      else play();
      return;
    }
    setCurrent(index);
    load(list[index].url, {
      auto_play: true,
      color: WIDGET_COLOUR,
      visual: true,
      show_user: true,
    });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
      <div className="min-w-0 overflow-hidden rounded-2xl border border-line bg-panel lg:col-span-7">
        <iframe
          ref={widgetRef}
          title="DJ Lidan on SoundCloud"
          width="100%"
          scrolling="no"
          allow="autoplay"
          loading={lazy ? "lazy" : "eager"}
          src={buildWidgetUrl(initialUrl, {
            auto_play: false,
            color: WIDGET_COLOUR,
            show_user: true,
            visual: true,
            sharing: true,
            show_artwork: true,
            show_playcount: true,
          })}
          className="block h-[320px] w-full sm:h-[420px]"
        />
      </div>

      <div className="min-w-0 lg:col-span-5">
        {list.length === 0 ? (
          <p className="text-ink-2">
            New mixes are on their way. Until then, everything lives on{" "}
            <a href={socials.soundcloud.href} className="link-draw text-ink" target="_blank" rel="noopener noreferrer">
              SoundCloud
            </a>
            .
          </p>
        ) : (
          <ol className="border-t border-line">
            {list.map((track, index) => {
              const isCurrent = index === current;
              const isPlaying = isCurrent && playing;
              return (
                <li key={track.id} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => select(index)}
                    aria-pressed={isPlaying}
                    aria-label={`${isPlaying ? "Pause" : "Play"} ${track.title}`}
                    className="group flex min-h-16 w-full items-center gap-4 py-3 text-left transition-colors"
                  >
                    <span
                      className={`flex size-10 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isCurrent
                          ? "border-brand bg-brand text-white"
                          : "border-line-strong text-ink-2 group-hover:border-ink group-hover:text-ink"
                      }`}
                    >
                      {isPlaying ? <PauseIcon className="size-3.5" /> : <PlayIcon className="size-3.5 translate-x-px" />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={`block truncate text-base font-medium transition-colors ${
                          isCurrent ? "text-ink" : "text-ink-2 group-hover:text-ink"
                        }`}
                      >
                        {track.title}
                      </span>
                      <span className="meta mt-0.5 block">
                        {String(index + 1).padStart(2, "0")} · {track.genre || "Electronic"}
                      </span>
                    </span>
                    {isCurrent && <Equalizer paused={!playing} className="text-brand" />}
                  </button>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </div>
  );
}
