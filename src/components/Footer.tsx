import Link from "next/link";
import Logo from "./Logo";
import { emailHref, navLinks, phoneHref, services, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="container-x grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 text-sm text-muted">{site.tagline}. Regions served: {site.regions}.</p>
        </div>
        <div>
          <h2 className="mb-3 text-base">Pages</h2>
          <ul className="space-y-2 text-sm text-muted">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-accent-text">{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-base">What we do</h2>
          <ul className="space-y-2 text-sm text-muted">
            {services.map((s) => (
              <li key={s.id}>
                <Link href={`/services#${s.id}`} className="hover:text-accent-text">{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <address className="not-italic">
          <h2 className="mb-3 text-base">Contact</h2>
          <ul className="space-y-2 text-sm break-words text-muted">
            <li><a href={phoneHref} className="hover:text-accent-text">{site.phone}</a></li>
            <li><a href={emailHref} className="hover:text-accent-text">{site.email}</a></li>
            <li>{site.address}</li>
            <li>{site.hours}</li>
          </ul>
        </address>
      </div>
      <p className="border-t border-line py-5 text-center text-sm text-muted">
        © {site.name}. All rights reserved.
      </p>
    </footer>
  );
}
