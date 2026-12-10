"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const R = 22;
const CIRC = 2 * Math.PI * R;

// Floating "back to top" bubble. Hidden while the visitor is still in the first two sections
// of the page; fades in after that, with a ring that fills as they scroll down.
export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const y = window.scrollY;
      // Show once the third section of <main> is about halfway into view.
      const third = document.querySelectorAll<HTMLElement>("main > section")[2];
      const threshold = third ? third.offsetTop - window.innerHeight / 2 : window.innerHeight;
      setVisible(y > Math.max(threshold, 200));
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(y / max, 1) : 0);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  function toTop() {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
  }

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`group fixed right-4 bottom-4 z-50 grid size-14 cursor-pointer place-items-center rounded-full border border-white/30 bg-gradient-to-br from-[#01dcfe] via-[#2b9fe0] to-[#2b59c3] text-white shadow-[0_12px_40px_rgba(43,89,195,0.55)] transition-all duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] hover:-translate-y-1 hover:from-[#2b59c3] hover:via-[#2b9fe0] hover:to-[#01dcfe] hover:shadow-[0_16px_50px_rgba(1,220,254,0.6)] sm:right-6 sm:bottom-6 ${
        visible ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-6 scale-75 opacity-0"
      }`}
    >
      <svg viewBox="0 0 52 52" className="absolute inset-0 size-full -rotate-90" aria-hidden="true">
        <circle cx="26" cy="26" r={R} fill="none" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="3" />
        <circle
          cx="26" cy="26" r={R} fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round"
          strokeDasharray={CIRC} strokeDashoffset={CIRC * (1 - progress)}
        />
      </svg>
      <svg viewBox="0 0 24 24" className="relative size-5 transition-transform duration-300 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
