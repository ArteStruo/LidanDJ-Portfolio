"use client";

import Image from "next/image";
import { useState } from "react";

import { PlayIcon } from "@/components/site/icons";
import type { GalleryVideo } from "@/lib/gallery-media";

/** Click-to-load YouTube player: no third-party iframe until the visitor asks for it. */
export function VideoCard({ video, priority = false }: { video: GalleryVideo; priority?: boolean }) {
  const [playing, setPlaying] = useState(false);

  return (
    <article className="group">
      <div className="photo relative aspect-video overflow-hidden rounded-2xl">
        {playing ? (
          <iframe
            className="absolute inset-0 size-full"
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play video: ${video.title}`}
            className="absolute inset-0 size-full cursor-pointer"
          >
            <Image
              src={`https://i.ytimg.com/vi/${video.youtubeId}/maxresdefault.jpg`}
              alt=""
              fill
              sizes="(min-width: 1024px) 80vw, 100vw"
              preload={priority}
              className="object-cover"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent" />
            <span className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-white transition-transform duration-300 group-hover:scale-105 md:size-20">
              <PlayIcon className="size-6 translate-x-0.5" />
            </span>
          </button>
        )}
      </div>
      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{video.title}</h3>
        <p className="meta">
          {video.place} · {video.duration}
        </p>
      </div>
    </article>
  );
}
