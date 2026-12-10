import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = { title: "Proof", description: "Results our clients see." };

// All figures are placeholders. Use only real, approved results and quotes.
const stats = ["[00+]", "[00+]", "[00+]", "[00%]"];
const cases = [1, 2, 3];
const quotes = [1, 2];

export default function ProofPage() {
  return (
    <>
      <PageHero eyebrow="Proof" title="Results our clients see" text="A record of the work, in the clients' own words. [ADD REAL RESULTS BEFORE LAUNCH]" />

      <section className="container-x py-16 lg:py-24">
        <p className="eyebrow">By the numbers</p>
        <h2 className="section-title">The record so far</h2>
        <dl className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((v, i) => (
            <div key={i} className="border-l-4 border-accent pl-5">
              <dd className="font-heading text-4xl font-bold">{v}</dd>
              <dt className="mt-1 text-sm text-muted">[Metric {i + 1}]</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-surface py-16 lg:py-24">
        <div className="container-x">
          <p className="eyebrow">Case studies</p>
          <h2 className="section-title">How it played out</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {cases.map((n) => (
              <article key={n} className="card-lift">
                <p className="font-heading text-3xl font-bold text-accent-text">[RESULT {n}]</p>
                <h3 className="mt-3 text-xl">[CLIENT NAME], [SECTOR]</h3>
                <p className="mt-3 text-muted">[PLACEHOLDER] The challenge, what we did and the measurable outcome.</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-16 lg:py-24">
        <p className="eyebrow">In their words</p>
        <h2 className="section-title">What clients say</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {quotes.map((n) => (
            <figure key={n} className="card-lift">
              <blockquote className="text-lg">[PLACEHOLDER] Replace with a real quote from a client who has agreed to be featured.</blockquote>
              <figcaption className="mt-5 font-semibold">[NAME], [ROLE], [COMPANY]</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
