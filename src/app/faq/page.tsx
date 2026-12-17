import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { faqs, site } from "@/lib/site";

export const metadata: Metadata = { title: "FAQ", description: "Frequently asked questions." };

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="FAQ" title="Questions, answered" text="Not here? Get in touch and we will reply quickly." />

      <section className="container-x max-w-3xl py-16 lg:py-24">
        <p className="eyebrow">Common questions</p>
        <h2 className="section-title">Good to know</h2>
        <div className="mt-10 space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="card-lift hover:translate-y-0">
              <summary className="cursor-pointer font-semibold">{f.q}</summary>
              <p className="mt-3 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-surface py-16 lg:py-24">
        <div className="container-x">
          <p className="eyebrow">Next steps</p>
          <h2 className="section-title">Where to go from here</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { href: "/services", t: "View services", d: "Explore what each service includes." },
              { href: "/approach", t: "See how we work", d: "The four stages of every engagement." },
              { href: "/contact", t: "Ask us directly", d: "A short call is the quickest answer." },
            ].map((x) => (
              <Link key={x.href} href={x.href} className="card-lift block">
                <h3 className="text-xl">{x.t}</h3>
                <p className="mt-2 text-muted">{x.d}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-16 lg:py-24">
        <p className="eyebrow">Still unsure?</p>
        <h2 className="section-title">We are happy to talk it through</h2>
        <p className="mt-4 max-w-2xl text-muted">Reach us during {site.hours}, or send a message and we will come back to you.</p>
      </section>
      <CtaBand />
    </>
  );
}
