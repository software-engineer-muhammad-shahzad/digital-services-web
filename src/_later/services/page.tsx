import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { services } from "@/lib/site";

export const metadata: Metadata = { title: "What we do" };

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title="The infrastructure behind growing businesses"
        text="Six connected capabilities that turn plans into steady results. Use one, or all of them together."
      />
      <div className="container-x grid gap-5 pb-16 lg:pb-20">
        {services.map((s) => (
          <section key={s.id} id={s.id} className="card grid gap-6 md:grid-cols-2">
            <div>
              <div className="mb-4 h-1 w-10 bg-accent" aria-hidden="true" />
              <h2 className="text-2xl">{s.title}</h2>
              <p className="mt-3 text-muted">{s.text}</p>
            </div>
            <ul className="space-y-2 self-center">
              {s.points.map((p) => (
                <li key={p} className="border-l-4 border-accent pl-4">{p}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <CtaBand />
    </>
  );
}
