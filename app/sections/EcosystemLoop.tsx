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

const loopStages = [
  { num: "01", titleKey: "home.flow.s1.title", descKey: "home.flow.s1.desc" },
  { num: "02", titleKey: "home.flow.s2.title", descKey: "home.flow.s2.desc" },
  { num: "03", titleKey: "home.flow.s3.title", descKey: "home.flow.s3.desc" },
  { num: "04", titleKey: "home.flow.s4.title", descKey: "home.flow.s4.desc" },
];

export default function EcosystemLoop() {
  const { localizePath, t } = useI18n();

  return (
    <section
      id="ecosystem"
      className="relative scroll-mt-24 w-full py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#050D1A] border-b border-white/[0.08] overflow-x-clip overflow-y-hidden"
    >
      {/* Oversized Low-Opacity Background Watermark */}
      <WatermarkReveal
        parallaxOffset={22}
        className="pointer-events-none select-none absolute -top-6 start-4 sm:start-10 font-heading font-black uppercase text-[clamp(5.5rem,16vw,13rem)] leading-none tracking-[-0.04em] text-white/[0.035]"
      >
        {t("home.ecoWatermark", "ABOUT")}
      </WatermarkReveal>

      {/* Architectural Hairline Guides */}
      <HairlineReveal
        orientation="vertical"
        delay={50}
        className="pointer-events-none absolute inset-y-0 start-[22%] w-px bg-white/[0.05] hidden lg:block"
      />
      <HairlineReveal
        orientation="vertical"
        delay={140}
        className="pointer-events-none absolute inset-y-0 end-[22%] w-px bg-white/[0.05] hidden lg:block"
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
        preserveAspectRatio="none"
        viewBox="0 0 1440 800"
      >
        <line
          x1="0"
          y1="780"
          x2="1440"
          y2="120"
          stroke="#FFFFFF"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* 3-Column Editorial Composition — Zero Overlap Over Poster */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-10 items-center">
          {/* Layer 1 (Start): Bold Stacked Uppercase "WHO ARE WE" */}
          <Reveal direction="left" className="lg:col-span-3 z-20">
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.22em] text-[#E8B84B] mb-4">
              {t("home.ecoKicker", "01 · Identity & Mission")}
            </p>
            <h2 className="font-heading text-[clamp(2.6rem,11vw,4.5rem)] font-black uppercase tracking-[-0.03em] text-white leading-[0.94] break-words">
              {t("home.ecoBig1", "WHO")}
              <br />
              {t("home.ecoBig2", "ARE")}
              <br />
              <span className="text-[#E8B84B]">{t("home.ecoBig3", "WE")}</span>
            </h2>
            <HairlineReveal
              orientation="horizontal"
              delay={180}
              className="mt-6 h-[2px] w-16 bg-gradient-to-r from-[#E04F5F] via-[#E8B84B] to-[#5A9BD5]"
            />
          </Reveal>

          {/* Layer 2 (Center): 3:4 Portrait Al-Nibras Group Poster Card */}
          <Reveal direction="up" delay={90} className="lg:col-span-5 z-10">
            <div className="group w-full max-w-[440px] mx-auto rounded-xl overflow-hidden border border-white/10 hover:border-[#E8B84B]/50 bg-[#0C1B30]/80 shadow-[0_0_45px_rgba(5,13,26,0.65)] transition-[transform,border-color] duration-300 ease-out hover:-translate-y-1">
              {/* Thin Dark Header Strip Above Image */}
              <div className="px-4 py-2.5 border-b border-white/10 bg-[#050D1A]/75 flex items-center justify-between gap-2 text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-white/90">
                <span>{t("home.ecoCardLoc", "LAHORE · PK")}</span>
                <span className="text-[#E8B84B]">
                  {t("home.ecoCardBadge", "PILOT ECOSYSTEM")}
                </span>
              </div>

              {/* Uncropped 3:4 Portrait Poster Image — Zero Overlay */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#050D1A]">
                <Image
                  fill
                  src="/al-nibras-about-poster.jpg"
                  alt="Al Nibras Group — Empowering Tomorrow's Entrepreneurs"
                  sizes="(max-width: 640px) 100vw, 440px"
                  className="object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Clean Dark Footer Strip Below Image */}
              <div className="px-4 py-3 border-t border-white/10 bg-[#050D1A]/85 space-y-1.5 text-start">
                <p className="font-heading text-xs font-extrabold uppercase tracking-[0.18em] text-[#E8B84B]">
                  {t("home.ecoCardTitle", "Closed-Loop Architecture")}
                </p>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                  {t("home.ecoCardDesc")}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Layer 3 (End): Horizontal Callout Hairline + Mission Copy + Sharp CTA + Micro-Callout */}
          <Reveal
            direction="right"
            delay={160}
            className="lg:col-span-4 z-20 space-y-6"
          >
            <div className="hidden lg:flex items-center mb-2">
              <HairlineReveal
                orientation="horizontal"
                delay={240}
                className="h-px w-14 bg-[#E8B84B]"
              />
              <div className="h-1.5 w-1.5 bg-[#E8B84B]" />
            </div>

            <h3 className="font-heading text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-white leading-snug">
              {t("home.ecoTitle")}
            </h3>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {t("home.ecoBody")}
            </p>

            <div>
              <Link
                href={localizePath("/about/")}
                className="cosmic-cta inline-flex min-h-[44px] items-center justify-center gap-2.5 px-7 py-3.5 text-xs transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span>{t("home.ecoCta", "Read Our Story")}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Clean Micro-Callout Block Underneath */}
            <div className="cosmic-surface p-5 space-y-2 border-s-2 border-s-[#E8B84B]">
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-[#E8B84B]">
                {t("home.ecoPrincipleLabel", "Decision Principle")}
              </p>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {t("home.ecoPrincipleText")}
              </p>
            </div>
          </Reveal>
        </div>

        {/* 4-Stage Closed-Loop Strip Beneath Asymmetric Hero */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.08] border border-white/[0.08]">
          {loopStages.map((stage, idx) => (
            <Reveal
              key={stage.num}
              delay={idx * 60}
              className="bg-[#091628]/90 hover:bg-[#0C1B30] transition-colors duration-200 p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-xs font-bold text-[#5A9BD5] tabular-nums">
                  {t("home.ecoStagePrefix", "STAGE")}{" "}
                  <span dir="ltr">{stage.num}</span>
                </span>
                <h4 className="font-heading text-sm font-extrabold uppercase tracking-[0.06em] text-white mt-3 mb-2">
                  {t(stage.titleKey)}
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {t(stage.descKey)}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
