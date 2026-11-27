"use client";

import { useEffect, useRef } from "react";

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: "up" | "left" | "right" | "none";
  delay?: number;
  as?: "div" | "article";
}

/**
 * Always-visible architectural container.
 * Never initializes content at opacity: 0 and never depends on IntersectionObserver
 * to become readable inside preview iframes or tall viewports.
 */
export function Reveal({
  children,
  className = "",
  as = "div",
}: RevealProps) {
  if (as === "article") {
    return (
      <article className={`opacity-100 ${className}`}>{children}</article>
    );
  }

  return <div className={`opacity-100 ${className}`}>{children}</div>;
}

interface HairlineRevealProps {
  orientation?: "horizontal" | "vertical";
  className?: string;
  delay?: number;
}

/**
 * Always-visible 1px architectural guide hairline.
 * Never hidden at opacity: 0 or scale(0) waiting on scroll observers.
 */
export function HairlineReveal({
  orientation = "horizontal",
  className = "",
}: HairlineRevealProps) {
  return (
    <div
      aria-hidden="true"
      data-hairline-axis={orientation}
      className={`opacity-100 ${className}`}
    />
  );
}

interface WatermarkRevealProps {
  children: React.ReactNode;
  className?: string;
  parallaxOffset?: number;
}

/**
 * Gentle GPU scroll-linked parallax for oversized faint background watermarks.
 * Uses passive scroll listener + rAF (zero React re-renders, never alters opacity).
 */
export function WatermarkReveal({
  children,
  className = "",
  parallaxOffset = 22,
}: WatermarkRevealProps) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const parent = el.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = Math.min(
        1,
        Math.max(0, (vh - rect.top) / (vh + rect.height))
      );
      const y = (progress - 0.5) * 2 * parallaxOffset;
      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [parallaxOffset]);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={`will-change-transform ${className}`}
    >
      {children}
    </span>
  );
}
