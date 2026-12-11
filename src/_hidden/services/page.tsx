import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { engagements, services } from "@/lib/site";

export const metadata: Metadata = { title: "What we do", description: "Six connected capabilities that turn plans into steady results." };

const included = [
  { title: "A named lead", text: "One accountable person from kickoff to handover." },
  { title: "Clear reporting", text: "Plain, regular updates on progress and results." },
  { title: "Your systems, your brand", text: "We work inside your tools wherever that suits you." },
  { title: "Playbooks you keep", text: "Everything we build is documented for your team." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title="The infrastructure behind growing businesses"
        text="Six connected capabilities that turn plans into steady results. Use one, or all of them together."
      />

      <section className="container-x py-16 lg:py-24">
        <p className="eyebrow">Capabilities</p>
        <h2 className="section-title">Six ways we help</h2>
        <div className="mt-12 grid gap-5">
          {services.map((s, i) => (
            <Link key={s.id} id={s.id} href={`/services/${s.id}`} className="card-lift grid scroll-mt-28 gap-6 md:grid-cols-[auto_1fr_1fr] md:items-center">
              <span className="font-heading text-5xl font-bold text-accent-text/30">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-2xl">{s.title}</h3>
                <p className="mt-3 text-muted">{s.text}</p>
              </div>
              <ul className="space-y-2">
                {s.points.map((p) => (
                  <li key={p} className="border-l-4 border-accent pl-4">{p}</li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-surface py-16 lg:py-24">
        <div className="container-x">
          <p className="eyebrow">Every engagement</p>
          <h2 className="section-title">What is always included</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {included.map((x) => (
              <div key={x.title} className="border-l-4 border-accent pl-5">
                <h3 className="text-xl">{x.title}</h3>
                <p className="mt-2 text-muted">{x.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-16 lg:py-24">
        <p className="eyebrow">Ways to work together</p>
        <h2 className="section-title">Choose the model that fits</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {engagements.map((e) => (
            <Link key={e.id} href={`/approach/${e.id}`} className="card-lift block">
              <h3 className="text-xl">{e.title}</h3>
              <p className="mt-3 text-muted">{e.text}</p>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
