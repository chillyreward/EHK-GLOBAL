import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { EnquiryForm } from "@/components/enquiry-form";
import { Photo } from "@/components/photo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a conversation with EHK Global Solutions about your organisation and what you want to achieve.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  const hasDetails = site.email || site.phone || site.address;
  return (
    <>
      <PageHero
        title="Let’s build your future together."
        intro="Tell us about your organisation and what you want to achieve. We will take it from there."
      />

      <section className="bg-paper py-20 md:py-32">
        <div className="wrap grid gap-16 lg:grid-cols-12 lg:gap-24">
          <div className="lg:col-span-7">
            <EnquiryForm />
          </div>

          <aside className="space-y-12 lg:col-span-5">
            {hasDetails && (
              <div>
                <h2 className="font-serif text-display-sm text-green-700">Contact details</h2>
                <address className="mt-5 space-y-2 text-[1.05rem] not-italic">
                  {site.email && <p><a className="link-underline" href={`mailto:${site.email}`}>{site.email}</a></p>}
                  {site.phone && <p><a className="link-underline" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></p>}
                  {site.address && <p>{site.address}</p>}
                </address>
              </div>
            )}

            <div>
              <h2 className="font-serif text-display-sm text-green-700">What happens next</h2>
              <ol className="mt-5 border-t border-slate-line">
                {[
                  "We read your message.",
                  "We reply by email to arrange a first conversation about your organisation.",
                  "Together we agree what support would help.",
                ].map((t, i) => (
                  <li key={t} className="grid grid-cols-[2rem_1fr] gap-3 border-b border-slate-line py-4 text-[1rem]">
                    <span className="font-serif text-lg text-steel-700">{i + 1}</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="hidden aspect-[4/3] overflow-hidden bg-green-900 lg:block">
              <Photo
                name="contact-room"
                alt="A meeting room with a long table and white chairs"
                sizes="(min-width: 1024px) 38vw, 0px"
                className="h-full w-full object-cover"
              />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
