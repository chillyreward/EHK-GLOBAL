import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { CtaBand } from "@/components/cta-band";
import { Photo } from "@/components/photo";
import { ArrowMark } from "@/components/ehk-mark";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Eight areas of practice: strategy, leadership, governance and risk, organisational change, revenue and resources, digital transformation, research and policy, and performance management.",
  alternates: { canonical: "/services/" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Eight areas of practice."
        intro="Each engagement is shaped around the organisation we are working with. Choose the area closest to your need, or talk to us if you are not sure where to start."
      />

      <section className="bg-paper py-16 md:py-28">
        <div className="wrap">
          {services.map((s, i) => (
            <article key={s.slug} className="grid gap-8 border-t border-slate-line py-12 md:grid-cols-12 md:gap-12 md:py-16">
              <div className={`md:col-span-7 ${i % 2 ? "md:order-2" : ""}`}>
                <h2 className="font-serif text-display-sm text-green-700">
                  <Link href={`/services/${s.slug}/`} className="hover:underline decoration-1 underline-offset-4">
                    {s.name}
                  </Link>
                </h2>
                <p className="mt-4 max-w-xl text-[1.1rem] leading-relaxed text-ink">{s.lead}</p>
                <ul className="mt-6 grid max-w-xl gap-x-8 gap-y-2 text-[0.98rem] text-slate-muted sm:grid-cols-2">
                  {s.covers.map((c) => (
                    <li key={c} className="border-t border-slate-line pt-2">{c}</li>
                  ))}
                </ul>
                <Link
                  href={`/services/${s.slug}/`}
                  className="link-underline mt-8 inline-flex items-center gap-2 font-semibold text-green-700"
                  aria-label={`Read more about ${s.name}`}
                >
                  Read more
                  <ArrowMark className="h-4 w-4" />
                </Link>
              </div>
              <div className="md:col-span-5">
                <div className="aspect-[4/3] overflow-hidden bg-green-900">
                  <Photo name={s.image} alt={s.imageAlt} sizes="(min-width: 768px) 40vw, 100vw" className="h-full w-full object-cover" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
