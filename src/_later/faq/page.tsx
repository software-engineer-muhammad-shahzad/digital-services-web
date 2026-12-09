import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { faqs } from "@/lib/site";

export const metadata: Metadata = { title: "FAQ" };

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="FAQ" title="Questions, answered" text="Not here? Get in touch and we will reply quickly." />
      <div className="container-x max-w-3xl space-y-3 pb-16 lg:pb-20">
        {faqs.map((f) => (
          <details key={f.q} className="card group">
            <summary className="cursor-pointer font-semibold">{f.q}</summary>
            <p className="mt-3 text-muted">{f.a}</p>
          </details>
        ))}
      </div>
      <CtaBand />
    </>
  );
}
