import Link from "next/link";

// Dark hero used at the top of every inner page. Leaves room for the floating header.
export default function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="hero-bg relative overflow-hidden pt-[84px] text-white xl:pt-[92px]">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="container-x relative py-16 lg:py-24">
        <nav aria-label="Breadcrumb" className="fade-up mb-5 text-sm text-white/60">
          <Link href="/" className="hover:text-white">Home</Link> <span aria-hidden="true">/</span> {eyebrow}
        </nav>
        <h1 className="fade-up-2 max-w-3xl text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="fade-up-3 mt-6 max-w-2xl text-lg text-white/75">{text}</p>
      </div>
    </section>
  );
}
