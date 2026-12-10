import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About", description: `About ${site.name}.` };

const values = [
  { title: "Accountable", text: "One lead owns each outcome, and you always know who it is." },
  { title: "Transparent", text: "Plain reporting on what is working and what is not." },
  { title: "Built to last", text: "Systems and playbooks your own team can keep using." },
  { title: "Global in outlook", text: "Experience across regions, partners and ways of working." },
];
const team = [1, 2, 3, 4];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" title={`About ${site.name}`} text={`${site.tagline}. We build and run the infrastructure behind growing organizations.`} />

      <section className="container-x grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <div className="overflow-hidden rounded-3xl border border-line">
          <Image src="/dummy-hero.svg" alt="Dummy image: city skyline at dusk" width={1200} height={900} unoptimized className="aspect-[4/3] w-full object-cover" />
        </div>
        <div>
          <p className="eyebrow">Our story</p>
          <h2 className="section-title">Who we are</h2>
          <p className="mt-4 text-muted">[PLACEHOLDER] Describe the team, when you started, the regions you cover and the kind of organizations you partner with. Keep it factual.</p>
        </div>
      </section>

      <section id="why-us" className="scroll-mt-28 bg-surface py-16 lg:py-24">
        <div className="container-x">
          <p className="eyebrow">Why {site.name}</p>
          <h2 className="section-title">What you can expect</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {values.map((v) => (
              <div key={v.title} className="border-l-4 border-accent pl-5">
                <h3 className="text-xl">{v.title}</h3>
                <p className="mt-2 text-muted">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-16 lg:py-24">
        <p className="eyebrow">Leadership</p>
        <h2 className="section-title">The people behind the work</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((n) => (
            <div key={n} className="card-lift">
              <div className="aspect-square rounded-xl bg-surface" role="img" aria-label="Photo placeholder" />
              <h3 className="mt-4 text-lg">[NAME {n}]</h3>
              <p className="text-sm text-muted">[ROLE]</p>
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
