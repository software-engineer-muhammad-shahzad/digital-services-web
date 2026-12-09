import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { emailHref, phoneHref, site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Talk to us" text="Tell us a little about your business and we will set up a short call." />
      <section className="container-x grid gap-5 pb-16 md:grid-cols-3 lg:pb-20">
        <a href={emailHref} className="card block">
          <h2 className="text-xl">Email</h2>
          <p className="mt-2 break-words text-muted">{site.email}</p>
        </a>
        <a href={phoneHref} className="card block">
          <h2 className="text-xl">Phone</h2>
          <p className="mt-2 text-muted">{site.phone}</p>
        </a>
        <div className="card">
          <h2 className="text-xl">Office</h2>
          <p className="mt-2 text-muted">{site.address}</p>
          <p className="text-muted">{site.hours}</p>
        </div>
      </section>
    </>
  );
}
