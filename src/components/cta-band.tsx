import Link from "next/link";
import { Photo } from "./photo";
import { ArrowMark } from "./ehk-mark";
import { closing } from "@/lib/content";

export function CtaBand({ topic, heading = closing.heading, text = closing.text }: { topic?: string; heading?: string; text?: string }) {
  const href = topic ? `/contact/?topic=${topic}` : "/contact/";
  return (
    <section className="on-dark relative isolate overflow-hidden bg-green-950 text-white">
      <Photo name="cta-handshake" alt="" sizes="100vw" className="absolute inset-0 -z-10 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-green-950/95 via-green-900/70 to-green-800/10" aria-hidden="true" />
      <div className="wrap py-24 md:py-36">
        <h2 className="max-w-3xl font-serif text-display-lg font-light">{heading}</h2>
        <p className="mt-6 max-w-xl text-lg text-steel-100">{text}</p>
        <Link href={href} className="btn btn-solid mt-10">
          Start a conversation
          <ArrowMark className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
