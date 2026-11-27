"use client";

import Link from "next/link";
import {
  ShieldCheck,
  Award,
  Lock,
  ArrowUpRight,
  Info,
} from "lucide-react";
import WalletMockup from "@/components/WalletMockup";
import DirectAnswerBlock from "@/components/DirectAnswerBlock";
import ComparisonMatrix from "@/components/ComparisonMatrix";
import { SSRFAQList } from "@/app/sections/FAQSection";
import { useI18n } from "@/components/I18nContext";
import {
  FINANCE_BOUNDARY_COMPARISON,
  getFinanceFaqs,
} from "@/lib/aeo-content";
import {
  HairlineReveal,
  WatermarkReveal,
} from "@/components/MotionPrimitives";

export default function FinancePageContent() {
  const { locale, t, localizePath } = useI18n();
  const financeFaqs = getFinanceFaqs(locale);

  const features = [
    {
      icon: Award,
      index: "01",
      title: t("finance.featuresList.f1.title", "Guided Learning Quests"),
      desc: t(
        "finance.featuresList.f1.desc",
        "Learners complete age-appropriate financial literacy modules and earn non-cash simulated learning points approved by parents."
      ),
    },
    {
      icon: ShieldCheck,
      index: "02",
      title: t(
        "finance.featuresList.f2.title",
        "Interest-Free Educational Framework"
      ),
      desc: t(
        "finance.featuresList.f2.desc",
        "Designed around reviewed Islamic finance fundamentals—covering needs vs. wants, budgeting, saving, and charitable giving without debt or interest."
      ),
    },
    {
      icon: Lock,
      index: "03",
      title: t("finance.featuresList.f3.title", "Parent-Supervised Guardrails"),
      desc: t(
        "finance.featuresList.f3.desc",
        "Guardian-first onboarding, timestamped parent approvals, and child-safe data boundaries keep families fully in control."
      ),
    },
  ];

  return (
    <div className="min-h-screen min-h-[100svh] w-full bg-[#050D1A] text-white overflow-x-clip">
      {/* Dark Cosmic Hero Split */}
      <section className="relative w-full overflow-x-clip overflow-y-hidden pt-24 pb-20 sm:pt-28 sm:pb-28 px-4 sm:px-6 lg:px-8 border-b border-white/[0.08] cosmic-nebula-hero cosmic-grid-bg">
        {/* Oversized Faint Watermark */}
        <WatermarkReveal
          parallaxOffset={22}
          className="pointer-events-none select-none absolute -top-2 end-4 lg:end-10 font-heading text-[6rem] sm:text-[9.5rem] lg:text-[13.5rem] font-black uppercase tracking-[0.08em] leading-none text-white/[0.035]"
        >
          {t("finance.watermark", "FINANCE")}
        </WatermarkReveal>

        {/* Center vertical architectural guide */}
        <HairlineReveal
          orientation="vertical"
          delay={50}
          className="pointer-events-none absolute inset-y-0 start-1/2 hidden w-px -translate-x-1/2 rtl:translate-x-1/2 bg-white/[0.05] lg:block"
        />

        <div className="relative z-10 mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Primary Copy */}
          <div className="lg:col-span-7 space-y-6 cosmic-enter">
            <div className="relative ps-5 space-y-5">
              <HairlineReveal
                orientation="vertical"
                delay={120}
                className="cosmic-accent-rail absolute start-0 top-1 bottom-1 w-[3px]"
              />
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.26em] text-[#E8B84B]">
                {t(
                  "finance.halalBadge",
                  "Family Islamic Financial Learning · Pilot Stage"
                )}
              </p>

              <h1 className="font-heading text-[clamp(2rem,6.5vw,3.75rem)] font-black uppercase tracking-tight text-white leading-[1.06] break-words">
                {t("finance.heroTitle", "Family Financial Learning Platform")}
              </h1>

              <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-xl">
                {t(
                  "finance.heroSub",
                  "Al Nibras Finance & Academy helps children and parents in Pakistan practice budgeting, savings habits, and Islamic financial literacy through a simulated learning ledger."
                )}
              </p>
            </div>

            {/* Transparent Pilot Disclosure Box */}
            <div className="cosmic-surface border-s-2 border-s-[#E8B84B] p-4 sm:p-5 flex items-start gap-3 max-w-xl">
              <Info
                className="h-4 w-4 text-[#E8B84B] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                <strong className="font-semibold text-white">
                  {t("finance.disclosureTitle", "Pilot Disclosure:")}
                </strong>{" "}
                {t(
                  "finance.disclosureBody",
                  "Al Nibras Finance is an educational platform with a simulated learning ledger for family practice. It is not a bank, does not hold real-money deposits, and does not provide payment or investment custody services during the pilot."
                )}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 pt-2">
              <a
                href="https://al-nibras-finance.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="cosmic-cta inline-flex min-h-[48px] items-center justify-center gap-2 px-7 py-3.5 text-xs"
              >
                {t("finance.ctaAlpha", "Open Pilot Preview")}
                <ArrowUpRight
                  className="h-4 w-4 rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>

              <Link
                href={localizePath("/contact/")}
                className="cosmic-btn-outline inline-flex min-h-[48px] items-center justify-center gap-2 px-7 py-3.5 text-xs"
              >
                {t("finance.ctaDemo", "Join Family Pilot")}
              </Link>
            </div>
          </div>

          {/* Interactive Simulated Ledger Mockup */}
          <div
            className="lg:col-span-5 flex justify-center cosmic-enter"
            style={{ animationDelay: "100ms" }}
          >
            <WalletMockup />
          </div>
        </div>
      </section>

      {/* AEO Direct Answer Summary */}
      <DirectAnswerBlock page="finance" />

      {/* Feature Architecture Grid */}
      <section className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#091628]">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl mb-14">
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.26em] text-[#5A9BD5] mb-3">
              {t("finance.featuresKicker", "Design Principles")}
            </p>
            <h2 className="font-heading text-[clamp(1.75rem,5vw,3rem)] font-black uppercase tracking-tight text-white mb-4 break-words">
              {t(
                "finance.featuresTitle",
                "Built for Practical Financial Literacy"
              )}
            </h2>
            <p className="text-base text-[#CBD5E1] leading-relaxed">
              {t(
                "finance.featuresSub",
                "Structured around family accountability, transparent simulated exercises, and bilingual learning in English and Urdu."
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.08] border border-white/[0.08]">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.index}
                  className={`p-6 sm:p-9 bg-[#0C1B30]/85 flex flex-col justify-between hover:bg-[#102542]/80 transition-colors ${
                    idx === 2 ? "sm:col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex h-11 w-11 items-center justify-center border border-white/[0.12] bg-[#050D1A] text-[#E8B84B]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-heading text-xs font-extrabold uppercase tracking-[0.2em] text-[#5A9BD5] tabular-nums">
                        {feat.index}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-extrabold uppercase tracking-tight text-white mb-3">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-[#CBD5E1] leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Simulated Learning Ledger vs Real Banking Boundary Comparison */}
      <ComparisonMatrix
        id="ledger-vs-banking"
        config={FINANCE_BOUNDARY_COMPARISON[locale]}
        backgroundClass="bg-[#050D1A]"
      />

      {/* SSR Visible Finance Pilot FAQs (Verbatim Match with FAQPage JSON-LD) */}
      <SSRFAQList
        id="finance-faq"
        items={financeFaqs}
        backgroundClass="bg-[#091628]"
        kicker={
          locale === "ur"
            ? "فنانس پائلٹ سوالات"
            : "Family Pilot · Direct Answers"
        }
        title={
          locale === "ur"
            ? "النبراس فنانس کے بارے میں اہم سوالات"
            : "Al Nibras Finance Pilot FAQs"
        }
        subtitle={
          locale === "ur"
            ? "نقلی تعلیمی لیجر، والدین کی نگرانی اور غیر بینکاری حدود کے بارے میں واضح جوابات۔"
            : "Clear answers on our simulated learning ledger, parent supervision, and strict non-banking compliance boundaries."
        }
      />
    </div>
  );
}
