import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  title: string;
  intro?: ReactNode;
  back?: { href: string; label: string };
};

/** Header band for inner pages. Dark green, with the title set large in serif. */
export function PageHero({ title, intro, back }: Props) {
  return (
    <section className="on-dark relative overflow-hidden bg-green-800 text-white">
      <div className="absolute inset-0 bg-gradient-to-br from-green-900 via-green-800 to-green-700" aria-hidden="true" />
      <div className="wrap relative pb-16 pt-36 md:pb-24 md:pt-48">
        {back && (
          <Link href={back.href} className="nav-link mb-8 inline-block text-[0.95rem] text-steel-200">
            {back.label}
          </Link>
        )}
        <h1 className="max-w-5xl font-serif text-display-lg font-light">{title}</h1>
        {intro && <div className="mt-8 max-w-2xl text-lg leading-relaxed text-steel-100 md:text-xl">{intro}</div>}
      </div>
    </section>
  );
}
