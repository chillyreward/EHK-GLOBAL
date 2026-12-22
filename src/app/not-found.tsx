import Link from "next/link";
import { ArrowMark } from "@/components/ehk-mark";

export default function NotFound() {
  return (
    <section className="on-dark bg-green-700 text-white">
      <div className="wrap flex min-h-[80svh] flex-col justify-center py-40">
        <h1 className="font-serif text-display-lg font-light">This page could not be found.</h1>
        <p className="mt-6 max-w-lg text-lg text-steel-100">The address may have changed, or it may have been typed wrongly.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-solid">
            Go to the home page
            <ArrowMark className="h-4 w-4" />
          </Link>
          <Link href="/services/" className="btn btn-line-light">Our services</Link>
        </div>
      </div>
    </section>
  );
}
