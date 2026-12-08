import {
  SiFacebook,
  SiInstagram,
  SiSoundcloud,
  SiTiktok,
} from "@icons-pack/react-simple-icons";

import { socials } from "@/lib/site";

export function ArrowRight({ className = "size-4" }: { className?: string }) {
  return (
    <svg className={`arrow ${className}`} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowUpRight({ className = "size-4" }: { className?: string }) {
  return (
    <svg className={`arrow ${className}`} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M5 11l6-6M6 5h5v5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PlayIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M4.5 2.8v10.4a.6.6 0 0 0 .92.5l8.1-5.2a.6.6 0 0 0 0-1L5.42 2.3a.6.6 0 0 0-.92.5Z" />
    </svg>
  );
}

export function PauseIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <rect x="3.5" y="2.5" width="3" height="11" rx="0.8" />
      <rect x="9.5" y="2.5" width="3" height="11" rx="0.8" />
    </svg>
  );
}

export function Equalizer({ paused = false, className = "" }: { paused?: boolean; className?: string }) {
  return (
    <span className={`eq ${className}`} data-paused={paused} aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}

const brandIcons = {
  instagram: SiInstagram,
  soundcloud: SiSoundcloud,
  tiktok: SiTiktok,
  facebook: SiFacebook,
} as const;

/** Real brand marks in their own colours. */
const brandColours: Record<keyof typeof brandIcons, string> = {
  instagram: "#FF0069",
  soundcloud: "#FF5500",
  tiktok: "#FFFFFF",
  facebook: "#0866FF",
};

export function SocialIcon({
  name,
  className = "size-4",
  coloured = true,
}: {
  name: keyof typeof socials;
  className?: string;
  coloured?: boolean;
}) {
  const Icon = brandIcons[name];
  return (
    <Icon
      className={className}
      color={coloured ? brandColours[name] : "currentColor"}
      aria-hidden="true"
    />
  );
}
