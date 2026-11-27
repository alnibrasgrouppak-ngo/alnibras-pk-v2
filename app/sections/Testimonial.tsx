"use client";

import { ShieldCheck } from "lucide-react";
import { useI18n } from "@/components/I18nContext";
import { HairlineReveal, Reveal } from "@/components/MotionPrimitives";

export default function Testimonial() {
  const { t } = useI18n();

  return (
    <section className="relative w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#091628] border-b border-white/[0.08] overflow-x-clip">
      <div className="mx-auto max-w-4xl">
        <Reveal className="cosmic-surface px-5 py-10 sm:px-14 sm:py-16 text-center relative overflow-hidden">
          <HairlineReveal
            orientation="horizontal"
            delay={120}
            className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#E04F5F] via-[#E8B84B] to-[#5A9BD5]"
          />
          <div className="flex h-11 w-11 items-center justify-center border border-white/[0.14] bg-[#050D1A] text-[#E8B84B] mx-auto mb-6">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.22em] text-[#E8B84B] mb-4">
            {t("home.testimonialKicker", "Pilot-Stage Operating Principle")}
          </p>
          <p className="font-heading text-lg sm:text-2xl lg:text-3xl font-bold text-white leading-snug max-w-3xl mx-auto mb-5 break-words">
            {t("home.testimonial")}
          </p>
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-[#5A9BD5]">
            {t("home.testimonialAuthor")}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
