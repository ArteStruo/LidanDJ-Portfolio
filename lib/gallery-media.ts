import type { StaticImageData } from "next/image";

import crowd from "@/public/images/gallery/Crowd.jpeg";
import crowdFriends from "@/public/images/gallery/Crowd-1.jpeg";
import flyingDustBack from "@/public/images/gallery/FlyingDust-afters-b.jpeg";
import flyingDustFront from "@/public/images/gallery/FlyingDust-afters-f.jpeg";
import genericBeats from "@/public/images/gallery/Generic-beats.jpeg";
import studio1 from "@/public/images/gallery/Studio-1.jpeg";
import studio2 from "@/public/images/gallery/Studio-2.jpeg";
import studio3 from "@/public/images/gallery/Studio-3.jpeg";
import unawatuna from "@/public/images/gallery/unawatuna.jpeg";

export type GalleryPhoto = {
  src: StaticImageData;
  alt: string;
  /** Where the photo was taken; used in alt text and structured data, not shown as a caption. */
  place: string;
  /** CSS object-position, to keep burned-in phone UI out of frame. */
  focus?: string;
  grayscale?: boolean;
};

export type GalleryVideo = {
  youtubeId: string;
  title: string;
  place: string;
  date: string;
  duration: string;
  /** ISO 8601 duration for structured data. */
  isoDuration: string;
};

export type GalleryClip = {
  src: string;
  label: string;
};

export const featuredVideos: GalleryVideo[] = [
  {
    youtubeId: "p6nMdVyYHQM",
    title: "Lidan at Looks Cavo Studio",
    place: "Looks Cavo Studio",
    date: "2025-11-21",
    duration: "1:08:20",
    isoDuration: "PT1H8M20S",
  },
  {
    youtubeId: "K2aI3F_KAWI",
    title: "B'Bash forest party",
    place: "Sinharaja forest edge",
    date: "2023-11-21",
    duration: "0:48",
    isoDuration: "PT48S",
  },
];

export const galleryPhotos: GalleryPhoto[] = [
  {
    src: crowd,
    alt: "DJ Lidan seen from behind at the decks, facing a packed crowd with hands in the air",
    place: "Club night",
    focus: "50% 55%",
    grayscale: true,
  },
  {
    src: unawatuna,
    alt: "DJ Lidan mixing on a Pioneer controller under pink blossoms at an Unawatuna beach party",
    place: "Unawatuna beach party",
  },
  {
    src: flyingDustBack,
    alt: "DJ Lidan from behind at the decks in a 'Look mom I can fly' T-shirt, crowd in the garden beyond",
    place: "Flying Dust Afters",
  },
  {
    src: studio3,
    alt: "Studio portrait of DJ Lidan with headphones around his neck, lit in red",
    place: "Studio portrait",
  },
  {
    src: genericBeats,
    alt: "DJ Lidan with fellow DJs at the Generic Beats booth in front of the neon sign",
    place: "Generic Beats",
  },
  {
    src: flyingDustFront,
    alt: "DJ Lidan smiling and raising a hand behind Pioneer DJ decks",
    place: "Flying Dust Afters",
  },
  {
    src: crowdFriends,
    alt: "Friends posing at the bar during a DJ Lidan night",
    place: "Club night",
  },
  {
    src: studio1,
    alt: "DJ Lidan in profile under a large softbox light during a studio shoot",
    place: "Studio shoot",
    focus: "50% 62%",
  },
  {
    src: studio2,
    alt: "DJ Lidan seated on a stool in a patterned black shirt, headphones around his neck",
    place: "Studio portrait",
  },
];

export const galleryClips: GalleryClip[] = [
  { src: "/images/gallery/Energetic-set.mp4", label: "Live clip from a club set" },
  { src: "/images/gallery/Energetic-set-1.mp4", label: "Live clip from a DJ set" },
  { src: "/images/gallery/Energetic-set-2.mp4", label: "Live clip from a high-energy set" },
];
