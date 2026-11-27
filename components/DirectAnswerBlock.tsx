"use client";

import Link from "next/link";
import { ArrowUpRight, Calendar, ShieldCheck } from "lucide-react";
import { useI18n } from "@/components/I18nContext";
import {
  DIRECT_ANSWERS,
  SITE_LAST_UPDATED,
  formatLastUpdated,
  type SummaryPageKey,
} from "@/lib/aeo-content";

export default function DirectAnswerBlock({
  page,
  className = "",
}: {
  page: SummaryPageKey;
  className?: string;
}) {
  const { locale, localizePath } = useI18n();
  const data = DIRECT_ANSWERS[locale][page];
  const formattedDate = formatLastUpdated(locale);

  return (
    <section
      aria-labelledby={`direct-answer-${page}`}
      className={`w-full py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-[#050D1A] border-b border-white/[0.08] overflow-x-clip ${className}`}
    >
      <div className="mx-auto max-w-7xl">
        <article className="bg-[#0C1B30] border border-white/10 border-s-2 border-s-[#E8B84B] p-5 sm:p-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.22em] text-[#E8B84B]">
              {data.kicker}
            </p>
            <div className="inline-flex items-center gap-1.5 text-xs text-slate-400">
              <Calendar
                className="h-3.5 w-3.5 text-[#5A9BD5] shrink-0"
                aria-hidden="true"
              />
              <span>{data.updatedLabel}:</span>
              <time
                dateTime={SITE_LAST_UPDATED}
                className="text-slate-200 font-medium"
              >
                {formattedDate}
              </time>
            </div>
          </div>

          <h2
            id={`direct-answer-${page}`}
            className="font-heading text-lg sm:text-xl font-extrabold uppercase tracking-tight text-white leading-snug break-words"
          >
            {data.heading}
          </h2>

          <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed max-w-5xl">
            {data.summary}
          </p>

          <div className="pt-3 border-t border-white/[0.08] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 text-xs text-slate-300">
            <p className="flex items-start gap-2 leading-relaxed">
              <ShieldCheck
                className="h-4 w-4 text-[#5A9BD5] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{data.scopeNote}</span>
            </p>
            <p className="text-slate-400 shrink-0">{data.attribution}</p>
          </div>

          {data.links.length > 0 && (
            <nav
              aria-label={
                locale === "ur" ? "متعلقہ صفحات" : "Related Al Nibras pages"
              }
              className="pt-3 border-t border-white/[0.08] flex flex-wrap items-center gap-x-5 gap-y-2"
            >
              {data.links.map((item) => (
                <Link
                  key={item.href}
                  href={localizePath(item.href)}
                  className="inline-flex min-h-[44px] items-center gap-1 font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-[#5A9BD5] hover:text-[#E8B84B] transition-colors duration-150"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 rtl:-scale-x-100 shrink-0"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </nav>
          )}
        </article>
      </div>
    </section>
  );
}
