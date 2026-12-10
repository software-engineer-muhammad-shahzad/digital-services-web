import Image from "next/image";
import Link from "next/link";
import NetworkGraphic from "@/components/NetworkGraphic";
import CtaBand from "@/components/CtaBand";
import { emailHref, engagements, industries, services, site, steps } from "@/lib/site";

const proof = [1, 2, 3];
// Placeholder numbers: replace with real, verifiable figures before launch.
const stats = [
  { value: "[00+]", label: "[Years of experience]" },
  { value: "[00+]", label: "[Projects delivered]" },
  { value: "[00+]", label: "[Countries served]" },
  { value: "[00%]", label: "[Client retention]" },
];

export default function Home() {
  const marquee = [...industries, ...industries];
  const [first, ...rest] = services;

  return (
    <>
      {/* Hero */}
      <section className="hero-bg relative overflow-hidden pt-[84px] text-white xl:pt-[92px]">
        <div className="grid-lines absolute inset-0" aria-hidden="true" />
        <div className="absolute -top-24 -right-24 hidden w-[520px] opacity-40 lg:block" aria-hidden="true">
          <NetworkGraphic />
        </div>

        <div className="container-x relative grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
          <div>
            <p className="fade-up mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-sm font-medium text-[#7fedff]">
              <span className="size-2 rounded-full bg-[#01dcfe]" aria-hidden="true" />
              {site.tagline}
            </p>
            <h1 className="fade-up-2 text-4xl leading-[1.06] sm:text-5xl lg:text-[3.75rem]">
              The infrastructure behind{" "}
              <span className="bg-gradient-to-r from-[#7fedff] to-[#01dcfe] bg-clip-text text-transparent">
                growing businesses.
              </span>
            </h1>
            <p className="fade-up-3 mt-6 max-w-xl text-lg text-white/75">
              Strategy, teams, programs and partnerships that turn ambition into steady, repeatable results for
              organizations across {site.regions}.
            </p>
            <div className="fade-up-3 mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={emailHref} className="btn btn-primary">Talk to Us</a>
              <Link href="/services" className="btn border-white/40 text-white hover:bg-white hover:text-[#060d1c]">What we do</Link>
            </div>
          </div>

          {/* Picture card (dummy image: replace public/dummy-hero.svg with a real photo) */}
          <div className="fade-up-2 relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[#01dcfe]/30 to-[#2b59c3]/30 blur-2xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-3xl border border-white/20 shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
              <Image
                src="/dummy-hero.svg"
                alt="Dummy image: city skyline with a bridge and construction crane at dusk"
                width={1200}
                height={900}
                priority
                unoptimized
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="glass float-a absolute -bottom-6 -left-4 px-5 py-4 sm:-left-8">
              <p className="font-heading text-2xl font-bold text-[#7fedff]">[+00%]</p>
              <p className="text-sm text-white/80">[Growth metric]</p>
            </div>
            <div className="glass float-b absolute -top-5 -right-3 px-5 py-4 sm:-right-6">
              <p className="font-heading text-2xl font-bold text-[#7fedff]">[00+]</p>
              <p className="text-sm text-white/80">[Active programs]</p>
            </div>
          </div>
        </div>

        {/* Industries marquee */}
        <div id="industries" className="relative overflow-hidden border-t border-white/10 bg-white/[0.03] py-5">
          <ul className="marquee-track flex w-max gap-12 whitespace-nowrap text-sm font-medium text-white/70">
            {marquee.map((i, n) => (
              <li key={`${i.id}-${n}`} aria-hidden={n >= industries.length || undefined} className="flex items-center gap-3">
                <span className="size-1.5 rounded-full bg-[#01dcfe]" aria-hidden="true" />
                {i.title}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Stats */}
      <section className="container-x relative z-10 -mt-px py-12">
        <dl className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={i} className="border-l-4 border-accent pl-5">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-heading text-4xl font-bold">{s.value}</dd>
              <p className="mt-1 text-sm text-muted">{s.label}</p>
            </div>
          ))}
        </dl>
      </section>

      {/* What we do: bento grid */}
      <section id="services" className="defer container-x py-16 lg:py-24">
        <p className="eyebrow">What we do</p>
        <h2 className="section-title max-w-2xl">Everything behind a growing business</h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            id={first.id}
            href={`/services/${first.id}`}
            className="hero-bg group relative flex min-h-72 flex-col justify-between overflow-hidden rounded-2xl p-8 text-white sm:col-span-2 lg:row-span-2"
          >
            <div className="grid-lines absolute inset-0" aria-hidden="true" />
            <span className="relative font-heading text-6xl font-bold text-[#01dcfe]/40">01</span>
            <div className="relative">
              <h3 className="text-3xl">{first.title}</h3>
              <p className="mt-3 max-w-md text-white/75">{first.text}</p>
              <ul className="mt-5 space-y-2 text-sm text-white/80">
                {first.points.map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <span className="size-1.5 rounded-full bg-[#01dcfe]" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Link>
          {rest.map((s, i) => (
            <Link
              key={s.id}
              id={s.id}
              href={`/services/${s.id}`}
              className={`card-lift group block ${i === rest.length - 1 ? "sm:col-span-2 lg:col-span-4" : ""}`}
            >
              <span className="font-heading text-3xl font-bold text-accent-text/30">{String(i + 2).padStart(2, "0")}</span>
              <h3 className="mt-2 text-xl">{s.title}</h3>
              <p className="mt-3 text-muted">{s.text}</p>
              <div className="mt-5 h-0.5 w-10 bg-accent transition-all duration-300 group-hover:w-20" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      {/* How we engage */}
      <section className="defer bg-surface py-16 lg:py-24">
        <div className="container-x">
          <p className="eyebrow">How we engage</p>
          <h2 className="section-title max-w-2xl">Work with us the way that fits</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {engagements.map((e) => (
              <Link key={e.id} id={e.id} href={`/approach/${e.id}`} className="card-lift group block">
                <h3 className="text-xl">{e.title}</h3>
                <p className="mt-3 text-muted">{e.text}</p>
                <span className="mt-5 inline-flex items-center gap-1 font-semibold text-accent-text">
                  See how it works
                  <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="defer container-x py-16 lg:py-24">
        <p className="eyebrow">How it works</p>
        <h2 className="section-title max-w-2xl">From first call to results</h2>
        <ol className="relative mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="absolute top-6 right-[12%] left-[12%] hidden h-px bg-line lg:block" aria-hidden="true" />
          {steps.map((s, i) => (
            <li key={s.title} className="relative">
              <span className="relative grid size-12 place-items-center rounded-full bg-accent font-heading text-xl font-bold text-on-accent shadow-[0_0_0_6px_var(--bg)]">
                {i + 1}
              </span>
              <h3 className="mt-5 text-xl">{s.title}</h3>
              <p className="mt-2 text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Proof (placeholders only: use real, approved results) */}
      <section id="proof" className="defer bg-surface py-16 lg:py-24">
        <div className="container-x">
          <p className="eyebrow">Proof</p>
          <h2 className="section-title max-w-2xl">Results our clients see</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {proof.map((n) => (
              <figure key={n} className="card-lift">
                <p className="font-heading text-4xl font-bold text-accent-text">[RESULT {n}]</p>
                <blockquote className="mt-4 text-muted">
                  [PLACEHOLDER] Replace with a real result and quote from a client who has agreed to be featured.
                </blockquote>
                <figcaption className="mt-5 font-semibold">[CLIENT NAME], [SECTOR]</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
