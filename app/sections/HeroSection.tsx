"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useI18n } from "@/components/I18nContext";

export default function HeroSection() {
  const { locale, localizePath, t } = useI18n();

  return (
    <section
      id="home"
      className="relative w-full min-h-[88vh] min-h-[calc(100svh-4rem)] flex flex-col justify-between cosmic-nebula-hero border-b border-white/[0.08] overflow-x-clip overflow-y-hidden"
    >
      {/* Subtle 1px Architectural Hairline Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 cosmic-grid-bg opacity-65"
      />
      <div
        aria-hidden="true"
        className="cosmic-draw-y pointer-events-none absolute inset-y-0 start-1/2 w-px bg-white/[0.06]"
      />
      <div
        aria-hidden="true"
        style={{ animationDelay: "120ms" }}
        className="cosmic-draw-x pointer-events-none absolute inset-x-0 top-1/2 h-px bg-white/[0.05]"
      />

      {/* Atmospheric Circular Planetary Backdrop & Concentric Orbital Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute start-1/2 top-[44%] -translate-x-1/2 rtl:translate-x-1/2 -translate-y-1/2"
      >
        <div className="relative h-[280px] w-[280px] sm:h-[520px] sm:w-[520px] lg:h-[640px] lg:w-[640px]">
          <div className="cosmic-ring-slow absolute inset-0 rounded-full border border-white/[0.07]">
            <span className="absolute -top-1 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 h-1.5 w-1.5 rounded-full bg-[#5A9BD5]/70" />
          </div>
          <div className="absolute inset-10 sm:inset-14 rounded-full border border-white/[0.06]" />
          <div
            className="cosmic-orb-drift absolute inset-16 sm:inset-24 rounded-full"
            style={{
              background:
                "radial-gradient(circle at 38% 32%, rgba(90, 155, 213, 0.24) 0%, rgba(12, 27, 48, 0.84) 52%, rgba(5, 13, 26, 0.96) 100%)",
              boxShadow:
                "inset 0 0 60px rgba(232, 184, 75, 0.09), 0 0 110px rgba(22, 68, 118, 0.38)",
            }}
          />
        </div>
      </div>

      {/* Centered Editorial Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 pb-8 sm:pb-10 flex flex-col items-center text-center my-auto">
        <div className="flex flex-col items-center w-full">
          {/* Pure Circular Metallic Emblem with Unclipped Atmospheric Glow */}
          <div
            style={{ animationDelay: "0ms" }}
            className="cosmic-enter mb-6 sm:mb-7 drop-shadow-[0_0_28px_rgba(232,184,75,0.28)]"
          >
            <div className="relative aspect-square w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden [clip-path:circle(50%_at_50%_50%)]">
              <Image
                src="/al-nibras-logo.png"
                alt={
                  locale === "ur"
                    ? "النبراس گروپ — دائرہ نما لوگو"
                    : "Al Nibras Group — Circular Emblem Logo"
                }
                fill
                sizes="(max-width: 640px) 144px, 176px"
                className="object-cover object-center scale-[1.03]"
                referrerPolicy="no-referrer"
                priority
              />
            </div>
          </div>

          {/* Bold Stacked Uppercase Geometric Headline */}
          <h1
            style={{ animationDelay: "80ms" }}
            className="cosmic-enter font-heading text-[clamp(1.9rem,6.8vw,4.5rem)] font-black uppercase tracking-[-0.025em] text-white leading-[1.02] sm:leading-[0.98] max-w-4xl mb-4 sm:mb-5 break-words"
          >
            {locale === "ur" ? (
              <>
                {t("home.heroLine1", "پاکستان کا منظم")}{" "}
                <span className="text-[#E8B84B]">
                  {t("home.heroAccent", "تعلیمی اور عملی")}
                </span>{" "}
                {t("home.heroLine2", "ایکوسسٹم")}
              </>
            ) : (
              <>
                {t("home.heroLine1", "BUILDING PAKISTAN'S")}
                <br />
                <span className="text-[#E8B84B]">
                  {t("home.heroAccent", "LEARNING")}
                </span>{" "}
                {t("home.heroLine2", "ECOSYSTEM")}
              </>
            )}
          </h1>

          {/* Concise Subtitle */}
          <p
            style={{ animationDelay: "120ms" }}
            className="cosmic-enter font-heading text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-slate-300 max-w-2xl leading-relaxed mb-7 sm:mb-9"
          >
            {t(
              "home.heroSub",
              "SCHOOL COLLABORATION · FAMILY FINANCIAL LEARNING · DIGITAL ENTERPRISE"
            )}
          </p>

          {/* Sharp Rectangular Sky-Blue Primary CTA */}
          <div
            style={{ animationDelay: "160ms" }}
            className="cosmic-enter flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto max-w-xs sm:max-w-none"
          >
            <Link
              href={localizePath("/#contact")}
              className="cosmic-cta inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 px-7 sm:px-8 py-3.5 text-xs whitespace-nowrap transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span>{t("home.ctaJoin", "Join The Pilot")}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
            <Link
              href={localizePath("/#ecosystem")}
              className="cosmic-btn-outline inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 px-6 sm:px-7 py-3.5 text-xs whitespace-nowrap transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span>{t("home.ctaExplore", "Explore Ecosystem")}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Animated Vertical Center Guide Line & Gently Pulsing Scroll Indicator */}
      <div className="relative z-10 flex flex-col items-center pb-6 sm:pb-8 pt-2 sm:pt-4">
        <div
          aria-hidden="true"
          style={{ animationDelay: "180ms" }}
          className="cosmic-draw-y h-10 sm:h-14 w-px bg-gradient-to-b from-white/35 via-[#5A9BD5]/75 to-transparent mb-2 sm:mb-3"
        />
        <div style={{ animationDelay: "220ms" }} className="cosmic-enter">
          <Link
            href={localizePath("/#ecosystem")}
            className="group inline-flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-1.5 px-3 text-[10px] font-heading font-bold uppercase tracking-[0.24em] text-slate-400 hover:text-white transition-colors"
          >
            <span>{t("home.scroll", "Scroll")}</span>
            <ArrowDown
              className="cosmic-scroll-pulse h-3.5 w-3.5 text-[#5A9BD5]"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
