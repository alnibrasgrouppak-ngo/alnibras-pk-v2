"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/components/I18nContext";
import { HairlineReveal, Reveal } from "@/components/MotionPrimitives";

export default function CTASection() {
  const { localizePath, t } = useI18n();

  return (
    <section className="relative w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#091628] border-b border-white/[0.08] overflow-x-clip overflow-y-hidden">
      <div className="mx-auto max-w-7xl">
        <Reveal className="relative border border-white/[0.1] bg-[#0C1B30]/85 px-5 py-10 sm:px-14 sm:py-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7 sm:gap-8 overflow-hidden">
          <HairlineReveal
            orientation="horizontal"
            delay={120}
            className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#E04F5F] via-[#E8B84B] to-[#5A9BD5]"
          />

          <div className="max-w-2xl">
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.22em] text-[#E8B84B] mb-3">
              {t("home.ctaKicker", "Partner & Collaborate")}
            </p>
            <h2 className="font-heading text-[clamp(1.6rem,4.8vw,2.35rem)] font-black uppercase text-white tracking-tight mb-3 break-words">
              {t("home.ctaTitle2")}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {t("home.ctaSub2")}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
            <Link
              href={localizePath("/#contact")}
              className="cosmic-cta inline-flex min-h-[48px] items-center justify-center gap-2 px-7 py-3.5 text-xs whitespace-nowrap transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span>{t("home.ctaBtnPartner")}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={localizePath("/sitemap/")}
              className="cosmic-btn-outline inline-flex min-h-[48px] items-center justify-center gap-2 px-6 py-3.5 text-xs whitespace-nowrap transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span>{t("home.ctaBtnMap", "Website Map")}</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
