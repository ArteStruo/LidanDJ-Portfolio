/**
 * Single source of truth for site-wide facts used in UI copy, metadata and
 * structured data. Keep facts here so pages never disagree with each other.
 */

// The canonical production domain. Deliberately not read from
// NEXT_PUBLIC_SITE_URL: preview deployments set that to a *.vercel.app host,
// and canonicals must always point at the real domain.
export const SITE_URL = "https://www.lidanmusic.com";

/**
 * True on the live site (and locally). Vercel sets VERCEL_ENV to "preview" on
 * preview deployments, which must stay out of Google's index.
 */
export const isProductionDeploy = process.env.VERCEL_ENV
  ? process.env.VERCEL_ENV === "production"
  : true;

export const site = {
  name: "DJ Lidan",
  shortName: "Lidan",
  legalName: "Nadil Kottegoda",
  alternateNames: ["Nadil Kottegoda", "Nadil Nimnaka", "Lidan"],
  role: "Progressive house DJ & producer",
  city: "Colombo",
  country: "Sri Lanka",
  countryCode: "LK",
  email: "lidanmusic.02@gmail.com",
  phone: "+94759914018",
  phoneDisplay: "+94 75 991 4018",
  genres: ["Progressive House", "Melodic House", "Underground Electronic"],
  ogImage: "/preview.png",
  description:
    "DJ Lidan (Nadil Kottegoda) is a Colombo-based progressive house DJ and producer. Listen to his mixes, see upcoming dates and book him for clubs, festivals and private events across Sri Lanka.",
} as const;

export const socials = {
  instagram: {
    label: "Instagram",
    handle: "@lidan.music",
    href: "https://www.instagram.com/lidan.music",
  },
  soundcloud: {
    label: "SoundCloud",
    handle: "nadil-nimnaka",
    href: "https://soundcloud.com/nadil-nimnaka",
  },
  tiktok: {
    label: "TikTok",
    handle: "@lidan.music2",
    href: "https://www.tiktok.com/@lidan.music2",
  },
  facebook: {
    label: "Facebook",
    handle: "Nadil Kottegoda",
    href: "https://www.facebook.com/people/Nadil-Kottegoda/100026373379257/",
  },
} as const;

export const socialList = Object.values(socials);

/** Events and venues DJ Lidan has played. Shown when no dates are upcoming. */
export const pastShows = [
  { name: "Looks Cavo Studio", place: "", year: "2025" },
  { name: "Flying Dust Afters", place: "", year: "2025" },
  { name: "Generic Beats", place: "", year: "" },
  { name: "Yaga Day 2: Surge Continuum", place: "", year: "" },
  { name: "White Heaven", place: "", year: "" },
  { name: "Echo Draft: Gracias", place: "", year: "" },
  { name: "B'Bash Forest Party", place: "Sinharaja forest edge", year: "2023" },
  { name: "Fern Social", place: "", year: "" },
  { name: "Urban Beats", place: "", year: "" },
  { name: "Dream Connection", place: "", year: "" },
] as const;

export const bookingTypes = [
  { value: "club", label: "Club night" },
  { value: "festival", label: "Festival or outdoor" },
  { value: "marathon", label: "Extended set (up to 12 hours)" },
  { value: "private", label: "Private event or wedding" },
  { value: "corporate", label: "Corporate event" },
  { value: "international", label: "International booking" },
] as const;

export const facts = [
  { value: "100+", label: "Live sets played", detail: "Clubs, festivals and afters" },
  { value: "12h", label: "Longest set", detail: "Extended underground marathons" },
  { value: "CMB", label: "Home base", detail: "Colombo, Sri Lanka" },
] as const;

export function absoluteUrl(path = "/") {
  return new URL(path, SITE_URL).toString();
}
