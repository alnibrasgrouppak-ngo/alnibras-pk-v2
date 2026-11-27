"use client";

import { ChevronDown } from "lucide-react";
import { useI18n } from "@/components/I18nContext";
import { getHomeFaqs, type FaqEntry } from "@/lib/aeo-content";

export function SSRFAQList({
  items,
  id = "faq",
  kicker,
  title,
  subtitle,
  backgroundClass = "bg-[#050D1A]",
}: {
  items: FaqEntry[];
  id?: string;
  kicker: string;
  title: string;
  subtitle: string;
  backgroundClass?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`relative scroll-mt-24 w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 ${backgroundClass} border-b border-white/[0.08] overflow-x-clip`}
    >
      <div className="mx-auto max-w-4xl">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.24em] text-[#E8B84B] mb-3">
            {kicker}
          </p>
          <h2
            id={`${id}-heading`}
            className="font-heading text-[clamp(1.85rem,5.5vw,3rem)] font-black uppercase tracking-tight mb-3 text-white break-words"
          >
            {title}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {subtitle}
          </p>
        </div>

        <div className="cosmic-surface overflow-hidden divide-y divide-white/[0.08]">
          {items.map((item, index) => (
            <details key={item.id} open className="group">
              <summary className="list-none [&::-webkit-details-marker]:hidden flex min-h-[56px] w-full items-center justify-between gap-3 sm:gap-4 py-4 sm:py-5 px-4 sm:px-8 text-start text-sm sm:text-lg font-heading font-bold text-white hover:text-[#5A9BD5] transition-colors duration-150 cursor-pointer">
                <h3 className="m-0 flex items-baseline gap-3 sm:gap-4 min-w-0 text-inherit font-inherit">
                  <span
                    dir="ltr"
                    className="font-mono text-xs font-bold text-[#E8B84B] tabular-nums shrink-0"
                  >
                    0{index + 1}
                  </span>
                  <span>{item.question}</span>
                </h3>
                <span className="flex-shrink-0 transition-transform duration-200 group-open:rotate-180">
                  <ChevronDown
                    className="h-5 w-5 text-[#5A9BD5]"
                    aria-hidden="true"
                  />
                </span>
              </summary>
              <div className="ps-11 sm:ps-16 pe-4 sm:pe-8 pb-5 sm:pb-6 pt-0 text-sm sm:text-base text-slate-300 leading-relaxed">
                <p className="m-0">{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function FAQSection() {
  const { locale, t } = useI18n();
  const items = getHomeFaqs(locale);

  return (
    <SSRFAQList
      id="faq"
      items={items}
      kicker={t("home.faqKicker", "Common Questions")}
      title={t("home.faqTitle")}
      subtitle={t("home.faqSub")}
    />
  );
}
