"use client";

import { useState } from "react";

import { ArrowRight } from "@/components/site/icons";
import { bookingTypes } from "@/lib/site";

type Status = { kind: "idle" | "sending" | "sent" | "error"; message?: string };

export function ContactBookingForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const fullName = String(data.get("fullName") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const typeValue = String(data.get("eventType") ?? "");
    const eventDate = String(data.get("eventDate") ?? "");
    const location = String(data.get("location") ?? "").trim();
    const details = String(data.get("message") ?? "").trim();

    const typeLabel = bookingTypes.find((t) => t.value === typeValue)?.label ?? typeValue;
    const subject = typeLabel ? `Booking inquiry: ${typeLabel}` : "Booking inquiry";
    const header = [
      typeLabel && `Event type: ${typeLabel}`,
      eventDate && `Date: ${eventDate}`,
      location && `Location: ${location}`,
    ]
      .filter(Boolean)
      .join("\n");
    const message = header ? `${header}\n\n${details}` : details;

    setStatus({ kind: "sending" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, subject, message }),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(payload?.error ?? "Your inquiry could not be sent.");
      }

      form.reset();
      setStatus({
        kind: "sent",
        message: "Thanks, your inquiry has been sent. The reply will come to your email.",
      });
    } catch (error) {
      setStatus({
        kind: "error",
        message:
          error instanceof Error
            ? `${error.message} Please try again, or email directly.`
            : "Your inquiry could not be sent. Please try again, or email directly.",
      });
    }
  }

  const sending = status.kind === "sending";

  return (
    <form
      onSubmit={handleSubmit}
      aria-labelledby="form-title"
      className="rounded-3xl border border-line bg-panel p-6 sm:p-10"
    >
      <h2 id="form-title" className="text-2xl font-semibold tracking-tight">
        Send a booking inquiry
      </h2>
      <p className="mt-2 text-ink-2">The more detail you share, the faster you get a clear yes.</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="field-label">
            Your name
          </label>
          <input id="fullName" name="fullName" type="text" autoComplete="name" required className="field" />
        </div>
        <div>
          <label htmlFor="email" className="field-label">
            Email
          </label>
          <input id="email" name="email" type="email" autoComplete="email" required className="field" />
        </div>
        <div>
          <label htmlFor="eventType" className="field-label">
            Type of event
          </label>
          <select id="eventType" name="eventType" required defaultValue="" className="field appearance-none">
            <option value="" disabled>
              Choose one
            </option>
            {bookingTypes.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="eventDate" className="field-label">
            Date <span className="font-normal text-ink-3">(optional)</span>
          </label>
          <input id="eventDate" name="eventDate" type="date" className="field [color-scheme:dark]" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="location" className="field-label">
            Venue or city <span className="font-normal text-ink-3">(optional)</span>
          </label>
          <input id="location" name="location" type="text" autoComplete="address-level2" className="field" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="field-label">
            About the event
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            placeholder="Crowd size, set length, sound system and anything else worth knowing."
            className="field resize-y leading-relaxed"
          />
        </div>
      </div>

      <div aria-live="polite" className="mt-5 min-h-6 text-sm">
        {status.kind === "sent" && <p className="text-emerald-400">{status.message}</p>}
        {status.kind === "error" && <p className="text-[#ff7a8f]">{status.message}</p>}
      </div>

      <button type="submit" disabled={sending} className="btn btn-primary mt-4 w-full sm:w-auto">
        {sending ? "Sending…" : "Send inquiry"}
        {!sending && <ArrowRight />}
      </button>
    </form>
  );
}
