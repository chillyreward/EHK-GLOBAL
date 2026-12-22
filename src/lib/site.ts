// Site-wide facts. Anything that is not known yet is left empty on purpose
// and the site simply hides it. Set values in .env.local (see .env.example).

const clean = (v: string | undefined) => (v && v.trim() ? v.trim() : "");

export const site = {
  name: "EHK Global Solutions Ltd",
  short: "EHK Global Solutions",
  descriptor: "Management consulting",
  tagline: ["Transforming Organisations.", "Empowering Leaders.", "Delivering Results."],
  secondaryLines: ["Your Vision. Our Expertise. Shared Success.", "Global Thinking. Practical Solutions."],
  description:
    "EHK Global Solutions is a management consulting firm that works with businesses, public institutions and NGOs on strategy, leadership, governance, change, revenue, digital transformation, research and performance.",
  url: clean(process.env.NEXT_PUBLIC_SITE_URL).replace(/\/$/, ""),
  email: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  phone: clean(process.env.NEXT_PUBLIC_CONTACT_PHONE),
  address: clean(process.env.NEXT_PUBLIC_CONTACT_ADDRESS),
  formEndpoint: clean(process.env.NEXT_PUBLIC_FORM_ENDPOINT),
} as const;

export const nav = [
  { href: "/services/", label: "Services" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
] as const;

export function absoluteUrl(path: string): string {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
