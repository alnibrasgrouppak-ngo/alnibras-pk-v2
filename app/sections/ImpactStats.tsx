"use client";

import { useI18n } from "@/components/I18nContext";
import {
  HairlineReveal,
  Reveal,
  WatermarkReveal,
} from "@/components/MotionPrimitives";

const MILESTONE_DEFS = [
  { id: "m1", accent: "text-[#E8B84B]" },
  { id: "m2", accent: "text-[#5A9BD5]" },
  { id: "m3", accent: "text-white" },
  { id: "m4", accent: "text-[#E04F5F]" },
] as const;

export default function ImpactStats() {
  const { t } = useI18n();

  return (
    <section
      id="impact"
      className="relative scroll-mt-24 w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#091628] border-b border-white/[0.08] overflow-x-clip overflow-y-hidden"
    >
      {/* Oversized Faint Watermark */}
      <WatermarkReveal
        parallaxOffset={20}
        className="pointer-events-none select-none absolute bottom-0 end-6 font-heading font-black uppercase text-[clamp(4.5rem,14vw,11rem)] leading-none tracking-[-0.04em] text-white/[0.03]"
      >
        {t("home.impactWatermark", "PILOT")}
      </WatermarkReveal>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Dominant Typographic Feature Row */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14">
          <div className="lg:col-span-7 flex flex-col sm:flex-row sm:items-baseline gap-4 sm:gap-8">
            <span
              dir="ltr"
              className="font-heading font-black text-[clamp(3.75rem,11vw,8.5rem)] leading-[0.85] tracking-[-0.04em] text-[#E8B84B] tabular-nums"
            >
              11
            </span>
            <div>
              <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-[#5A9BD5] mb-2">
                {t("home.impactKicker", "04 · Verified Pilot Scope")}
              </p>
              <h2 className="font-heading text-[clamp(1.5rem,4.5vw,2.25rem)] font-black uppercase tracking-tight text-white leading-tight break-words">
                {t("home.impactTitle", "SYSTEMIC CHALLENGES ADDRESSED")}
              </h2>
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {t("home.impactSub")}
            </p>
          </div>
        </Reveal>

        <HairlineReveal
          orientation="horizontal"
          delay={80}
          className="h-px w-full bg-white/[0.08]"
        />

        {/* 4-Column Architectural Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.08] border-x border-b border-white/[0.08]">
          {MILESTONE_DEFS.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 60}
              className="bg-[#0C1B30]/75 hover:bg-[#0C1B30] transition-colors duration-200 p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <p
                  className={`font-heading text-3xl sm:text-4xl font-black tracking-tight tabular-nums ${item.accent}`}
                >
                  {t(`home.milestonesStrip.${item.id}Figure`)}
                </p>
                <p className="mt-3 font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-white">
                  {t(`home.milestonesStrip.${item.id}Label`)}
                </p>
              </div>
              <p className="mt-4 pt-4 border-t border-white/[0.08] text-xs text-slate-300 leading-relaxed">
                {t(`home.milestonesStrip.${item.id}Detail`)}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
