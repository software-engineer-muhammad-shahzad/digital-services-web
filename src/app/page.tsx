import Link from "next/link";
import Placeholder from "@/components/Placeholder";
import CtaBand from "@/components/CtaBand";
import { engagements, industries, services, site, steps } from "@/lib/site";

const proof = [1, 2, 3];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="container-x grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="eyebrow">{site.tagline}</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl">
            We build the infrastructure for growth <span className="text-accent-text">and run it with you.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted">
            Strategy, teams, programs and partnerships that turn ambition into steady, repeatable results for
            organizations across {site.regions}.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="btn btn-primary">Talk to Us</Link>
            <a href="#services" className="btn btn-outline">What we do</a>
          </div>
        </div>
        <Placeholder label="Hero image: global network, skyline or infrastructure project" className="aspect-[4/3]" />
      </section>

      {/* Industries strip */}
      <section aria-label="Industries we serve" className="bg-accent py-5 text-on-accent">
        <ul className="container-x grid grid-cols-2 gap-3 text-center font-heading text-base font-semibold sm:grid-cols-3 lg:grid-cols-5">
          {industries.map((i) => (
            <li key={i.id}>{i.title}</li>
          ))}
        </ul>
      </section>

      {/* What we do */}
      <section id="services" className="container-x py-16 lg:py-20">
        <p className="eyebrow">What we do</p>
        <h2 className="section-title">Everything behind a growing business</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link key={s.id} href={`/services#${s.id}`} className="card block">
              <div className="mb-4 h-1 w-10 bg-accent" aria-hidden="true" />
              <h3 className="text-xl">{s.title}</h3>
              <p className="mt-3 text-muted">{s.text}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* How we engage */}
      <section className="bg-surface py-16 lg:py-20">
        <div className="container-x">
          <p className="eyebrow">How we engage</p>
          <h2 className="section-title">Work with us the way that fits</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {engagements.map((e) => (
              <Link key={e.id} href={`/approach#${e.id}`} className="card block">
                <h3 className="text-xl">{e.title}</h3>
                <p className="mt-3 text-muted">{e.text}</p>
                <span className="mt-4 inline-block font-semibold text-accent-text">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="container-x py-16 lg:py-20">
        <p className="eyebrow">How it works</p>
        <h2 className="section-title">From first call to results</h2>
        <ol className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="card">
              <span className="grid size-12 place-items-center rounded-full bg-accent font-heading text-xl font-bold text-on-accent">
                {i + 1}
              </span>
              <h3 className="mt-4 text-xl">{s.title}</h3>
              <p className="mt-2 text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Proof (placeholders only: use real, approved results) */}
      <section className="bg-surface py-16 lg:py-20">
        <div className="container-x">
          <p className="eyebrow">Proof</p>
          <h2 className="section-title">Results our clients see</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {proof.map((n) => (
              <figure key={n} className="card">
                <p className="font-heading text-3xl font-bold text-accent-text">[RESULT {n}]</p>
                <blockquote className="mt-3 text-muted">
                  [PLACEHOLDER] Replace with a real result and quote from a client who has agreed to be featured.
                </blockquote>
                <figcaption className="mt-4 font-semibold">[CLIENT NAME], [SECTOR]</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
