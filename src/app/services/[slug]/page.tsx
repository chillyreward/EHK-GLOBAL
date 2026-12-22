import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { CtaBand } from "@/components/cta-band";
import { Photo } from "@/components/photo";
import { ArrowMark } from "@/components/ehk-mark";
import { serviceBySlug, services } from "@/lib/services";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = serviceBySlug(params.slug);
  if (!s) return {};
  return {
    title: s.name,
    description: `${s.summary} ${s.lead}`.slice(0, 300),
    alternates: { canonical: `/services/${s.slug}/` },
  };
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const s = serviceBySlug(params.slug);
  if (!s) notFound();
  const related = s.related.map((r) => serviceBySlug(r)).filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <>
      <PageHero title={s.name} intro={s.lead} back={{ href: "/services/", label: "All services" }} />

      <section className="bg-paper py-20 md:py-32">
        <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-display-sm text-green-700">What this covers</h2>
            <ul className="mt-8 border-t border-slate-line">
              {s.covers.map((c) => (
                <li key={c} className="border-b border-slate-line py-5 font-serif text-[1.6rem] leading-snug">{c}</li>
              ))}
            </ul>

            <h2 className="mt-20 font-serif text-display-sm text-green-700">Questions organisations bring us</h2>
            <ul className="mt-8 space-y-6">
              {s.questions.map((q) => (
                <li key={q} className="max-w-prose border-l-2 border-steel-500 pl-5 text-[1.15rem] leading-relaxed">{q}</li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="aspect-[4/5] overflow-hidden bg-green-900">
                <Photo name={s.image} alt={s.imageAlt} sizes="(min-width: 1024px) 38vw, 100vw" className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist py-20 md:py-28" aria-labelledby="rel-h">
        <div className="wrap">
          <h2 id="rel-h" className="font-serif text-display-sm">Related services</h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/services/${r.slug}/`} className="group block border-t border-green-700/30 pt-5">
                  <span className="flex items-start justify-between gap-4 font-serif text-2xl text-green-700">
                    {r.name}
                    <ArrowMark className="mt-1.5 h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="mt-2 block max-w-md text-[0.98rem] text-slate-muted">{r.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand topic={s.slug} heading={`Talk to us about ${s.name.toLowerCase()}.`} text="Tell us about your organisation and what you want to achieve." />
    </>
  );
}
