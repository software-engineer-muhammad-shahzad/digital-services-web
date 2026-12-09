import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { engagements, steps } from "@/lib/site";

export const metadata: Metadata = { title: "How we work" };

export default function ApproachPage() {
  return (
    <>
      <PageHero
        eyebrow="How we work"
        title="A clear process from first call to results"
        text="Every engagement follows the same four stages, so you always know what happens next."
      />
      <section className="container-x pb-16">
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="card">
              <span className="grid size-12 place-items-center rounded-full bg-accent font-heading text-xl font-bold text-on-accent">{i + 1}</span>
              <h2 className="mt-4 text-xl">{s.title}</h2>
              <p className="mt-2 text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="bg-surface py-16 lg:py-20">
        <div className="container-x">
          <p className="eyebrow">Engagement models</p>
          <h2 className="section-title">Work with us the way that fits</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {engagements.map((e) => (
              <section key={e.id} id={e.id} className="card">
                <h3 className="text-xl">{e.title}</h3>
                <p className="mt-3 text-muted">{e.text}</p>
              </section>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
