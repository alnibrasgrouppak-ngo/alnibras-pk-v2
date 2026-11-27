"use client";

import { useEffect, useRef, useState } from "react";

interface StatCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  seoFallback?: string;
}

export default function StatCounter({
  value,
  prefix = "",
  suffix = "",
  duration = 1.2,
  seoFallback,
}: StatCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;

    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      return;
    }

    let rafId = 0;
    let started = false;

    const runAnimation = () => {
      if (started) return;
      started = true;
      const ms = Math.min(duration, 1.4) * 1000;
      const start = performance.now();

      const tick = (now: number) => {
        const progress = Math.min((now - start) / ms, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(Math.round(value * eased));
        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick);
        }
      };

      rafId = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            runAnimation();
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.1 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [value, duration]);

  return (
    <span
      ref={ref}
      className="font-heading font-bold text-4xl sm:text-5xl tracking-tight text-white tabular-nums select-none"
    >
      <span aria-hidden="true">
        {prefix}
        {displayValue}
        {suffix && <span className="text-[#E8B84B]">{suffix}</span>}
      </span>

      <span className="sr-only">
        {prefix}
        {value}
        {suffix}
      </span>

      {seoFallback && <span className="sr-only">{seoFallback}</span>}
    </span>
  );
}
