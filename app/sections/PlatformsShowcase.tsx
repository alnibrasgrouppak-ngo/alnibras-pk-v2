"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/components/I18nContext";
import {
  HairlineReveal,
  Reveal,
  WatermarkReveal,
} from "@/components/MotionPrimitives";

export default function PlatformsShowcase() {
  const { localizePath, t } = useI18n();

  return (
    <section
      id="platforms"
      className="relative scroll-mt-24 w-full py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#050D1A] border-b border-white/[0.08] overflow-x-clip overflow-y-hidden"
    >
      {/* Oversized Faint Watermark */}
      <WatermarkReveal
        parallaxOffset={24}
        className="pointer-events-none select-none absolute -top-4 start-4 sm:start-8 font-heading font-black uppercase text-[clamp(4.2rem,13vw,11.5rem)] leading-none tracking-[-0.04em] text-white/[0.035]"
      >
        {t("home.platforms.watermark", "PLATFORMS")}
      </WatermarkReveal>

      {/* Subtle Large Circular Atmospheric Graphic */}
      <div
        aria-hidden="true"
        className="cosmic-orb-drift pointer-events-none absolute end-[-140px] top-1/2 -translate-y-1/2 h-[540px] w-[540px] rounded-full border border-white/[0.06]"
        style={{
          background:
            "radial-gradient(circle, rgba(90, 155, 213, 0.12) 0%, rgba(224, 79, 95, 0.06) 45%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.24em] text-[#E8B84B] mb-3">
              {t("home.platforms.kicker", "03 · Active Workstreams")}
            </p>
            <h2 className="font-heading text-[clamp(1.85rem,6vw,3rem)] font-black uppercase tracking-[-0.02em] text-white leading-tight break-words">
              {t("home.platforms.title", "PLATFORMS & PILOTS")}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-300 max-w-md leading-relaxed">
            {t("home.platforms.sub")}
          </p>
        </Reveal>

        <HairlineReveal
          orientation="horizontal"
          delay={80}
          className="h-px w-full bg-white/[0.08] mb-10"
        />

        {/* Asymmetric Bento Collage Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4">
          {/* Card 1: Wide Feature — Al Nibras Finance & Academy */}
          <Reveal
            as="article"
            delay={0}
            className="sm:col-span-2 lg:col-span-7 group relative min-h-[320px] sm:min-h-[380px] border border-white/[0.1] hover:border-[#E8B84B]/60 bg-[#0C1B30] overflow-hidden flex flex-col justify-end transition-[transform,border-color] duration-300 ease-out hover:-translate-y-1"
          >
            <Image
              src="/finance-mockup.png"
              alt={t("home.platforms.p1Title")}
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover opacity-55 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050D1A] via-[#050D1A]/65 to-transparent" />
            <div className="relative z-10 p-5 sm:p-9 space-y-3">
              <p className="font-heading text-[10px] font-bold uppercase tracking-[0.22em] text-[#E8B84B]">
                {t("home.platforms.p1Kicker")}
              </p>
              <h3 className="font-heading text-xl sm:text-3xl font-black uppercase tracking-tight text-white break-words">
                {t("home.platforms.p1Title")}
              </h3>
              <p className="text-sm text-slate-300 max-w-xl leading-relaxed">
                {t("home.platforms.p1Desc")}
              </p>
              <Link
                href={localizePath("/finance/")}
                className="inline-flex min-h-[44px] items-center gap-2 font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#5A9BD5] hover:text-white transition-colors"
              >
                <span>{t("home.platforms.p1Cta")}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          {/* Card 2: ANG AI Edu */}
          <Reveal
            as="article"
            delay={70}
            className="lg:col-span-5 group relative min-h-[320px] sm:min-h-[380px] border border-white/[0.1] hover:border-[#5A9BD5]/60 bg-[#0C1B30] overflow-hidden flex flex-col justify-end transition-[transform,border-color] duration-300 ease-out hover:-translate-y-1"
          >
            <Image
              src="/technology-operators.png"
              alt={t("home.platforms.p2Title")}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 42vw"
              className="object-cover opacity-50 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050D1A] via-[#050D1A]/70 to-transparent" />
            <div className="relative z-10 p-5 sm:p-8 space-y-3">
              <p className="font-heading text-[10px] font-bold uppercase tracking-[0.22em] text-[#5A9BD5]">
                {t("home.platforms.p2Kicker")}
              </p>
              <h3 className="font-heading text-xl sm:text-2xl font-black uppercase tracking-tight text-white break-words">
                {t("home.platforms.p2Title")}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {t("home.platforms.p2Desc")}
              </p>
              <Link
                href={localizePath("/skills/")}
                className="inline-flex min-h-[44px] items-center gap-2 font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#5A9BD5] hover:text-white transition-colors"
              >
                <span>{t("home.platforms.p2Cta")}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          {/* Card 3: 11-Point Educational Manifesto */}
          <Reveal
            as="article"
            delay={110}
            className="lg:col-span-4 group relative min-h-[280px] sm:min-h-[290px] border border-white/[0.1] hover:border-[#E8B84B]/60 bg-[#0C1B30]/90 p-5 sm:p-8 flex flex-col justify-between overflow-hidden transition-[transform,border-color] duration-300 ease-out hover:-translate-y-1"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -end-4 -top-6 font-heading text-[9rem] font-black leading-none text-white/[0.04] transition-transform duration-500 ease-out group-hover:scale-[1.06]"
            >
              11
            </div>
            <div className="relative z-10 space-y-3">
              <p className="font-heading text-[10px] font-bold uppercase tracking-[0.22em] text-[#E04F5F]">
                {t("home.platforms.p3Kicker")}
              </p>
              <h3 className="font-heading text-xl font-black uppercase tracking-tight text-white leading-snug break-words">
                {t("home.platforms.p3Title")}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {t("home.platforms.p3Desc")}
              </p>
            </div>
            <Link
              href={localizePath("/about/#educational-framework")}
              className="relative z-10 inline-flex min-h-[44px] items-center gap-2 pt-2 font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#E8B84B] hover:text-white transition-colors"
            >
              <span>{t("home.platforms.p3Cta")}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </Reveal>

          {/* Card 4: Mustafai School Pilot */}
          <Reveal
            as="article"
            delay={150}
            className="lg:col-span-5 group relative min-h-[280px] sm:min-h-[290px] border border-white/[0.1] hover:border-[#5A9BD5]/60 bg-[#0C1B30] overflow-hidden flex flex-col justify-end transition-[transform,border-color] duration-300 ease-out hover:-translate-y-1"
          >
            <Image
              src="/education-team.png"
              alt={t("home.platforms.p4Title")}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 42vw"
              className="object-cover opacity-50 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050D1A] via-[#050D1A]/70 to-transparent" />
            <div className="relative z-10 p-5 sm:p-8 space-y-2.5">
              <p className="font-heading text-[10px] font-bold uppercase tracking-[0.22em] text-[#E8B84B]">
                {t("home.platforms.p4Kicker")}
              </p>
              <h3 className="font-heading text-xl font-black uppercase tracking-tight text-white break-words">
                {t("home.platforms.p4Title")}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {t("home.platforms.p4Desc")}
              </p>
            </div>
          </Reveal>

          {/* Card 5: Architectural Grid Tile with Sharp Rectangular CTA */}
          <Reveal
            delay={190}
            className="sm:col-span-2 lg:col-span-3 min-h-[250px] sm:min-h-[290px] border border-white/[0.1] hover:border-[#5A9BD5]/55 bg-[#091628] cosmic-grid-bg p-6 sm:p-7 flex flex-col items-center justify-center text-center gap-4 sm:gap-5 transition-[transform,border-color] duration-300 ease-out hover:-translate-y-1"
          >
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-slate-300">
              {t("home.platforms.p5Kicker")}
            </p>
            <Link
              href={localizePath("/verticals/")}
              className="cosmic-cta inline-flex min-h-[48px] items-center justify-center gap-2 px-7 py-3.5 text-xs w-full sm:w-auto"
            >
              <span>{t("home.platforms.p5Cta")}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={localizePath("/sitemap/")}
              className="inline-flex min-h-[44px] items-center px-3 font-heading text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 hover:text-[#E8B84B] transition-colors"
            >
              {t("home.platforms.p5Map")}
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
