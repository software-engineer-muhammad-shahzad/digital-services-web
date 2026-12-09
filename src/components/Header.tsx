"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { navMenu, phoneHref } from "@/lib/site";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState<number | null>(null); // desktop dropdown
  const [expanded, setExpanded] = useState<number | null>(null); // mobile accordion
  const wrap = useRef<HTMLDivElement>(null);
  const group = active === null ? null : navMenu[active];

  // Escape closes the dropdown; a click outside the header closes it too.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    const onDown = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setActive(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, []);

  function closeAll() {
    setActive(null);
    setMobileOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 h-0 px-3 pt-2 xl:pt-3">
      <div ref={wrap} className="relative mx-auto w-full max-w-[1180px]" onMouseLeave={() => setActive(null)}>
        {/* Floating bar */}
        <div className="flex h-16 items-center gap-4 rounded-2xl border border-line bg-card pr-2 pl-4 shadow-[0_10px_40px_rgba(6,13,28,0.15)] xl:h-[76px] xl:pr-4 xl:pl-7">
          <Logo />

          {/* Desktop menu */}
          <nav aria-label="Primary" className="hidden flex-1 justify-center xl:flex">
            <ul className="flex items-center gap-1">
              {navMenu.map((item, i) => {
                const hasMenu = !!item.children;
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      aria-haspopup={hasMenu || undefined}
                      aria-expanded={hasMenu ? active === i : undefined}
                      onMouseEnter={() => setActive(hasMenu ? i : null)}
                      onFocus={() => setActive(hasMenu ? i : null)}
                      onClick={() => setActive(null)}
                      className={`flex h-10 items-center border-b-2 px-3 text-[15px] leading-none font-medium whitespace-nowrap transition-colors hover:border-accent ${active === i ? "border-accent" : "border-transparent"}`}
                    >
                      {item.label}
                      {hasMenu && (
                        <i
                          aria-hidden="true"
                          className={`relative -top-[2px] ml-1.5 inline-block size-[6px] border-r-[1.5px] border-b-[1.5px] border-current opacity-50 transition-transform duration-300 ${
                            active === i ? "-top-[1px] -rotate-135" : "rotate-45"
                          }`}
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <a href={phoneHref} className="mr-2 hidden text-[15px] font-medium hover:text-muted md:inline">
              Call us
            </a>
            <Link href="/#contact" className="btn btn-primary hidden sm:inline-flex">
              Talk to Us
            </Link>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-line xl:hidden"
            >
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d={mobileOpen ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
              </svg>
            </button>
          </div>
        </div>

        {/* Desktop dropdown panel (one shared panel, content swaps per item) */}
        {group?.children && (
          <div
            id="nav-panel"
            className="absolute inset-x-0 top-full hidden pt-2 xl:block"
          >
            <div className="grid grid-cols-[1fr_2fr] gap-8 rounded-2xl border border-line bg-card p-8 shadow-[0_20px_60px_rgba(6,13,28,0.2)]">
              <div>
                <p className="eyebrow">{group.label}</p>
                {group.blurb && <p className="font-heading text-2xl leading-snug font-bold">{group.blurb}</p>}
                <Link href={group.href} onClick={() => setActive(null)} className="mt-4 inline-block font-semibold text-accent-text hover:underline">
                  View all →
                </Link>
              </div>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
                {group.children.map((child) => (
                  <li key={child.label}>
                    <Link
                      href={child.href}
                      onClick={() => setActive(null)}
                      className="block rounded-lg px-3 py-2.5 hover:bg-surface"
                    >
                      <span className="block font-semibold">{child.label}</span>
                      {child.text && <span className="block text-sm text-muted">{child.text}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Mobile and tablet menu: accordion */}
        {mobileOpen && (
          <nav
            id="mobile-menu"
            aria-label="Mobile"
            className="mt-2 max-h-[calc(100vh-5.5rem)] overflow-y-auto rounded-2xl border border-line bg-card shadow-[0_20px_60px_rgba(6,13,28,0.2)] xl:hidden"
          >
            <ul className="p-3">
              {navMenu.map((item, i) => (
                <li key={item.label} className="border-b border-line last:border-0">
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={expanded === i}
                        onClick={() => setExpanded(expanded === i ? null : i)}
                        className="flex w-full cursor-pointer items-center justify-between px-2 py-3 text-left font-semibold"
                      >
                        {item.label}
                        <i
                          aria-hidden="true"
                          className={`inline-block size-2 border-r-2 border-b-2 border-current transition-transform ${expanded === i ? "-rotate-135" : "rotate-45"}`}
                        />
                      </button>
                      {expanded === i && (
                        <ul className="pb-2 pl-2">
                          {item.children.map((child) => (
                            <li key={child.label}>
                              <Link href={child.href} onClick={closeAll} className="block px-2 py-2 text-muted hover:text-text">
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link href={item.href} onClick={closeAll} className="block px-2 py-3 font-semibold">
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-2 p-3 pt-0">
              <Link href="/#contact" onClick={closeAll} className="btn btn-primary">
                Talk to Us
              </Link>
              <a href={phoneHref} className="btn btn-outline">Call us</a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
