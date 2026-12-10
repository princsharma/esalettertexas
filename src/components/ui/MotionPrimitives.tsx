"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Scroll-triggered fade-rise reveal (PawCare + Hulio Care rhythm).
 * Checks both initial viewport position, IntersectionObserver, and scroll-past fallback
 * so elements jumped over via anchor links (#pricing, #faq) never remain hidden.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const showNow = () => setVisible(true);

    const isReachedOrPassed = () => el.getBoundingClientRect().top < window.innerHeight + 60;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      isReachedOrPassed()
    ) {
      const raf = requestAnimationFrame(showNow);
      return () => cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight + 60) {
            showNow();
            observer.disconnect();
            window.removeEventListener("scroll", onScroll);
            break;
          }
        }
      },
      { threshold: 0, rootMargin: "120px 0px 100px 0px" },
    );

    const onScroll = () => {
      if (isReachedOrPassed()) {
        showNow();
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };

    observer.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const stateClass = visible ? "reveal-visible" : "reveal-hidden";
  const style = delay > 0 ? { transitionDelay: `${delay}ms` } : undefined;
  const combined = `reveal-item ${stateClass} ${className}`.trim();

  if (as === "li") {
    return (
      <li ref={ref as React.RefObject<HTMLLIElement>} className={combined} style={style}>
        {children}
      </li>
    );
  }
  if (as === "section") {
    return (
      <section ref={ref as React.RefObject<HTMLElement>} className={combined} style={style}>
        {children}
      </section>
    );
  }
  if (as === "article") {
    return (
      <article ref={ref as React.RefObject<HTMLElement>} className={combined} style={style}>
        {children}
      </article>
    );
  }
  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className={combined} style={style}>
      {children}
    </div>
  );
}

/**
 * Smooth cubic-out stat counter on viewport entry (PawCare stat cards).
 */
export function CountUp({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState<string>(() =>
    value.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }),
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let started = false;

    const run = () => {
      if (started) return;
      started = true;
      const duration = 1000;
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - elapsed, 3);
        const current = value * eased;
        setDisplay(
          current.toLocaleString("en-US", {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          }),
        );
        if (elapsed < 1) {
          frame = requestAnimationFrame(tick);
        } else {
          setDisplay(
            value.toLocaleString("en-US", {
              minimumFractionDigits: decimals,
              maximumFractionDigits: decimals,
            }),
          );
        }
      };

      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            run();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [value, decimals]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
