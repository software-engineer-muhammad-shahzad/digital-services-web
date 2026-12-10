import Link from "next/link";
import PageHero from "./PageHero";
import CtaBand from "./CtaBand";
import { steps } from "@/lib/site";

type Related = { href: string; title: string; text: string };

// Shared layout for every detail route: hero, overview, how-it-works, related items, closing call to action.
export default function DetailPage(props: {
  section: string;
  title: string;
  text: string;
  overviewTitle: string;
  points: string[];
  relatedTitle: string;
  related: Related[];
}) {
  return (
    <>
      <PageHero eyebrow={props.section} title={props.title} text={props.text} />

      <section className="container-x grid gap-10 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="eyebrow">Overview</p>
          <h2 className="section-title">{props.overviewTitle}</h2>
          <p className="mt-4 text-muted">{props.text}</p>
        </div>
        <ul className="space-y-3 self-center">
          {props.points.map((p) => (
            <li key={p} className="card-lift hover:translate-y-0">{p}</li>
          ))}
        </ul>
      </section>

      <section className="bg-surface py-16 lg:py-24">
        <div className="container-x">
          <p className="eyebrow">How it works</p>
          <h2 className="section-title">Four stages, start to finish</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="grid size-12 place-items-center rounded-full bg-accent font-heading text-xl font-bold text-on-accent">{i + 1}</span>
                <h3 className="mt-5 text-xl">{s.title}</h3>
                <p className="mt-2 text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-x py-16 lg:py-24">
        <p className="eyebrow">Keep exploring</p>
        <h2 className="section-title">{props.relatedTitle}</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {props.related.map((r) => (
            <Link key={r.href} href={r.href} className="card-lift block">
              <h3 className="text-xl">{r.title}</h3>
              <p className="mt-3 text-muted">{r.text}</p>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
