"use client";

import { ReactNode, useEffect, useRef } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  /** Seconds. Capped so sibling cards never stagger far enough apart to leave
   *  a row half-empty while the reader is looking at it. */
  delay?: number;
}

const MAX_DELAY_S = 0.12;

/**
 * A quiet reveal for content below the fold: a short fade with a small rise
 * the first time it scrolls into view.
 *
 * Everything renders visible by default (server HTML, link previews, search
 * snapshots, reduced-motion users). Only after hydration, and only for
 * elements that start below the viewport, is the element hidden and then
 * revealed by an IntersectionObserver. Content already on screen at load is
 * never touched, so the first paint is always the page at rest.
 */
export default function AnimatedSection({
  children,
  className = "",
  delay = 0,
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    el.style.opacity = "0";
    el.style.transform = "translateY(12px)";

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        const wait = Math.min(delay, MAX_DELAY_S);
        el.style.transition = `opacity 0.35s ease-out ${wait}s, transform 0.35s ease-out ${wait}s`;
        el.style.opacity = "1";
        el.style.transform = "none";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
