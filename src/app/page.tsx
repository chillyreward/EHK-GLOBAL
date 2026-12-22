import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/hero";
import { RevealText } from "@/components/reveal-text";
import { ServiceList } from "@/components/service-list";
import { CtaBand } from "@/components/cta-band";
import { Photo } from "@/components/photo";
import { ArrowMark } from "@/components/ehk-mark";
import { approach, audiences, about } from "@/lib/content";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${site.short} | Management consulting` },
  alternates: { canonical: "/" },
};

const numberWord = (n: number) => ["Zero","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve"][n] ?? String(n);

const statement =
  "We aspire to be more than consultants. We are strategic partners committed to turning our clients’ ambitions into measurable and lasting results.";

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Intro statement */}
      <section className="bg-paper py-24 md:py-40">
        <div className="wrap">
          <RevealText text={statement} className="max-w-5xl font-serif text-display-md font-light leading-[1.15] text-ink" />
          <Link href="/about/" className="link-underline mt-12 inline-flex items-center gap-2 text-[1.05rem] font-semibold text-green-700">
            About EHK Global Solutions
            <ArrowMark className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Services */}
      <section className="bg-paper pb-24 md:pb-40" aria-labelledby="services-h">
        <div className="wrap">
          <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
            <h2 id="services-h" className="max-w-2xl font-serif text-display-lg font-light text-ink">
              {numberWord(services.length)} areas of practice.
            </h2>
            <p className="max-w-sm text-[1.05rem] leading-relaxed text-slate-muted">
              From strategy to governance to digital change. Each one is tailored to the organisation we are working with.
            </p>
          </div>
          <ServiceList />
        </div>
      </section>

      {/* Who we serve */}
      <section className="on-dark bg-green-700 py-24 text-white md:py-36" aria-labelledby="serve-h">
        <div className="wrap">
          <h2 id="serve-h" className="max-w-3xl font-serif text-display-md font-light">
            We work with organisations that want practical answers.
          </h2>
          <div className="mt-16 grid gap-x-10 gap-y-12 border-t border-white/15 pt-12 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((a) => (
              <div key={a.name}>
                <h3 className="font-serif text-2xl text-white">{a.name}</h3>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-steel-100">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="bg-paper py-24 md:py-40" aria-labelledby="how-h">
        <div className="wrap grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden bg-green-900">
              <Photo
                name="approach-handshake"
                alt="Two people shaking hands across a table"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <h2 id="how-h" className="max-w-xl font-serif text-display-md font-light">
              No two organisations are the same, so neither are our solutions.
            </h2>
            <p className="mt-6 max-w-prose text-[1.05rem] leading-relaxed text-slate-muted">{about.why[1]}</p>
            <ol className="mt-12 border-t border-slate-line">
              {approach.map((step, i) => (
                <li key={step.title} className="grid grid-cols-[2.25rem_1fr] gap-4 border-b border-slate-line py-6 sm:grid-cols-[3rem_13.5rem_1fr]">
                  <span className="font-serif text-xl text-steel-700">{i + 1}</span>
                  <h3 className="font-serif text-2xl text-green-700">{step.title}</h3>
                  <p className="col-span-2 text-[0.98rem] leading-relaxed text-slate-muted sm:col-span-1">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
