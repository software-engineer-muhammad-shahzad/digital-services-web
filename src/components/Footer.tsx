import Link from "next/link";
import Logo from "./Logo";
import { emailHref, industries, navLinks, phoneHref, services, site } from "@/lib/site";

const linkClass = "link-slide text-white/70 transition-colors hover:text-white";

export default function Footer() {
  return (
    <footer className="hero-bg relative overflow-hidden text-white">
      {/* Decorative: grid, glowing orbs, animated top line */}
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="orb pointer-events-none absolute -top-32 -left-24 size-96 rounded-full bg-[#01dcfe]/20 blur-3xl" aria-hidden="true" />
      <div className="orb-2 pointer-events-none absolute -right-24 bottom-0 size-[28rem] rounded-full bg-[#2b59c3]/30 blur-3xl" aria-hidden="true" />
      <div className="sheen-line absolute inset-x-0 top-0 h-px" aria-hidden="true" />

      {/* Closing call to action */}
      <div className="container-x reveal relative flex flex-col items-start justify-between gap-8 border-b border-white/10 py-16 lg:flex-row lg:items-end lg:py-20">
        <div className="max-w-2xl">
          <p className="eyebrow !text-[#7fedff]">{site.tagline}</p>
          <h2 className="text-4xl leading-[1.08] sm:text-5xl">
            Let&rsquo;s build what&rsquo;s{" "}
            <span className="bg-gradient-to-r from-[#7fedff] to-[#01dcfe] bg-clip-text text-transparent">next, together.</span>
          </h2>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/contact" className="btn btn-primary group gap-2">
            Start a conversation
            <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
          </Link>
          <a href={emailHref} className="btn border-white/40 text-white hover:bg-white hover:text-[#060d1c]">Email us</a>
        </div>
      </div>

      {/* Link columns */}
      <div className="container-x reveal relative grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70">
            We build and run the infrastructure behind growing organizations. Regions served: {site.regions}.
          </p>
        </div>

        <nav aria-label="Footer: pages">
          <h2 className="mb-4 text-sm font-semibold tracking-widest text-[#7fedff] uppercase">Explore</h2>
          <ul className="space-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}><Link href={l.href} className={linkClass}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer: services">
          <h2 className="mb-4 text-sm font-semibold tracking-widest text-[#7fedff] uppercase">What we do</h2>
          <ul className="space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.id}><Link href={`/services/${s.id}`} className={linkClass}>{s.title}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer: industries">
          <h2 className="mb-4 text-sm font-semibold tracking-widest text-[#7fedff] uppercase">Industries</h2>
          <ul className="space-y-3 text-sm">
            {industries.map((i) => (
              <li key={i.id}><Link href={`/industries/${i.id}`} className={linkClass}>{i.title}</Link></li>
            ))}
          </ul>
        </nav>

        <address className="not-italic">
          <h2 className="mb-4 text-sm font-semibold tracking-widest text-[#7fedff] uppercase">Contact</h2>
          <ul className="space-y-3 text-sm wrap-break-word">
            <li><a href={phoneHref} className={linkClass}>{site.phone}</a></li>
            <li><a href={emailHref} className={linkClass}>{site.email}</a></li>
            <li className="text-white/70">{site.address}</li>
            <li className="text-white/70">{site.hours}</li>
          </ul>
        </address>
      </div>

      {/* Oversized wordmark */}
      <p aria-hidden="true" className="footer-wordmark pointer-events-none relative -mb-4 text-center font-heading text-[clamp(4rem,17vw,15rem)] leading-none font-bold tracking-tight select-none">
        {site.name}
      </p>

      {/* Bottom bar */}
      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-6 text-sm text-white/60 sm:flex-row">
          <p>© {site.name}. All rights reserved.</p>
          <p className="hidden md:block">{site.tagline}</p>
          <a href="#top" className="group inline-flex items-center gap-2 text-white/80 transition-colors hover:text-white">
            Back to top
            <span className="grid size-9 place-items-center rounded-full border border-white/30 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#01dcfe] group-hover:bg-[#01dcfe] group-hover:text-[#060d1c]" aria-hidden="true">
              ↑
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
