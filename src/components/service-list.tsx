"use client";

import Link from "next/link";
import { useState } from "react";
import { services } from "@/lib/services";
import { Photo } from "./photo";
import { ArrowMark } from "./ehk-mark";

/** Ruled list of services. Hovering or focusing a row swaps the photograph on the right. */
export function ServiceList() {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <ul className="lg:col-span-7">
        {services.map((s, i) => (
          <li key={s.slug} className="border-t border-slate-line last:border-b">
            <Link
              href={`/services/${s.slug}/`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group flex items-start justify-between gap-6 py-6 md:py-7"
            >
              <span className="block">
                <span
                  className={`block font-serif text-[1.65rem] leading-tight transition-colors duration-200 md:text-[2rem] ${
                    active === i ? "text-green-700" : "text-ink"
                  }`}
                >
                  {s.name}
                </span>
                <span className="mt-2 block max-w-xl text-[0.98rem] leading-relaxed text-slate-muted">{s.summary}</span>
              </span>
              <ArrowMark
                className={`mt-2 h-5 w-5 shrink-0 transition-all duration-300 ease-out ${
                  active === i ? "translate-x-0 text-green-700 opacity-100" : "-translate-x-1 opacity-40"
                }`}
              />
            </Link>
          </li>
        ))}
      </ul>

      <div className="hidden lg:col-span-5 lg:block" aria-hidden="true">
        <div className="sticky top-28">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-green-900">
            {services.map((s, i) => (
              <Photo
                key={s.slug}
                name={s.image}
                alt=""
                sizes="(min-width: 1024px) 38vw, 0px"
                priority={false}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                  active === i ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
