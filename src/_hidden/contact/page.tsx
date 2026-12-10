import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { emailHref, phoneHref, site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: "Talk to us." };

const next = [
  { title: "We reply", text: "A named person responds, usually within one business day." },
  { title: "A short call", text: "We learn about your goals and where you need support." },
  { title: "A clear proposal", text: "A plan, a team and a way to measure success." },
];

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Talk to us" text="Tell us a little about your business and we will set up a short call." />

      <section className="container-x grid gap-10 py-16 lg:grid-cols-[1.2fr_0.8fr] lg:py-24">
        <ContactForm />
        <div className="space-y-5">
          <a href={emailHref} className="card-lift block">
            <h2 className="text-lg">Email</h2>
            <p className="mt-1 break-words text-muted">{site.email}</p>
          </a>
          <a href={phoneHref} className="card-lift block">
            <h2 className="text-lg">Phone</h2>
            <p className="mt-1 text-muted">{site.phone}</p>
          </a>
          <div className="card-lift hover:translate-y-0">
            <h2 className="text-lg">Office</h2>
            <p className="mt-1 text-muted">{site.address}</p>
            <p className="text-muted">{site.hours}</p>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 lg:py-24">
        <div className="container-x">
          <p className="eyebrow">What happens next</p>
          <h2 className="section-title">Three simple steps</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {next.map((n, i) => (
              <li key={n.title}>
                <span className="grid size-12 place-items-center rounded-full bg-accent font-heading text-xl font-bold text-on-accent">{i + 1}</span>
                <h3 className="mt-5 text-xl">{n.title}</h3>
                <p className="mt-2 text-muted">{n.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-x py-16 lg:py-24">
        <p className="eyebrow">Where we work</p>
        <h2 className="section-title">Regions served</h2>
        <p className="mt-4 max-w-2xl text-muted">{site.regions}. Working across time zones is part of how we operate.</p>
      </section>
    </>
  );
}
