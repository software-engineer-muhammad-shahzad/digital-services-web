import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { industries, services } from "@/lib/site";

export const metadata: Metadata = { title: "Industries", description: "Sectors that build and move things." };

const reasons = [
  { title: "We know the pace", text: "Large projects, tight schedules and many moving parts are familiar ground." },
  { title: "We know the people", text: "Established networks of partners, suppliers and decision makers." },
  { title: "We know the rules", text: "Safety, compliance and quality standards are built into how we work." },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Sectors that build and move things"
        text="We work where projects are large, schedules are tight and reliability matters."
      />

      <section className="container-x py-16 lg:py-24">
        <p className="eyebrow">Where we work</p>
        <h2 className="section-title">Five sectors, one approach</h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((i, n) => (
            <Link key={i.id} id={i.id} href={`/industries/${i.id}`} className="card-lift block scroll-mt-28">
              <span className="font-heading text-3xl font-bold text-accent-text/30">{String(n + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 text-xl">{i.title}</h3>
              <p className="mt-3 text-muted">{i.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-surface py-16 lg:py-24">
        <div className="container-x">
          <p className="eyebrow">Why it matters</p>
          <h2 className="section-title">Experience that shortens the learning curve</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {reasons.map((r) => (
              <div key={r.title} className="border-l-4 border-accent pl-5">
                <h3 className="text-xl">{r.title}</h3>
                <p className="mt-2 text-muted">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-16 lg:py-24">
        <p className="eyebrow">Across every sector</p>
        <h2 className="section-title">Services across industries</h2>
        <div className="mt-10 flex flex-wrap gap-3">
          {services.map((s) => (
            <Link key={s.id} href={`/services/${s.id}`} className="rounded-full border border-line bg-card px-5 py-2 font-medium hover:border-accent">
              {s.title}
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
