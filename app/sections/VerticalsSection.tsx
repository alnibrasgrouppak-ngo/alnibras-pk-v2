"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Wallet,
  GraduationCap,
  Sparkles,
  School,
  Code2,
  Briefcase,
  ArrowUpRight,
} from "lucide-react";
import { useI18n } from "@/components/I18nContext";
import {
  HairlineReveal,
  Reveal,
  WatermarkReveal,
} from "@/components/MotionPrimitives";

const VERTICAL_TILE_DEFS = [
  { id: "finance", icon: Wallet, href: "/finance/" },
  { id: "lms", icon: GraduationCap, href: "/skills/" },
  { id: "ai", icon: Sparkles, href: "/about/#educational-framework" },
  { id: "school", icon: School, href: "/verticals/" },
  { id: "agency", icon: Code2, href: "/skills/" },
  { id: "entrepreneurship", icon: Briefcase, href: "/verticals/" },
] as const;

const CAPABILITY_DEFS = [
  { id: "c1", href: "/finance/" },
  { id: "c2", href: "/skills/" },
  { id: "c3", href: "/verticals/" },
  { id: "c4", href: "/skills/" },
  { id: "c5", href: "/about/#educational-framework" },
] as const;

export default function VerticalsSection() {
  const { localizePath, t } = useI18n();
  const [selectedId, setSelectedId] = useState<string>(VERTICAL_TILE_DEFS[0].id);

  const selectedTileDef =
    VERTICAL_TILE_DEFS.find((tile) => tile.id === selectedId) ||
    VERTICAL_TILE_DEFS[0];

  return (
    <section
      id="verticals"
      className="relative scroll-mt-24 w-full py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#091628] border-b border-white/[0.08] overflow-x-clip overflow-y-hidden"
    >
      {/* Faint Oversized Background Watermark */}
      <WatermarkReveal
        parallaxOffset={24}
        className="pointer-events-none select-none absolute top-4 end-4 sm:end-10 font-heading font-black uppercase text-[clamp(4.5rem,14vw,12rem)] leading-none tracking-[-0.04em] text-white/[0.035]"
      >
        {t("home.verticalsWatermark", "VERTICALS")}
      </WatermarkReveal>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 cosmic-grid-bg opacity-45"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Centered Section Heading */}
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.24em] text-[#E8B84B] mb-3">
            {t("home.verticalsKicker", "02 · Ecosystem Architecture")}
          </p>
          <h2 className="font-heading text-[clamp(1.85rem,6vw,3rem)] font-black uppercase tracking-[-0.02em] text-white mb-4 break-words">
            {t("home.verticalsTitle", "OUR VERTICALS")}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {t("home.verticalsSub")}
          </p>
        </Reveal>

        {/* 2-Column Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Start Column: Staggered 3x2 Dark-Glass Square Tile Grid */}
          <div className="lg:col-span-6 space-y-5">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {VERTICAL_TILE_DEFS.map((tile, idx) => {
                const Icon = tile.icon;
                const active = tile.id === selectedId;
                return (
                  <Reveal key={tile.id} delay={idx * 50}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(tile.id)}
                      aria-pressed={active}
                      className={`group w-full aspect-square min-h-[44px] p-3.5 sm:p-5 flex flex-col items-center justify-center text-center border transition-[transform,border-color,background-color,box-shadow] duration-250 ease-out cursor-pointer hover:-translate-y-0.5 ${
                        active
                          ? "bg-[#0C1B30] border-[#5A9BD5] text-white shadow-[0_0_24px_rgba(90,155,213,0.18)]"
                          : "bg-[#0C1B30]/75 border-white/[0.08] text-slate-300 hover:border-[#E8B84B]/65 hover:bg-[#0C1B30] hover:shadow-[0_0_22px_rgba(232,184,75,0.14)]"
                      }`}
                    >
                      <Icon
                        className={`h-6 w-6 sm:h-7 sm:w-7 mb-3 sm:mb-4 stroke-[1.5] transition-[transform,color] duration-250 ease-out group-hover:-translate-y-1 group-hover:scale-110 ${
                          active
                            ? "text-[#E8B84B]"
                            : "text-[#5A9BD5] group-hover:text-[#E8B84B]"
                        }`}
                        aria-hidden="true"
                      />
                      <span className="font-heading text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] sm:tracking-[0.14em] leading-snug break-words">
                        {t(`home.verticalTiles.${tile.id}.label`)}
                      </span>
                    </button>
                  </Reveal>
                );
              })}
            </div>

            {/* Active Tile Detail Readout */}
            <div
              key={selectedTileDef.id}
              className="cosmic-enter cosmic-surface p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
            >
              <div className="space-y-1.5 min-w-0">
                <p className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-[#E8B84B]">
                  {t(`home.verticalTiles.${selectedTileDef.id}.tag`)}
                </p>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {t(`home.verticalTiles.${selectedTileDef.id}.summary`)}
                </p>
              </div>
              <Link
                href={localizePath(selectedTileDef.href)}
                className="cosmic-btn-outline inline-flex min-h-[44px] items-center justify-center gap-1.5 px-4 py-2.5 text-[10px] shrink-0 whitespace-nowrap"
              >
                <span>{t("home.verticalsInspect", "Inspect")}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* End Column: Clean Vertical Capabilities List With Multi-Tone Accent Rail */}
          <div className="lg:col-span-6 relative ps-6 sm:ps-9">
            <HairlineReveal
              orientation="vertical"
              delay={120}
              className="absolute start-0 top-1 bottom-1 w-[2px] cosmic-accent-rail"
            />

            <div className="space-y-7">
              {CAPABILITY_DEFS.map((cap, idx) => {
                const title = t(`home.capabilityList.${cap.id}.title`);
                const detail = t(`home.capabilityList.${cap.id}.detail`);
                return (
                  <Reveal
                    key={cap.id}
                    direction="right"
                    delay={idx * 60}
                    className="pb-6 border-b border-white/[0.08] last:border-b-0 last:pb-0 group"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span
                          dir="ltr"
                          className="font-mono text-[11px] text-[#5A9BD5] tabular-nums"
                        >
                          0{idx + 1}
                        </span>
                        <h3 className="font-heading text-base sm:text-lg font-extrabold uppercase tracking-[0.04em] text-white mt-1 mb-1.5 group-hover:text-[#E8B84B] transition-colors">
                          {title}
                        </h3>
                        <p className="text-sm text-slate-300 leading-relaxed">
                          {detail}
                        </p>
                      </div>
                      <Link
                        href={localizePath(cap.href)}
                        aria-label={title}
                        className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center border border-white/[0.12] text-slate-300 hover:border-[#5A9BD5] hover:text-[#5A9BD5] transition-[transform,border-color,color] duration-200 hover:-translate-y-0.5"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <div className="mt-8 pt-2">
              <Link
                href={localizePath("/verticals/")}
                className="cosmic-cta inline-flex min-h-[44px] items-center justify-center gap-2.5 px-7 py-3.5 text-xs transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span>
                  {t("home.verticalsExploreAll", "Explore All Verticals")}
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
