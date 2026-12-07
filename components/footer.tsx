import Link from "next/link";

import { ArrowUpRight, SocialIcon } from "@/components/site/icons";
import { site, socials } from "@/lib/site";

const pages = [
  { href: "/", label: "Home" },
  { href: "/music", label: "Music & mixes" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Bookings" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-night">
      <div className="wrap pb-10 pt-20 md:pt-28">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="index-label">
              <b>Bookings</b>
              <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
              Get in touch
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-6 block w-fit break-all text-[clamp(1.5rem,3.4vw,2.75rem)] font-semibold leading-tight tracking-tight text-ink transition-colors hover:text-brand"
            >
              {site.email}
            </a>
            <a
              href={`tel:${site.phone}`}
              className="link-draw mt-4 inline-flex min-h-11 items-center text-lg text-ink-2 hover:text-ink"
            >
              {site.phoneDisplay}
            </a>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="meta mb-4">Site</p>
            <ul className="space-y-1">
              {pages.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="link-draw inline-flex min-h-11 items-center text-ink-2 hover:text-ink">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="meta mb-4">Follow</p>
            <ul className="space-y-1">
              {(Object.keys(socials) as Array<keyof typeof socials>).map((key) => (
                <li key={key}>
                  <a
                    href={socials[key].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-arrow font-normal text-ink-2 hover:text-ink"
                  >
                    <SocialIcon name={key} />
                    {socials[key].label}
                    <ArrowUpRight className="size-3.5 opacity-60" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="display mt-20 select-none text-center text-[clamp(5rem,24vw,22rem)] leading-[0.78] text-panel-2"
        >
          Lidan
        </p>

        <div className="mt-8 flex flex-col gap-2 border-t border-line pt-6 text-sm text-ink-3 md:flex-row md:justify-between">
          <p>© {year} DJ Lidan ({site.legalName}). All rights reserved.</p>
          <p>Progressive house from {site.city}, {site.country}.</p>
        </div>
      </div>
    </footer>
  );
}
