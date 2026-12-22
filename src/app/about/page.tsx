import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { CtaBand } from "@/components/cta-band";
import { Photo } from "@/components/photo";
import { about } from "@/lib/content";
import { founder } from "@/lib/founder";

export const metadata: Metadata = {
  title: "About",
  description:
    "EHK Global Solutions is a management consulting firm and strategic partner to businesses, public institutions and NGOs. Our vision, mission and values.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Strategic partners, not just consultants."
        intro="Global thinking. Practical solutions."
      />

      {/* Who we are */}
      <section className="bg-paper py-24 md:py-36" aria-labelledby="who-h">
        <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-7">
            <h2 id="who-h" className="font-serif text-display-md font-light">Who we are</h2>
            <div className="mt-8 space-y-6 text-[1.15rem] leading-[1.7] text-ink">
              {about.whoWeAre.map((p) => (
                <p key={p} className="max-w-prose">{p}</p>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] overflow-hidden bg-green-900">
              <Photo
                name="about-towers"
                alt="Office towers in central Nairobi under a cloudy sky"
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision and mission */}
      <section className="on-dark bg-green-700 py-24 text-white md:py-36">
        <div className="wrap grid gap-16 md:grid-cols-2 md:gap-20">
          <div>
            <h2 className="font-serif text-display-sm font-light text-steel-200">Our vision</h2>
            <p className="mt-6 font-serif text-[1.65rem] font-light leading-snug md:text-[2rem]">{about.vision}</p>
          </div>
          <div>
            <h2 className="font-serif text-display-sm font-light text-steel-200">Our mission</h2>
            <p className="mt-6 font-serif text-[1.65rem] font-light leading-snug md:text-[2rem]">{about.mission}</p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-paper py-24 md:py-36" aria-labelledby="values-h">
        <div className="wrap">
          <h2 id="values-h" className="font-serif text-display-md font-light">What we stand for</h2>
          <dl className="mt-14 grid border-t border-slate-line sm:grid-cols-2 lg:grid-cols-3">
            {about.values.map((v) => (
              <div key={v.name} className="border-b border-slate-line py-8 sm:pr-10">
                <dt className="font-serif text-3xl text-green-700">{v.name}</dt>
                <dd className="mt-3 max-w-xs text-[0.98rem] leading-relaxed text-slate-muted">{v.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Why EHK */}
      <section className="bg-mist py-24 md:py-36" aria-labelledby="why-h">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <h2 id="why-h" className="font-serif text-display-md font-light lg:col-span-5">Why EHK Global Solutions</h2>
          <div className="space-y-6 text-[1.15rem] leading-[1.7] lg:col-span-7">
            {about.why.map((p) => (
              <p key={p} className="max-w-prose">{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership: only appears once real details are added in src/lib/founder.ts */}
      {founder && (
        <section className="bg-paper py-24 md:py-36" aria-labelledby="lead-h">
          <div className="wrap grid items-start gap-12 lg:grid-cols-12">
            {founder.photo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={founder.photo.src}
                width={founder.photo.width}
                height={founder.photo.height}
                alt={founder.photo.alt}
                className="aspect-[4/5] w-full object-cover lg:col-span-4"
              />
            )}
            <div className={founder.photo ? "lg:col-span-8" : "lg:col-span-8 lg:col-start-3"}>
              <h2 id="lead-h" className="font-serif text-display-md font-light">{founder.name}</h2>
              <p className="mt-2 text-lg text-green-700">{founder.role}</p>
              <div className="mt-8 space-y-5 text-[1.1rem] leading-[1.7]">
                {founder.bio.map((p) => (
                  <p key={p} className="max-w-prose">{p}</p>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
