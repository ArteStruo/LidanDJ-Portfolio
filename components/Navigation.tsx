"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { ArrowRight, Equalizer, SocialIcon } from "@/components/site/icons";
import { socials } from "@/lib/site";

const links = [
  { path: "/music", label: "Music" },
  { path: "/gallery", label: "Gallery" },
  { path: "/about", label: "About" },
  { path: "/contact", label: "Bookings" },
];

export function Navigation() {
  const pathname = usePathname();
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const open = menuPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuPath(null);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        solid
          ? "border-b border-line bg-night/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav aria-label="Main" className="wrap flex h-[72px] items-center justify-between gap-6">
        <Link
          href="/"
          className="group flex min-h-11 items-center gap-3"
          aria-label="DJ Lidan, home"
        >
          <span className="flex size-9 items-center justify-center rounded-full bg-brand text-white transition-transform duration-300 group-hover:scale-105">
            <Equalizer className="h-3.5" />
          </span>
          <span className="display text-[1.6rem] leading-none tracking-wide">Lidan</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const active = pathname === link.path;
            return (
              <li key={link.path}>
                <Link
                  href={link.path}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex min-h-11 items-center px-4 text-[0.9375rem] font-medium transition-colors ${
                    active ? "text-ink" : "text-ink-2 hover:text-ink"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-4 bottom-2 h-px origin-left bg-brand transition-transform duration-300 ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden md:block">
          <Link href="/contact" className="btn btn-primary min-h-11 px-5 text-sm">
            Book a date
            <ArrowRight />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuPath((cur) => (cur === pathname ? null : pathname))}
          className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong text-ink md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <svg className="size-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            ) : (
              <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[72px] flex flex-col justify-between overflow-y-auto bg-night px-5 pb-8 pt-6 md:hidden"
        >
          <ul className="flex flex-col">
            {[{ path: "/", label: "Home" }, ...links].map((link, i) => (
              <li key={link.path} className="border-b border-line">
                <Link
                  href={link.path}
                  onClick={() => setMenuPath(null)}
                  aria-current={pathname === link.path ? "page" : undefined}
                  className={`flex items-baseline justify-between py-4 ${
                    pathname === link.path ? "text-brand" : "text-ink"
                  }`}
                >
                  <span className="display text-5xl">{link.label}</span>
                  <span className="meta">{String(i + 1).padStart(2, "0")}</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-6">
            <Link href="/contact" onClick={() => setMenuPath(null)} className="btn btn-primary w-full">
              Book a date
              <ArrowRight />
            </Link>
            <div className="flex gap-3">
              {(["instagram", "soundcloud", "tiktok"] as const).map((key) => (
                <a
                  key={key}
                  href={socials[key].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`DJ Lidan on ${socials[key].label}`}
                  className="flex size-11 items-center justify-center rounded-full border border-line-strong"
                >
                  <SocialIcon name={key} />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
