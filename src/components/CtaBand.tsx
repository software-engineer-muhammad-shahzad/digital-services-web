import Link from "next/link";
import { phoneHref, site } from "@/lib/site";

export default function CtaBand() {
  return (
    <section className="hero-bg relative overflow-hidden py-16 text-white">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="container-x relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
        <div>
          <h2 className="section-title max-w-xl">Talk to the people who would run it with you</h2>
          <p className="mt-3 text-lg text-white/75">Book a short call, or phone us at {site.phone}.</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link href="/contact" className="btn btn-primary">Talk to Us</Link>
          <a href={phoneHref} className="btn border-white/40 text-white hover:bg-white hover:text-[#060d1c]">Call Now</a>
        </div>
      </div>
    </section>
  );
}
