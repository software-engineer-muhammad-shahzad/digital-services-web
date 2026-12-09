import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Placeholder from "@/components/Placeholder";
import CtaBand from "@/components/CtaBand";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

const values = [
  { title: "Accountable", text: "One lead owns each outcome, and you always know who it is." },
  { title: "Transparent", text: "Plain reporting on what is working and what is not." },
  { title: "Built to last", text: "Systems and playbooks your own team can keep using." },
  { title: "Global in outlook", text: "Experience across regions, partners and ways of working." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Company"
        title={`About ${site.name}`}
        text={`${site.tagline}. [ADD A SHORT COMPANY STORY: when you started, who you serve and what drives you.]`}
      />
      <section className="container-x grid items-center gap-10 pb-16 lg:grid-cols-2">
        <Placeholder label="Team or office photo" className="aspect-[4/3]" />
        <div>
          <h2 className="section-title">Who we are</h2>
          <p className="mt-4 text-muted">
            [PLACEHOLDER] Describe the team, its background and the kind of organizations you partner with. Keep it
            factual: years in business, regions covered and sectors served.
          </p>
        </div>
      </section>
      <section id="why-us" className="bg-surface py-16 lg:py-20">
        <div className="container-x">
          <p className="eyebrow">Why {site.name}</p>
          <h2 className="section-title">What you can expect</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            {values.map((v) => (
              <div key={v.title} className="border-l-4 border-accent pl-5">
                <h3 className="text-xl">{v.title}</h3>
                <p className="mt-2 text-muted">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
