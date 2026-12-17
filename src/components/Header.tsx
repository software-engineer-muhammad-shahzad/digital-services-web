"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { emailHref, navMenu, phoneHref } from "@/lib/site";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState<number | null>(null); // desktop dropdown
  const [expanded, setExpanded] = useState<number | null>(null); // mobile accordion
  const [scrolled, setScrolled] = useState(false); // bar shrinks and blurs
  const [hidden, setHidden] = useState(false); // bar slides away while scrolling down
  const wrap = useRef<HTMLDivElement>(null);
  const lastY = useRef(0);
  const pathname = usePathname();
  const isCurrent = (href: string) => {
    const base = href.split("#")[0];
    return pathname === base || pathname.startsWith(`${base}/`);
  };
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

  // Shrink after a little scroll; hide on the way down, show on the way up.
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        setHidden(y > 240 && y > lastY.current + 4);
        if (y < lastY.current - 4 || y <= 240) setHidden(false);
        lastY.current = y;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  function closeAll() {
    setActive(null);
    setMobileOpen(false);
  }

  // Never hide the bar while a menu is open.
  const slideAway = hidden && active === null && !mobileOpen;

  return (
    <>
      <div className="scroll-progress sheen-line pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px]" aria-hidden="true" />
      <header
        className={`header-in sticky top-0 z-40 h-0 px-3 pt-2 transition-transform duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] xl:pt-3 ${
          slideAway ? "-translate-y-[130%]" : "translate-y-0"
        }`}
      >
        <div
          ref={wrap}
          className="relative mx-auto w-full max-w-[1180px]"
          onMouseLeave={() => setActive(null)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setActive(null);
          }}
        >
          {/* Floating bar */}
          <div
            className={`flex items-center gap-4 rounded-full border pr-2 pl-5 transition-all duration-500 xl:pr-3 xl:pl-8 ${
              scrolled
                ? "h-14 border-line/70 bg-card/80 shadow-[0_14px_50px_rgba(6,13,28,0.28)] backdrop-blur-xl xl:h-[64px]"
                : "h-16 border-line bg-card shadow-[0_10px_40px_rgba(6,13,28,0.15)] xl:h-[76px]"
            }`}
          >
            <Logo />

            {/* Desktop menu */}
            <nav aria-label="Primary" className="hidden flex-1 justify-center xl:flex">
              <ul className="flex items-center gap-1 rounded-full border border-line/70 bg-surface/60 p-1">
                {navMenu.map((item, i) => {
                  const hasMenu = !!item.children;
                  const current = isCurrent(item.href);
                  const lit = active === i || current;
                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        aria-current={current ? "page" : undefined}
                        aria-haspopup={hasMenu || undefined}
                        aria-expanded={hasMenu ? active === i : undefined}
                        onMouseEnter={() => setActive(hasMenu ? i : null)}
                        onFocus={() => setActive(hasMenu ? i : null)}
                        onKeyDown={(event) => {
                          if (hasMenu && event.key === "ArrowDown") {
                            event.preventDefault();
                            setActive(i);
                            requestAnimationFrame(() => wrap.current?.querySelector<HTMLAnchorElement>("#nav-panel a")?.focus());
                          }
                        }}
                        onClick={() => setActive(null)}
                        className={`group relative flex h-10 items-center rounded-full px-4 text-[15px] leading-none font-medium whitespace-nowrap transition-all duration-300 ${
                          current ? "bg-accent text-on-accent shadow-[0_4px_14px_rgba(1,220,254,0.35)]" : lit ? "bg-card text-text shadow-sm" : "text-muted hover:bg-card hover:text-text"
                        }`}
                      >
                        {item.label}
                        {hasMenu && (
                          <i
                            aria-hidden="true"
                            className={`relative ml-1.5 inline-block size-[6px] border-r-[1.5px] border-b-[1.5px] border-current opacity-50 transition-transform duration-300 ${
                              active === i ? "-top-[1px] -rotate-135" : "-top-[2px] rotate-45"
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
              <a href={phoneHref} className="link-slide mr-2 hidden text-[15px] font-medium md:inline">
                Call us
              </a>
              <a href={emailHref} className="btn btn-primary group hidden gap-2 overflow-hidden rounded-full sm:inline-flex">
                Talk to Us
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
              </a>
              <ThemeToggle />
              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-line transition-colors hover:border-accent xl:hidden"
              >
                <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d={mobileOpen ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
                </svg>
              </button>
            </div>
          </div>

          {/* Desktop dropdown panel: one shared panel, content swaps per item (keyed so it re-animates) */}
          {group?.children && (
            <div id="nav-panel" className="absolute inset-x-0 top-full hidden pt-2 xl:block">
              <div
                key={group.label}
                className="panel-in grid max-h-[calc(100dvh-7rem)] grid-cols-[1fr_2fr] gap-8 overflow-y-auto rounded-3xl border border-line bg-card/95 p-8 shadow-[0_30px_80px_rgba(6,13,28,0.35)] backdrop-blur-xl before:pointer-events-none before:absolute before:inset-x-10 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-accent before:to-transparent relative"
              >
                <div>
                  <p className="eyebrow">{group.label}</p>
                  {group.blurb && <p className="font-heading text-2xl leading-snug font-bold">{group.blurb}</p>}
                  <Link href={group.href} onClick={() => setActive(null)} className="group mt-5 inline-flex items-center gap-1 font-semibold text-accent-text">
                    View all
                    <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
                  </Link>
                </div>
                <ul className="grid grid-cols-2 gap-3">
                  {group.children.map((child, n) => (
                    <li key={child.label} className="item-in" style={{ animationDelay: `${n * 40}ms` }}>
                      <Link
                        href={child.href}
                        onClick={() => setActive(null)}
                        className="group flex items-start gap-3 rounded-2xl border border-transparent p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-line hover:bg-surface hover:shadow-md"
                      >
                        <span aria-hidden="true" className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl bg-accent/15 text-sm font-bold text-accent-text transition-colors duration-200 group-hover:bg-accent group-hover:text-on-accent">{String(n + 1).padStart(2, "0")}</span>
                        <span>
                          <span className="block font-semibold">{child.label}</span>
                          {child.text && <span className="block text-sm text-muted">{child.text}</span>}
                        </span>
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
              className="panel-in mt-2 max-h-[calc(100vh-5.5rem)] overflow-y-auto rounded-3xl border border-line bg-card shadow-[0_20px_60px_rgba(6,13,28,0.2)] xl:hidden"
            >
              <ul className="p-3">
                {navMenu.map((item, i) => (
                  <li key={item.label} className="item-in border-b border-line last:border-0" style={{ animationDelay: `${i * 45}ms` }}>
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
                            <li>
                              <Link href={item.href} onClick={closeAll} className="block px-2 py-2 font-semibold text-accent-text">
                                View all {item.label.toLowerCase()}
                              </Link>
                            </li>
                            {item.children.map((child, n) => (
                              <li key={child.label} className="item-in" style={{ animationDelay: `${n * 35}ms` }}>
                                <Link href={child.href} onClick={closeAll} className="block px-2 py-2 text-muted transition-transform hover:translate-x-1 hover:text-text">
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
                <a href={emailHref} onClick={closeAll} className="btn btn-primary">Talk to Us</a>
                <a href={phoneHref} className="btn btn-outline">Call us</a>
              </div>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
