"use client";

import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowUpRight,
  GraduationCap,
  Wallet,
  Laptop,
} from "lucide-react";
import { useI18n } from "@/components/I18nContext";
import DirectAnswerBlock from "@/components/DirectAnswerBlock";
import ComparisonMatrix from "@/components/ComparisonMatrix";
import { VERTICALS_COMPARISON } from "@/lib/aeo-content";
import {
  Reveal,
  HairlineReveal,
  WatermarkReveal,
} from "@/components/MotionPrimitives";

export default function VerticalsPageContent() {
  const { locale, t, localizePath } = useI18n();

  const pillars = [
    {
      index: "01",
      icon: GraduationCap,
      title: t("verticals.pillars.p1.title", "Al Nibras Education"),
      tagline: t(
        "verticals.pillars.p1.tagline",
        "Mustafai School System Alignment"
      ),
      description: t(
        "verticals.pillars.p1.desc",
        "Operating in collaboration with the Mustafai School System, this pillar pairs core primary schooling with structured logic training and hands-on digital literacy."
      ),
      bullets: [
        t(
          "verticals.pillars.p1.b1",
          "Structured logic and foundational literacy curriculum"
        ),
        t("verticals.pillars.p1.b2", "Hands-on digital device operations labs"),
        t(
          "verticals.pillars.p1.b3",
          "Character development and practical work ethics"
        ),
      ],
      image: "/education-team.png",
      link: "/about/",
      linkText: t("verticals.pillars.p1.linkText", "Explore Our Philosophy"),
    },
    {
      index: "02",
      icon: Wallet,
      title: t("verticals.pillars.p2.title", "Al Nibras Finance"),
      tagline: t(
        "verticals.pillars.p2.tagline",
        "Family Islamic Financial Learning"
      ),
      description: t(
        "verticals.pillars.p2.desc",
        "Our parent-supervised Islamic financial literacy platform turns everyday economic concepts into guided practice. Through an explicit simulated learning ledger and reviewed modules, children practice budgeting and saving safely without real-money risk."
      ),
      bullets: [
        t(
          "verticals.pillars.p2.b1",
          "Interest-free, Islamic finance learning principles"
        ),
        t(
          "verticals.pillars.p2.b2",
          "Simulated learning ledger with parent approval workflows"
        ),
        t(
          "verticals.pillars.p2.b3",
          "Bilingual Urdu and English curriculum designed for families"
        ),
      ],
      image: "/finance-mockup.png",
      link: "/finance/",
      linkText: t("verticals.pillars.p2.linkText", "Explore Finance Pilot"),
    },
    {
      index: "03",
      icon: Laptop,
      title: t("verticals.pillars.p3.title", "Al Nibras Technology"),
      tagline: t("verticals.pillars.p3.tagline", "Student Operators Program"),
      description: t(
        "verticals.pillars.p3.desc",
        "Through our mentored Student Operators Program, senior candidates join structured internal digital tracks where they practice real-world web engineering, automation, and operational workflows."
      ),
      bullets: [
        t(
          "verticals.pillars.p3.b1",
          "Supervised digital management workflows (Web engineering, automation, data ops)"
        ),
        t(
          "verticals.pillars.p3.b2",
          "Structured pathway connecting technical skills to sustainable operations"
        ),
        t(
          "verticals.pillars.p3.b3",
          "Direct mentorship matching with experienced technology operators"
        ),
      ],
      image: "/technology-operators.png",
      link: "/skills/",
      linkText: t(
        "verticals.pillars.p3.linkText",
        "View Technical Capabilities"
      ),
    },
  ];

  return (
    <div className="min-h-screen min-h-[100svh] w-full bg-[#050D1A] text-white overflow-x-clip">
      {/* Dark Cosmic Editorial Header */}
      <section className="relative w-full overflow-x-clip overflow-y-hidden pt-24 pb-16 sm:pt-28 sm:pb-24 px-4 sm:px-6 lg:px-8 border-b border-white/[0.08] cosmic-nebula-hero cosmic-grid-bg">
        {/* Oversized Faint Watermark */}
        <WatermarkReveal
          parallaxOffset={22}
          className="pointer-events-none select-none absolute -top-2 end-4 lg:end-10 font-heading text-[5.5rem] sm:text-[9rem] lg:text-[13rem] font-black uppercase tracking-[0.08em] leading-none text-white/[0.035]"
        >
          {t("verticals.watermark", "VERTICALS")}
        </WatermarkReveal>

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="max-w-3xl relative ps-5 cosmic-enter">
            <HairlineReveal
              orientation="vertical"
              delay={120}
              className="cosmic-accent-rail absolute start-0 top-1 bottom-1 w-[3px]"
            />
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.26em] text-[#E8B84B] mb-3">
              {t("verticals.kicker", "Ecosystem Architecture")}
            </p>
            <h1 className="font-heading text-[clamp(2rem,6.5vw,3.75rem)] font-black uppercase tracking-tight text-white leading-[1.06] mb-5 break-words">
              {t("verticals.heroTitle", "The Three Pillars")}
            </h1>
            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-2xl">
              {t(
                "verticals.heroSub",
                "Three interconnected verticals designed to bridge foundational learning, family financial literacy, and applied technical capability."
              )}
            </p>
          </div>
        </div>
      </section>

      {/* AEO Direct Answer Summary */}
      <DirectAnswerBlock page="verticals" />

      {/* Alternating Dark Cosmic Architectural Pillars */}
      <section className="relative w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 cosmic-grid-bg">
        <div className="mx-auto max-w-7xl space-y-16 sm:space-y-20">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            const reverse = idx % 2 === 1;

            return (
              <Reveal
                as="article"
                key={pillar.index}
                delay={idx * 70}
                className="cosmic-surface overflow-hidden relative"
              >
                <span
                  aria-hidden="true"
                  className="block h-[2px] w-full bg-gradient-to-r from-[#E04F5F] via-[#E8B84B] to-[#5A9BD5]"
                />
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Text Column */}
                  <div
                    className={`lg:col-span-7 p-5 sm:p-10 lg:p-12 flex flex-col justify-between ${
                      reverse ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-4 mb-6">
                        <div className="flex h-11 w-11 items-center justify-center border border-white/[0.12] bg-[#091628] text-[#E8B84B] shrink-0">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-heading text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#E8B84B] tabular-nums">
                            {t("verticals.pillarPrefix", "Pillar")}{" "}
                            {pillar.index}
                          </p>
                          <p className="text-xs text-[#CBD5E1] mt-0.5">
                            {pillar.tagline}
                          </p>
                        </div>
                      </div>

                      <h2 className="font-heading text-[clamp(1.5rem,4.5vw,2.25rem)] font-black uppercase text-white tracking-tight mb-4 break-words">
                        {pillar.title}
                      </h2>

                      <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed mb-7">
                        {pillar.description}
                      </p>

                      <ul className="space-y-3 mb-8">
                        {pillar.bullets.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-2.5 text-sm text-slate-200"
                          >
                            <CheckCircle2
                              className="h-4 w-4 text-[#5A9BD5] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-6 border-t border-white/[0.08]">
                      <Link
                        href={localizePath(pillar.link)}
                        className="cosmic-cta inline-flex min-h-[44px] items-center justify-center gap-2 px-6 py-3 text-xs"
                      >
                        {pillar.linkText}
                        <ArrowUpRight
                          className="h-3.5 w-3.5 rtl:-scale-x-100"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>

                  {/* Image Column */}
                  <div
                    className={`lg:col-span-5 relative min-h-[280px] sm:min-h-[340px] lg:min-h-full bg-[#050D1A] border-t lg:border-t-0 ${
                      reverse
                        ? "lg:order-1 lg:border-e"
                        : "lg:order-2 lg:border-s"
                    } border-white/[0.08]`}
                  >
                    <Image
                      src={pillar.image}
                      alt={`${pillar.title} — ${pillar.tagline}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 480px"
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050D1A]/60 via-transparent to-transparent"
                    />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Structured Ecosystem & Pilot Tracks Comparison */}
      <ComparisonMatrix
        id="pilot-tracks-comparison"
        config={VERTICALS_COMPARISON[locale]}
        backgroundClass="bg-[#091628]"
      />
    </div>
  );
}
