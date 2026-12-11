import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { engagements, steps } from "@/lib/site";

export const metadata: Metadata = { title: "How we work", description: "A clear process from first call to results." };

const commitments = [
  { title: "A plan before work starts", text: "Goals, team and measures of success agreed up front." },
  { title: "Regular check-ins", text: "A fixed rhythm of reviews, so nothing drifts." },
  { title: "Honest reporting", text: "What is working and what is not, in plain language." },
  { title: "A clean handover", text: "Documentation and training so your team can carry on." },
];

export default function ApproachPage() {
  return (
    <>
      <PageHero
        eyebrow="How we work"
        title="A clear process from first call to results"
        text="Every engagement follows the same four stages, so you always know what happens next."
      />

      <section className="container-x py-16 lg:py-24">
        <p className="eyebrow">The process</p>
        <h2 className="section-title">Four stages</h2>
        <ol className="relative mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="absolute top-6 right-[12%] left-[12%] hidden h-px bg-line lg:block" aria-hidden="true" />
          {steps.map((s, i) => (
            <li key={s.title} className="relative">
              <span className="relative grid size-12 place-items-center rounded-full bg-accent font-heading text-xl font-bold text-on-accent shadow-[0_0_0_6px_var(--bg)]">{i + 1}</span>
              <h3 className="mt-5 text-xl">{s.title}</h3>
              <p className="mt-2 text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-surface py-16 lg:py-24">
        <div className="container-x">
          <p className="eyebrow">Engagement models</p>
          <h2 className="section-title">Work with us the way that fits</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {engagements.map((e) => (
              <Link key={e.id} id={e.id} href={`/approach/${e.id}`} className="card-lift block scroll-mt-28">
                <h3 className="text-xl">{e.title}</h3>
                <p className="mt-3 text-muted">{e.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-16 lg:py-24">
        <p className="eyebrow">Our commitments</p>
        <h2 className="section-title">What you can count on</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          {commitments.map((c) => (
            <div key={c.title} className="border-l-4 border-accent pl-5">
              <h3 className="text-xl">{c.title}</h3>
              <p className="mt-2 text-muted">{c.text}</p>
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
