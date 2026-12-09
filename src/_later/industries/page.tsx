import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { industries } from "@/lib/site";

export const metadata: Metadata = { title: "Industries" };

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Sectors that build and move things"
        text="We work where projects are large, schedules are tight and reliability matters."
      />
      <div className="container-x grid gap-5 pb-16 sm:grid-cols-2 lg:grid-cols-3 lg:pb-20">
        {industries.map((i) => (
          <section key={i.id} id={i.id} className="card">
            <h2 className="text-xl">{i.title}</h2>
            <p className="mt-3 text-muted">{i.text}</p>
          </section>
        ))}
      </div>
      <CtaBand />
    </>
  );
}
