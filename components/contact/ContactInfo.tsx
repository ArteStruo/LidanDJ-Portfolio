import { ArrowUpRight, SocialIcon } from "@/components/site/icons";
import { bookingTypes, site, socials } from "@/lib/site";

export function ContactInfo() {
  return (
    <div data-enter>
      <p className="index-label" style={{ "--i": 0 } as React.CSSProperties}>
        <b>Bookings</b>
        <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
        Sri Lanka &amp; abroad
      </p>
      <h1
        id="contact-title"
        className="display mt-6 text-[clamp(3.5rem,7vw,6.5rem)]"
        style={{ "--i": 1 } as React.CSSProperties}
      >
        Book <span className="text-brand">DJ Lidan</span>
      </h1>
      <p className="lead mt-6 max-w-md" style={{ "--i": 2 } as React.CSSProperties}>
        Progressive and melodic house for clubs, festivals, private events and weddings,
        from a two-hour slot to a twelve-hour marathon. Based in Colombo, happy to travel.
      </p>

      <ul className="mt-10 border-t border-line" style={{ "--i": 3 } as React.CSSProperties}>
        {bookingTypes.map((t, i) => (
          <li key={t.value} className="flex items-baseline gap-5 border-b border-line py-3.5">
            <span className="meta w-6">{String(i + 1).padStart(2, "0")}</span>
            <span className="text-ink">{t.label}</span>
          </li>
        ))}
      </ul>

      <div className="mt-10 space-y-1" style={{ "--i": 4 } as React.CSSProperties}>
        <p className="meta mb-3">Or reach out directly</p>
        <a
          href={`mailto:${site.email}`}
          className="link-draw block w-fit break-all text-xl font-semibold text-ink hover:text-brand sm:text-2xl"
        >
          {site.email}
        </a>
        <a href={`tel:${site.phone}`} className="link-draw inline-flex min-h-11 items-center text-ink-2 hover:text-ink">
          {site.phoneDisplay}
        </a>
        <div className="flex flex-wrap gap-2 pt-4">
          {(["instagram", "soundcloud", "tiktok"] as const).map((key) => (
            <a
              key={key}
              href={socials[key].href}
              target="_blank"
              rel="noopener noreferrer"
              className="link-arrow min-h-11 rounded-full border border-line-strong px-4 text-sm font-medium transition-colors hover:border-ink"
            >
              <SocialIcon name={key} />
              {socials[key].handle}
              <ArrowUpRight className="size-3.5 opacity-60" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
