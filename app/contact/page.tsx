import type { Metadata } from "next";

import { ContactBookingForm } from "@/components/contact/ContactBookingForm";
import { ContactInfo } from "@/components/contact/ContactInfo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbLd } from "@/components/seo/breadcrumbs";
import { SITE_URL, absoluteUrl, site } from "@/lib/site";

const TITLE = "Book DJ Lidan: DJ Bookings in Sri Lanka";
const DESCRIPTION =
  "Book DJ Lidan, Colombo progressive house DJ, for club nights, festivals, private events, weddings and corporate events in Sri Lanka and abroad. Send an inquiry or email directly.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/contact",
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: "Book DJ Lidan" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [site.ogImage],
  },
};

export default function ContactPage() {
  const contactLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    url: absoluteUrl("/contact"),
    name: TITLE,
    description: DESCRIPTION,
    about: { "@id": `${SITE_URL}/#booking` },
    mainEntity: {
      "@id": `${SITE_URL}/#person`,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "booking",
        email: site.email,
        telephone: site.phone,
        areaServed: site.countryCode,
      },
    },
  };

  return (
    <>
      <JsonLd data={contactLd} />
      <JsonLd data={breadcrumbLd("Bookings", "/contact")} />
      <section aria-labelledby="contact-title" className="pb-24 pt-32 md:pb-32 md:pt-40">
        <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <ContactInfo />
          </div>
          <div className="lg:col-span-7">
            <ContactBookingForm />
          </div>
        </div>
      </section>
    </>
  );
}
