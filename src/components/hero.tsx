import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { img } from "@/lib/images";
import { site } from "@/lib/site";
import { ArrowMark } from "./ehk-mark";
import { HeroVideo } from "./hero-video";

// Drop an MP4 at public/media/hero.mp4 (and optionally hero.webm) and rebuild.
// The page then plays it silently behind the headline, with a pause button.
function hasFile(rel: string) {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", rel));
  } catch {
    return false;
  }
}

export function Hero() {
  const wide = img("hero");
  const tall = img("hero-portrait");
  const video = hasFile("media/hero.mp4");
  const webm = hasFile("media/hero.webm");

  return (
    <section className="on-dark relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-green-950 text-white">
      <picture className="absolute inset-0 z-0 block">
        <source media="(max-width: 767px)" srcSet={tall.srcSet} sizes="100vw" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={wide.src}
          srcSet={wide.srcSet}
          sizes="100vw"
          width={wide.width}
          height={wide.height}
          alt="Aerial view of central Nairobi with a raised expressway crossing the city"
          className="hero-still h-full w-full object-cover"
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      {video && <HeroVideo mp4="/media/hero.mp4" webm={webm ? "/media/hero.webm" : undefined} poster={wide.src} />}
      {/* Green wash: heavy on the left where the words sit, open on the right */}
      <div className="pointer-events-none absolute inset-0 z-[2]">
        <div className="absolute inset-0 bg-gradient-to-r from-green-950/95 via-green-800/60 to-green-700/5" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-green-950 via-green-950/60 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-green-950/70 to-transparent" />
      </div>

      <div className="wrap relative z-[3] pb-24 pt-40">
        <h1 className="font-serif text-display-xl font-light text-white" style={{ fontVariationSettings: '"opsz" 72' }}>
          {site.tagline.map((line) => (
            <span key={line} className="hero-line">
              <span>{line}</span>
            </span>
          ))}
        </h1>

        <div className="mt-10 flex flex-col gap-8 md:mt-14 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-lg leading-relaxed text-steel-100">
            A management consulting firm working with businesses, public institutions and NGOs.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/services/" className="btn btn-solid">
              Our services
              <ArrowMark className="h-4 w-4" />
            </Link>
            <Link href="/contact/" className="btn btn-line-light">
              Start a conversation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
