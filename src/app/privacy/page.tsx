import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How EHK Global Solutions handles the details you send through this website.",
  alternates: { canonical: "/privacy/" },
};

// DRAFT. Written to match what the enquiry form actually collects. Have it reviewed before launch.
export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy" intro="How we handle the details you send us through this website." />
      <section className="bg-paper py-20 md:py-28">
        <div className="wrap">
          <div className="max-w-prose space-y-6 text-[1.05rem] leading-[1.75]">
            <h2 className="font-serif text-display-sm text-green-700">What we collect</h2>
            <p>
              When you use the contact form we collect your name, email address and message. If you choose to give them, we also collect your organisation, phone number and the areas you are interested in.
            </p>
            <h2 className="pt-4 font-serif text-display-sm text-green-700">How we use it</h2>
            <p>
              We use these details only to reply to your enquiry and to talk with you about working together. We do not sell your details or share them for marketing.
            </p>
            <h2 className="pt-4 font-serif text-display-sm text-green-700">Cookies and tracking</h2>
            <p>This website does not set advertising or tracking cookies.</p>
            <h2 className="pt-4 font-serif text-display-sm text-green-700">Your choices</h2>
            <p>
              You can ask us to show, correct or delete the details we hold about you.{" "}
              {site.email ? (
                <>
                  Write to <a className="link-underline" href={`mailto:${site.email}`}>{site.email}</a>.
                </>
              ) : (
                <>Use the contact form and tell us what you would like changed.</>
              )}{" "}
              We aim to handle personal data in line with Kenya’s Data Protection Act, 2019.
            </p>
            <p className="text-sm text-slate-muted">Last updated: December 2026.</p>
          </div>
        </div>
      </section>
    </>
  );
}
