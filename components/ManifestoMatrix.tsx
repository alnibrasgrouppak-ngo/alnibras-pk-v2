"use client";

import { useState, useMemo } from "react";
import { XCircle, CheckCircle2 } from "lucide-react";
import { useI18n } from "@/components/I18nContext";
import {
  HairlineReveal,
  Reveal,
  WatermarkReveal,
} from "@/components/MotionPrimitives";

interface MatrixItem {
  id: number;
  numberLabel: string;
  problemTitle: string;
  problemText: string;
  problemUrdu: string;
  solutionTitle: string;
  solutionText: string;
  solutionUrdu: string;
  tags: string[];
  principleNote: string;
}

const FILTER_OPTIONS = [
  "All",
  "Finance & Academy",
  "Education",
  "NGO",
  "Nibras AI",
] as const;

type FilterOption = (typeof FILTER_OPTIONS)[number];

export default function ManifestoMatrix() {
  const { locale, dictionaries, t } = useI18n();
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const aboutObj = dictionaries[locale]?.about as
    | {
        manifesto?: {
          items?: Record<string, Partial<MatrixItem>>;
          tagLabels?: Record<string, string>;
        };
      }
    | undefined;
  const itemsObj = aboutObj?.manifesto?.items;
  const tagLabels = aboutObj?.manifesto?.tagLabels || {};

  const matrixData: MatrixItem[] = useMemo(() => {
    if (!itemsObj) return [];
    return Object.keys(itemsObj)
      .map((key) => {
        const item = itemsObj[key] || {};
        const idNum = parseInt(key.replace("m", ""), 10) || 1;
        return {
          id: idNum,
          numberLabel: String(idNum).padStart(2, "0"),
          problemTitle: item.problemTitle || "",
          problemText: item.problemText || "",
          problemUrdu: item.problemUrdu || "",
          solutionTitle: item.solutionTitle || "",
          solutionText: item.solutionText || "",
          solutionUrdu: item.solutionUrdu || "",
          tags: Array.isArray(item.tags) ? item.tags : [],
          principleNote: item.principleNote || "",
        };
      })
      .sort((a, b) => a.id - b.id);
  }, [itemsObj]);

  const filteredItems = useMemo(() => {
    if (activeFilter === "All") return matrixData;
    return matrixData.filter((item) => item.tags.includes(activeFilter));
  }, [matrixData, activeFilter]);

  return (
    <section
      id="educational-framework"
      className="relative scroll-mt-24 w-full overflow-x-clip overflow-y-hidden bg-[#050D1A] cosmic-grid-bg py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.08]"
    >
      {/* Architectural vertical guide line */}
      <HairlineReveal
        orientation="vertical"
        delay={50}
        className="pointer-events-none absolute inset-y-0 start-1/2 hidden w-px bg-white/[0.05] lg:block"
      />

      {/* Oversized faint background watermark with gentle parallax */}
      <WatermarkReveal
        parallaxOffset={24}
        className="pointer-events-none select-none absolute top-10 end-4 lg:end-12 font-heading text-[6rem] sm:text-[9rem] lg:text-[13rem] font-black uppercase tracking-[0.08em] leading-none text-white/[0.03]"
      >
        {t("about.manifesto.watermark", "MANIFESTO")}
      </WatermarkReveal>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14 pb-10 border-b border-white/[0.08]">
          <Reveal className="max-w-3xl relative ps-5">
            <HairlineReveal
              orientation="vertical"
              delay={120}
              className="cosmic-accent-rail absolute start-0 top-1 bottom-1 w-[3px]"
            />
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.26em] text-[#E8B84B] mb-3">
              {t("about.manifesto.ecoPhilosophy", "Ecosystem Philosophy")}
            </p>
            <h2 className="font-heading text-[clamp(1.75rem,5vw,3rem)] font-black uppercase tracking-tight text-white leading-[1.08] mb-4 text-balance break-words">
              {t(
                "about.manifesto.headingMain",
                "11 Systemic Educational Hallucinations"
              )}{" "}
              <span className="text-[#E8B84B]">
                {locale === "ur" ? "اور " : "& "}
                {t("about.manifesto.headingAccent", "Al Nibras Solutions")}
              </span>
            </h2>
            <p className="text-base text-[#CBD5E1] leading-relaxed max-w-2xl">
              {t(
                "about.manifesto.sub",
                "Eleven recurring gaps in conventional schooling paired with the compliance-safe classroom, family financial learning, and human-centered AI principles guiding our Lahore pilot."
              )}
            </p>
          </Reveal>

          {/* Interactive Sharp Rectangular Vertical Filter Control */}
          <div
            role="tablist"
            aria-label={t(
              "about.manifesto.filterAria",
              "Filter framework items by vertical"
            )}
            className="flex flex-wrap items-center gap-1.5 p-1.5 border border-white/[0.1] bg-[#091628]/90 self-start lg:self-end"
          >
            {FILTER_OPTIONS.map((filter) => {
              const isActive = activeFilter === filter;
              const label =
                filter === "All"
                  ? t("about.manifesto.filterAll", "All (11)")
                  : tagLabels[filter] || filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[44px] px-3.5 py-2 font-heading text-[11px] font-extrabold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A9BD5] ${
                    isActive
                      ? "bg-[#5A9BD5] text-[#050D1A]"
                      : "text-[#CBD5E1] hover:text-white hover:bg-white/[0.05]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 11 Structured Problem vs. Solution Comparison Rows */}
        <div className="space-y-6">
          {filteredItems.map((item, idx) => (
            <Reveal
              key={item.id}
              as="article"
              delay={Math.min(idx * 40, 160)}
              className="group cosmic-surface overflow-hidden transition-[transform,border-color,box-shadow] duration-250 ease-out hover:-translate-y-0.5 hover:border-[#5A9BD5]/55 hover:shadow-[0_0_26px_rgba(90,155,213,0.12)]"
            >
              {/* Card Top Index Strip */}
              <div className="px-5 sm:px-8 py-3.5 border-b border-white/[0.08] bg-[#091628]/90 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-white">
                  <span
                    dir="ltr"
                    className="font-mono text-sm font-extrabold text-[#E8B84B] tabular-nums"
                  >
                    {item.numberLabel}
                  </span>
                  <span aria-hidden="true" className="text-white/25">
                    /
                  </span>
                  <span className="text-[#CBD5E1]">
                    {t("about.manifesto.itemPrefix", "Systemic Challenge")}{" "}
                    <span dir="ltr">{item.numberLabel}</span>
                  </span>
                </div>

                {/* Clean Unboxed Architectural Vertical Tags */}
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-[#CBD5E1]">
                  {item.tags.map((tag, tIdx) => (
                    <span key={tag} className="inline-flex items-center gap-2.5">
                      {tIdx > 0 && (
                        <span aria-hidden="true" className="text-white/25">
                          /
                        </span>
                      )}
                      <span className="text-[#5A9BD5]">
                        {tagLabels[tag] || tag}
                      </span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Two-Column Problem vs. Al Nibras Solution */}
              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-white/[0.08]">
                {/* Problem Column */}
                <div className="p-5 sm:p-8 flex flex-col justify-between bg-[#081324]/85">
                  <div>
                    <div className="flex items-center gap-2 text-[#E04F5F] font-heading font-bold text-[11px] uppercase tracking-[0.18em] mb-3.5">
                      <XCircle
                        className="h-4 w-4 shrink-0 transition-transform duration-200 ease-out group-hover:scale-110"
                        aria-hidden="true"
                      />
                      <span>
                        {t(
                          "about.manifesto.problemLabel",
                          "Systemic Hallucination"
                        )}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg sm:text-xl font-extrabold uppercase tracking-tight text-white mb-3 leading-snug">
                      {item.problemTitle}
                    </h3>
                    <p className="text-sm text-[#CBD5E1] leading-relaxed">
                      {item.problemText}
                    </p>
                  </div>

                  {item.problemUrdu && (
                    <div
                      dir="rtl"
                      className="text-start rtl:text-start ltr:text-right font-nastaleeq text-sm sm:text-base text-slate-200 leading-[2.2] mt-6 pt-4 border-t border-white/[0.08]"
                    >
                      {item.problemUrdu}
                    </div>
                  )}
                </div>

                {/* Solution Column */}
                <div className="p-5 sm:p-8 flex flex-col justify-between bg-[#0C1B30]/75">
                  <div>
                    <div className="flex items-center gap-2 text-[#E8B84B] font-heading font-bold text-[11px] uppercase tracking-[0.18em] mb-3.5">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 transition-transform duration-200 ease-out group-hover:scale-110"
                        aria-hidden="true"
                      />
                      <span>
                        {t(
                          "about.manifesto.solutionLabel",
                          "Al Nibras Solution"
                        )}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg sm:text-xl font-extrabold uppercase tracking-tight text-white mb-3 leading-snug">
                      {item.solutionTitle}
                    </h3>
                    <p className="text-sm text-[#CBD5E1] leading-relaxed">
                      {item.solutionText}
                    </p>
                  </div>

                  {item.solutionUrdu && (
                    <div
                      dir="rtl"
                      className="text-start rtl:text-start ltr:text-right font-nastaleeq text-sm sm:text-base text-[#E8B84B] leading-[2.2] mt-6 pt-4 border-t border-white/[0.08]"
                    >
                      {item.solutionUrdu}
                    </div>
                  )}
                </div>
              </div>

              {/* Quiet Guiding Principle Strip */}
              {item.principleNote && (
                <div className="border-t border-white/[0.08] bg-[#091628]/90 px-6 sm:px-8 py-3 flex items-center justify-between gap-4 text-xs text-[#CBD5E1]">
                  <span className="font-medium text-slate-200">
                    {item.principleNote}
                  </span>
                </div>
              )}
            </Reveal>
          ))}
        </div>

        {/* Compliance & Pilot Scope Footnote */}
        <div className="mt-12 border-s-2 border-[#E8B84B] ps-5 py-1 max-w-3xl">
          <p className="text-xs text-[#CBD5E1] leading-relaxed">
            {t(
              "about.manifesto.complianceNote",
              "Pilot Disclosure: Al Nibras Finance & Academy is a Family Financial Learning Platform featuring a parent-supervised Simulated Learning Ledger and Reviewed Islamic Finance Learning modules. It does not operate as a bank or hold real-money deposits during the pilot."
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
