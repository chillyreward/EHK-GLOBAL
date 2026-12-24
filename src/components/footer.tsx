import Link from "next/link";
import { EhkLogo, EhkMark } from "./ehk-mark";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  const hasContact = site.email || site.phone || site.address;
  return (
    <footer className="on-dark relative overflow-hidden bg-green-950 text-white">
      <div className="wrap relative z-10 pb-12 pt-20 md:pt-28">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <EhkLogo className="mb-10 block w-[14rem] text-white" />
            <p className="max-w-sm font-serif text-3xl leading-tight text-white md:text-4xl">
              Global thinking.
              <br />
              Practical solutions.
            </p>
            {hasContact && (
              <address className="mt-8 space-y-1 text-[0.95rem] not-italic text-steel-200">
                {site.email && (
                  <p>
                    <a className="link-underline" href={`mailto:${site.email}`}>{site.email}</a>
                  </p>
                )}
                {site.phone && (
                  <p>
                    <a className="link-underline" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
                  </p>
                )}
                {site.address && <p>{site.address}</p>}
              </address>
            )}
          </div>

          <nav aria-label="Services" className="md:col-span-4">
            <h2 className="text-sm font-semibold text-steel-300">Services</h2>
            <ul className="mt-5 space-y-3 text-[0.95rem]">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}/`} className="nav-link">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company" className="md:col-span-3">
            <h2 className="text-sm font-semibold text-steel-300">Company</h2>
            <ul className="mt-5 space-y-3 text-[0.95rem]">
              <li><Link href="/about/" className="nav-link">About</Link></li>
              <li><Link href="/contact/" className="nav-link">Contact</Link></li>
              <li><Link href="/privacy/" className="nav-link">Privacy</Link></li>
            </ul>
          </nav>
        </div>

        <div className="mt-20 flex flex-col gap-2 border-t border-white/15 pt-6 text-sm text-steel-300 sm:flex-row sm:justify-between">
          <p>© {year} {site.name}. All rights reserved.</p>
          <p>Your Vision. Our Expertise. Shared Success.</p>
        </div>
      </div>

      <div className="wrap pointer-events-none" aria-hidden="true">
        <EhkMark className="block w-full translate-y-[28%] text-white/[0.07]" />
      </div>
    </footer>
  );
}
