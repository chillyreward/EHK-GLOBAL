"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { ArrowMark } from "./ehk-mark";

type Status = "idle" | "sending" | "sent" | "mailto" | "preview" | "error";

const mode = site.formEndpoint ? "endpoint" : site.email ? "mailto" : "preview";

const field =
  "block w-full border-0 border-b border-green-700/40 bg-transparent px-0 py-3 text-[1.05rem] text-ink placeholder:text-slate-muted/70 focus:border-green-700 focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:[box-shadow:0_2px_0_0_#6789AB]";
const label = "block text-sm font-semibold text-green-700";

export function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [topics, setTopics] = useState<string[]>([]);

  // /contact/?topic=<service-slug> preselects a topic
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("topic");
    if (t && (t === "not-sure" || services.some((s) => s.slug === t))) setTopics([t]);
  }, []);

  const toggle = (slug: string) =>
    setTopics((cur) => (cur.includes(slug) ? cur.filter((x) => x !== slug) : [...cur, slug]));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    // Honeypot: real people never see this field
    if (String(fd.get("website") || "").trim() !== "") {
      setStatus("sent");
      return;
    }
    const data = {
      name: String(fd.get("name") || "").trim(),
      organisation: String(fd.get("organisation") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      phone: String(fd.get("phone") || "").trim(),
      topics: topics.map((t) => services.find((s) => s.slug === t)?.name ?? "Not sure yet"),
      message: String(fd.get("message") || "").trim(),
    };

    if (mode === "endpoint") {
      setStatus("sending");
      try {
        const res = await fetch(site.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error(String(res.status));
        setStatus("sent");
        (e.target as HTMLFormElement).reset();
        setTopics([]);
      } catch {
        setStatus("error");
      }
      return;
    }

    if (mode === "mailto") {
      const lines = [`Name: ${data.name}`];
      if (data.organisation) lines.push(`Organisation: ${data.organisation}`);
      lines.push(`Email: ${data.email}`);
      if (data.phone) lines.push(`Phone: ${data.phone}`);
      if (data.topics.length) lines.push(`Interested in: ${data.topics.join(", ")}`);
      lines.push("", data.message);
      const body = lines.join("\n");
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Enquiry from ${data.name}`)}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      return;
    }

    // Not connected to an inbox yet. Say so rather than pretend.
    setStatus("preview");
  }

  if (status === "sent") {
    return (
      <div role="status" className="border-l-4 border-green-700 bg-green-50 p-8">
        <h2 className="font-serif text-3xl text-green-900">Thank you. Your message has been sent.</h2>
        <p className="mt-3 max-w-prose text-slate-muted">We will reply to the email address you gave us.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate={false} className="space-y-9" aria-describedby="form-status">
      <div className="grid gap-9 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>Your name</label>
          <input id="name" name="name" type="text" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="organisation" className={label}>Organisation <span className="font-normal text-slate-muted">(optional)</span></label>
          <input id="organisation" name="organisation" type="text" autoComplete="organization" className={field} />
        </div>
        <div>
          <label htmlFor="email" className={label}>Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
        <div>
          <label htmlFor="phone" className={label}>Phone <span className="font-normal text-slate-muted">(optional)</span></label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={field} />
        </div>
      </div>

      <fieldset>
        <legend className={label}>What would you like to talk about?</legend>
        <p className="mt-1 text-sm text-slate-muted">Tick as many as you like.</p>
        <div className="mt-4 grid gap-x-8 gap-y-1 sm:grid-cols-2">
          {[...services.map((s) => ({ slug: s.slug, name: s.name })), { slug: "not-sure", name: "Not sure yet" }].map((t) => (
            <label key={t.slug} className="flex min-h-[2.75rem] cursor-pointer items-center gap-3 text-[0.98rem]">
              <input
                type="checkbox"
                checked={topics.includes(t.slug)}
                onChange={() => toggle(t.slug)}
                className="h-5 w-5 rounded-none border-green-700/60 text-green-700 focus:ring-green-700"
              />
              {t.name}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="message" className={label}>Tell us about your organisation and what you want to achieve</label>
        <textarea id="message" name="message" rows={6} required className={`${field} resize-y`} />
      </div>

      {/* Honeypot */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Leave this field empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={status === "sending"} className="btn btn-green disabled:opacity-60">
          {status === "sending" ? "Sending…" : "Send message"}
          <ArrowMark className="h-4 w-4" />
        </button>
        <p className="max-w-xs text-sm text-slate-muted">
          We use your details only to reply to you. <Link href="/privacy/" className="link-underline">Privacy</Link>
        </p>
      </div>

      <div id="form-status" role="status" aria-live="polite">
        {status === "error" && (
          <p className="border-l-4 border-[#9B2C2C] bg-[#FBEDED] p-4 text-[#6E1D1D]">
            Something went wrong and your message was not sent. Please try again
            {site.email ? <>, or email us at <a className="underline" href={`mailto:${site.email}`}>{site.email}</a></> : null}.
          </p>
        )}
        {status === "mailto" && (
          <p className="border-l-4 border-green-700 bg-green-50 p-4 text-green-900">
            Your email app should open with your message ready. Press send there to reach us. If nothing opened, email us at{" "}
            <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        )}
        {status === "preview" && (
          <p className="border-l-4 border-steel-700 bg-steel-100 p-4 text-ink">
            This form is not connected to an inbox yet, so nothing was sent. The site owner needs to set a form address or an email in the site settings.
          </p>
        )}
      </div>
    </form>
  );
}
