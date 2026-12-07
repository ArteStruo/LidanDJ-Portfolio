"use client";

import { useEffect, useRef, useState } from "react";

import { PauseIcon, PlayIcon } from "@/components/site/icons";
import type { GalleryClip } from "@/lib/gallery-media";

/**
 * Muted looping clip that only plays while on screen (and never on its own
 * under reduced motion). The visitor can always pause, play and unmute it.
 */
export function ClipCard({ clip }: { clip: GalleryClip }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(true);
  const [muted, setMuted] = useState(true);
  const userPaused = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused.current) {
          video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  function togglePlay() {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      userPaused.current = false;
      video.play().catch(() => undefined);
    } else {
      userPaused.current = true;
      video.pause();
    }
  }

  function toggleMute() {
    const video = ref.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  }

  return (
    <div className="photo group relative aspect-[9/16] overflow-hidden rounded-2xl">
      <video
        ref={ref}
        src={clip.src}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={clip.label}
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
        className="absolute inset-0 size-full object-cover"
      />
      <div className="absolute inset-x-0 bottom-0 flex justify-between p-3">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={paused ? `Play ${clip.label}` : `Pause ${clip.label}`}
          className="flex size-11 items-center justify-center rounded-full bg-night/70 text-ink backdrop-blur transition-colors hover:bg-night"
        >
          {paused ? <PlayIcon className="size-4 translate-x-px" /> : <PauseIcon className="size-4" />}
        </button>
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? "Turn sound on" : "Turn sound off"}
          aria-pressed={!muted}
          className="flex h-11 items-center rounded-full bg-night/70 px-4 text-sm font-medium text-ink backdrop-blur transition-colors hover:bg-night"
        >
          {muted ? "Sound off" : "Sound on"}
        </button>
      </div>
    </div>
  );
}
