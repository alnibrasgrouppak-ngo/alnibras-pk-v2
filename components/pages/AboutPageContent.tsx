"use client";

import Image from "next/image";
import { Quote } from "lucide-react";
import ManifestoMatrix from "@/components/ManifestoMatrix";
import DirectAnswerBlock from "@/components/DirectAnswerBlock";
import { useI18n } from "@/components/I18nContext";
import {
  Reveal,
  HairlineReveal,
  WatermarkReveal,
} from "@/components/MotionPrimitives";

export default function AboutPageContent() {
  const { t, locale } = useI18n();

  const stages = [
    {
      stage: t("about.milestones.m1.year", "Stage 01"),
      title: t("about.milestones.m1.title", "Blueprint Architecture"),
      description: t(
        "about.milestones.m1.desc",
        "Faizan Gillani conceptualized a closed-loop education and enterprise model designed to reduce long-term reliance on short-term charity cycles."
      ),
    },
    {
      stage: t("about.milestones.m2.year", "Stage 02"),
      title: t("about.milestones.m2.title", "Mustafai School Collaboration"),
      description: t(
        "about.milestones.m2.desc",
        "Structured foundational primary learning and early digital literacy orientation through consent-based school collaboration in Lahore."
      ),
    },
    {
      stage: t("about.milestones.m3.year", "Stage 03"),
      title: t(
        "about.milestones.m3.title",
        "Al Nibras Finance & Academy Pilot"
      ),
      description: t(
        "about.milestones.m3.desc",
        "Built a bilingual English and Urdu family financial literacy pilot featuring a parent-supervised simulated learning ledger with zero real-money custody."
      ),
    },
    {
      stage: t("about.milestones.m4.year", "Stage 04"),
      title: t("about.milestones.m4.title", "ANG AI Edu & Student Operators"),
      description: t(
        "about.milestones.m4.desc",
        "Developing a separate digital skills LMS track and mentored technical workflows where learners practice real web engineering and automation."
      ),
    },
  ];

  return (
    <div className="min-h-screen min-h-[100svh] w-full bg-[#050D1A] text-white overflow-x-clip">
      {/* Dark Cosmic Editorial Hero Header */}
      <section className="relative w-full overflow-x-clip overflow-y-hidden pt-24 pb-16 sm:pt-28 sm:pb-24 px-4 sm:px-6 lg:px-8 border-b border-white/[0.08] cosmic-nebula-hero cosmic-grid-bg">
        {/* Oversized Faint Watermark */}
        <WatermarkReveal
          parallaxOffset={22}
          className="pointer-events-none select-none absolute -top-4 end-4 lg:end-12 font-heading text-[6.5rem] sm:text-[10rem] lg:text-[14rem] font-black uppercase tracking-[0.08em] leading-none text-white/[0.035]"
        >
          {t("about.watermark", "ABOUT")}
        </WatermarkReveal>

        {/* Architectural vertical guide line */}
        <HairlineReveal
          orientation="vertical"
          delay={50}
          className="pointer-events-none absolute inset-y-0 start-1/2 hidden w-px -translate-x-1/2 rtl:translate-x-1/2 bg-white/[0.05] lg:block"
        />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="max-w-3xl relative ps-5 cosmic-enter">
            <HairlineReveal
              orientation="vertical"
              delay={120}
              className="cosmic-accent-rail absolute start-0 top-1 bottom-1 w-[3px]"
            />
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.26em] text-[#E8B84B] mb-3">
              {t("about.kicker", "About Al Nibras Group")}
            </p>
            <h1 className="font-heading text-[clamp(2rem,6.5vw,3.75rem)] font-black uppercase tracking-tight text-white leading-[1.06] mb-5 break-words">
              {t("about.heroTitle", "Our DNA & Vision")}
            </h1>
            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-2xl">
              {t(
                "about.heroSub",
                "Building practical, transparent systems that connect foundational learning with family financial literacy and real digital skills."
              )}
            </p>
          </div>
        </div>
      </section>

      {/* AEO Direct Answer & Governance Summary */}
      <DirectAnswerBlock page="about" />

      {/* Founder Story Section */}
      <section className="relative w-full overflow-x-clip overflow-y-hidden py-16 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#091628] border-b border-white/[0.08]">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Portrait Architectural Frame */}
          <Reveal direction="up" className="lg:col-span-5">
            <div className="cosmic-surface w-full max-w-[400px] mx-auto lg:mx-0 overflow-hidden relative">
              <span
                aria-hidden="true"
                className="block h-[3px] w-full bg-gradient-to-r from-[#E04F5F] via-[#E8B84B] to-[#5A9BD5]"
              />
              <div className="relative aspect-[4/5] w-full max-w-[400px] mx-auto overflow-hidden bg-[#050D1A]">
                <Image
                  fill
                  src="/founder.jpg"
                  alt="Faizan Gillani — Founder, Al Nibras Group"
                  sizes="(max-width: 640px) 100vw, 400px"
                  className="object-cover object-top"
                  referrerPolicy="no-referrer"
                  priority
                />
              </div>
              <div className="px-5 sm:px-6 py-4 border-t border-white/10 bg-[#0C1B30]/90 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-heading text-base font-extrabold uppercase tracking-wide text-white">
                    {t("about.founderName", "Faizan Gillani")}
                  </p>
                  <p className="text-xs text-[#CBD5E1]">
                    {t("about.founderRole", "Founder · Al Nibras Group")}
                  </p>
                </div>
                <span className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#E8B84B] shrink-0">
                  {t("about.founderCity", "Lahore, PK")}
                </span>
              </div>
            </div>
          </Reveal>

          {/* Narrative Copy */}
          <Reveal direction="up" delay={80} className="lg:col-span-7 space-y-6">
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.26em] text-[#5A9BD5]">
              {t("about.originKicker", "Origin & Conviction")}
            </p>
            <h2 className="font-heading text-[clamp(1.75rem,5vw,2.5rem)] font-black uppercase tracking-tight text-white break-words">
              {t("about.storyTitle", "The Founder's Story")}
            </h2>
            <p className="text-base text-[#CBD5E1] leading-relaxed">
              {t(
                "about.storyP1",
                "Faizan Gillani initiated Al Nibras Group in Lahore with a clear conviction: short-term aid cycles alone do not build lasting financial readiness or practical digital skills for youth in Pakistan."
              )}
            </p>
            <p className="text-base text-[#CBD5E1] leading-relaxed">
              {t(
                "about.storyP2",
                "By connecting primary schooling collaboration, a parent-supervised family financial literacy pilot, and mentored student technology tracks, Al Nibras Group is building a grounded, testable pathway from learning to capability."
              )}
            </p>

            {/* Grounded Institutional Facts */}
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-white/[0.08]">
              <div>
                <p className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-1.5">
                  {t("about.factLocLabel", "Location")}
                </p>
                <p className="text-sm font-semibold text-white">
                  {t("about.factLocVal", "Lahore, Punjab")}
                </p>
              </div>
              <div>
                <p className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-1.5">
                  {t("about.factStageLabel", "Current Stage")}
                </p>
                <p className="text-sm font-semibold text-[#E8B84B]">
                  {t("about.factStageVal", "2026 Pilot Phase")}
                </p>
              </div>
              <div>
                <p className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-1.5">
                  {t("about.factLangLabel", "Languages")}
                </p>
                <p className="text-sm font-semibold text-white">
                  {t("about.factLangVal", "English & Urdu")}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Development Stages Architectural Grid */}
      <section className="relative w-full overflow-x-clip overflow-y-hidden py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#050D1A] cosmic-grid-bg border-b border-white/[0.08]">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl mb-12 sm:mb-14">
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.26em] text-[#E8B84B] mb-3">
              {t("about.roadmapKicker", "Development Roadmap")}
            </p>
            <h2 className="font-heading text-[clamp(1.75rem,5vw,3rem)] font-black uppercase tracking-tight text-white mb-4 break-words">
              {t("about.timelineTitle", "Ecosystem Development Stages")}
            </h2>
            <p className="text-base text-[#CBD5E1] leading-relaxed">
              {t(
                "about.timelineSub",
                "Our staged approach to validating real learning and family utility before expanding scope."
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-white/[0.08] bg-[#0C1B30]/75 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-white/[0.08]">
            {stages.map((item, idx) => (
              <Reveal
                key={item.stage}
                direction="up"
                delay={idx * 60}
                className="p-7 sm:p-8 flex flex-col justify-between hover:bg-[#102542]/80 transition-colors"
              >
                <div>
                  <span className="font-heading text-xl font-black uppercase tracking-wider text-[#E8B84B] tabular-nums">
                    {item.stage}
                  </span>
                  <h3 className="font-heading text-base font-extrabold uppercase tracking-tight text-white mt-4 mb-3 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#CBD5E1] leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-white/[0.08] font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-[#5A9BD5] tabular-nums">
                  {t("about.trackPrefix", "Track")} 0{idx + 1}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bilingual Core Mission Statement */}
      <section className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#091628] border-b border-white/[0.08] overflow-x-clip">
        <div className="mx-auto max-w-4xl cosmic-surface relative overflow-hidden p-6 sm:p-14 text-center">
          <span
            aria-hidden="true"
            className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#E04F5F] via-[#E8B84B] to-[#5A9BD5]"
          />
          <Quote
            className="h-9 w-9 text-[#E8B84B]/70 mx-auto mb-6"
            aria-hidden="true"
          />

          <p
            dir="rtl"
            className="font-nastaleeq text-2xl sm:text-3xl leading-[2.2] text-white mb-8"
          >
            &ldquo;
            {t(
              "about.quoteUrdu",
              "ہمیں تعلیم کو درست کرنے کے لیے خیرات کی ضرورت نہیں ہے؛ ہمیں ایک ایسے خود کفیل نظام کی ضرورت ہے جہاں ہمارے نوجوان خود کمانا، بچانا اور اپنے مستقبل میں سرمایہ کاری کرنا سیکھیں۔"
            )}
            &rdquo;
          </p>

          {locale === "en" && (
            <p className="font-heading text-lg sm:text-xl italic text-[#CBD5E1] max-w-2xl mx-auto leading-relaxed mb-6">
              &ldquo;
              {t(
                "about.quoteEnglish",
                "We do not need charity alone to strengthen education; we need practical, self-sustaining systems where young people learn to budget, build skills, and invest in their own future."
              )}
              &rdquo;
            </p>
          )}

          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.24em] text-[#E8B84B]">
            {t("about.quoteAuthor", "— Al Nibras Group, Lahore")}
          </p>
        </div>
      </section>

      {/* 11 Systemic Educational Hallucinations & Al Nibras Solutions */}
      <ManifestoMatrix />
    </div>
  );
}
