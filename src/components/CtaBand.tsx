import Link from "next/link";
import { phoneHref, site } from "@/lib/site";

export default function CtaBand() {
  return (
    <section className="bg-accent py-14 text-on-accent">
      <div className="container-x flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
        <div>
          <h2 className="section-title">Talk to the people who would run it with you</h2>
          <p className="mt-2 text-lg">Book a short call, or phone us at {site.phone}.</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link href="/contact" className="btn border-on-accent bg-on-accent text-white hover:opacity-90">Talk to Us</Link>
          <a href={phoneHref} className="btn border-on-accent hover:bg-on-accent hover:text-white">Call Now</a>
        </div>
      </div>
    </section>
  );
}
