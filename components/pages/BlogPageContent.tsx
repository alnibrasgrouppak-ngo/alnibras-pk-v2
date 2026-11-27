"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, User, X } from "lucide-react";
import { useI18n } from "@/components/I18nContext";
import { SITE_LAST_UPDATED, formatLastUpdated } from "@/lib/aeo-content";
import {
  HairlineReveal,
  WatermarkReveal,
} from "@/components/MotionPrimitives";

interface ProductBrief {
  id: number;
  category: string;
  categoryLabel: string;
  date: string;
  author: string;
  title: string;
  description: string;
  fullBrief: string[];
  image: string;
}

function getFullBriefParagraphs(
  dict: Record<string, unknown>,
  postKey: "p1" | "p2" | "p3",
  fallback: string[]
): string[] {
  const blog = dict?.blog as Record<string, unknown> | undefined;
  const posts = blog?.posts as Record<string, Record<string, unknown>> | undefined;
  const raw = posts?.[postKey]?.fullBrief;
  if (Array.isArray(raw) && raw.every((item) => typeof item === "string")) {
    return raw as string[];
  }
  return fallback;
}

export default function BlogPageContent() {
  const { t, locale, localizePath, dictionaries } = useI18n();
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedBriefId, setSelectedBriefId] = useState<number | null>(null);

  const activeDict = dictionaries[locale] || dictionaries.en;

  const categories = [
    { id: "All", label: t("blog.catAll", "All Briefs") },
    { id: "Ecosystem", label: t("blog.catImpact", "Al Nibras Group") },
    { id: "Finance Pilot", label: t("blog.catFinance", "Finance & Academy") },
    { id: "Learning Track", label: t("blog.catTech", "ANG AI Edu") },
  ];

  const briefs: ProductBrief[] = [
    {
      id: 1,
      category: "Ecosystem",
      categoryLabel: t("blog.posts.p1.categoryLabel", "Al Nibras Group"),
      date: t("blog.posts.p1.date", "November 2026"),
      author:
        locale === "ur"
          ? "فیضان گیلانی — بانی، النبراس گروپ"
          : "Faizan Gillani — Founder, Al Nibras Group",
      title: t(
        "blog.posts.p1.title",
        "Al Nibras Group Overview: Connecting Education, Financial Literacy & Practical Skills"
      ),
      description: t(
        "blog.posts.p1.description",
        "An introductory brief on Al Nibras Group's Lahore-based pilot architecture and why NGO education records and commercial product tracks stay strictly separate."
      ),
      fullBrief: getFullBriefParagraphs(activeDict, "p1", [
        "Al Nibras Group is developing a structured, pilot-stage social enterprise ecosystem in Lahore designed to bridge foundational schooling, family financial literacy, and applied digital skills.",
        "Rather than publishing unverified claims or mixing charitable donations with commercial subscriptions, every track is ring-fenced with clear boundaries: Mustafai School programmes focus on consent-based learning, Al Nibras Finance & Academy serves families as a financial education pilot, and ANG AI Edu provides a separate digital skills LMS track.",
        "Our guiding principle for the 2026 pilot window is straightforward: prove genuine, repeated value for a small cohort of Pakistani families and learners before expanding scope.",
      ]),
      image: "/al-nibras-hero-banner.png",
    },
    {
      id: 2,
      category: "Finance Pilot",
      categoryLabel: t("blog.posts.p2.categoryLabel", "Finance & Academy"),
      date: t("blog.posts.p2.date", "November 2026"),
      author:
        locale === "ur"
          ? "فیضان گیلانی — بانی، النبراس گروپ"
          : "Faizan Gillani — Founder, Al Nibras Group",
      title: t(
        "blog.posts.p2.title",
        "Al Nibras Finance & Academy: Inside the Family Pilot & Simulated Learning Ledger"
      ),
      description: t(
        "blog.posts.p2.description",
        "How our parent-supervised simulated ledger, family goal tracker, and bilingual English/Urdu Islamic finance lessons work without real-money custody."
      ),
      fullBrief: getFullBriefParagraphs(activeDict, "p2", [
        "Al Nibras Finance & Academy is our primary family pilot product—built for parents and children in Pakistan to practice needs vs. wants, budgeting, saving habits, and reviewed Islamic finance fundamentals together.",
        "During the pilot phase, there is zero real-money custody, stored-value wallet issuance, or payment processing. Every balance is explicitly marked as a simulated learning ledger derived from guardian-approved entries, so families can learn safely without regulatory or financial risk.",
        "The experience is designed mobile-first in both English and Urdu, with guardian-verified onboarding and clear child-data boundaries.",
      ]),
      image: "/finance-mockup.png",
    },
    {
      id: 3,
      category: "Learning Track",
      categoryLabel: t("blog.posts.p3.categoryLabel", "ANG AI Edu"),
      date: t("blog.posts.p3.date", "November 2026"),
      author:
        locale === "ur"
          ? "فیضان گیلانی — بانی، النبراس گروپ"
          : "Faizan Gillani — Founder, Al Nibras Group",
      title: t(
        "blog.posts.p3.title",
        "ANG AI Edu: Focused Digital Skills & AI Learning Track"
      ),
      description: t(
        "blog.posts.p3.description",
        "An overview of our separate learning management track for students and adults covering structured lessons, deterministic quizzes, and completion standards."
      ),
      fullBrief: getFullBriefParagraphs(activeDict, "p3", [
        "ANG AI Edu operates as a dedicated learning management track separate from the family finance pilot, focused on practical AI literacy, web engineering, and workflow automation skills for students and adult learners.",
        "Instead of vanity course catalogs or automatic badges, the pilot emphasizes clear lesson progression, persistent resume state, deterministic quizzes with reviewed answer keys, and verifiable completion criteria.",
        "Learners who advance through core technical tracks can also collaborate in mentored project workflows through the Student Operators Program.",
      ]),
      image: "/technology-operators.png",
    },
  ];

  const selectedBrief =
    selectedBriefId !== null
      ? briefs.find((b) => b.id === selectedBriefId) || null
      : null;

  useEffect(() => {
    if (selectedBriefId === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedBriefId(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedBriefId]);

  const filteredBriefs =
    activeCategory === "All"
      ? briefs
      : briefs.filter((brief) => brief.category === activeCategory);

  return (
    <div className="min-h-screen min-h-[100svh] w-full bg-[#050D1A] text-white overflow-x-clip">
      {/* Dark Cosmic Editorial Hero */}
      <section className="relative w-full overflow-x-clip overflow-y-hidden pt-24 pb-16 sm:pt-28 sm:pb-24 px-4 sm:px-6 lg:px-8 border-b border-white/[0.08] cosmic-nebula-hero cosmic-grid-bg">
        {/* Oversized Faint Watermark */}
        <WatermarkReveal
          parallaxOffset={22}
          className="pointer-events-none select-none absolute -top-2 end-4 lg:end-12 font-heading text-[6.5rem] sm:text-[10rem] lg:text-[14rem] font-black uppercase tracking-[0.08em] leading-none text-white/[0.035]"
        >
          {t("blog.watermark", "BRIEFS")}
        </WatermarkReveal>

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="max-w-3xl relative ps-5 cosmic-enter">
            <HairlineReveal
              orientation="vertical"
              delay={120}
              className="cosmic-accent-rail absolute start-0 top-1 bottom-1 w-[3px]"
            />
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.26em] text-[#E8B84B] mb-3">
              {t("blog.kicker", "Product Briefs & Pilot Updates")}
            </p>
            <h1 className="font-heading text-[clamp(2rem,6.5vw,3.75rem)] font-black uppercase tracking-tight text-white leading-[1.06] mb-5 break-words">
              {t("blog.heroTitle", "Product Briefs & Pilot Updates")}
            </h1>
            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-2xl">
              {t(
                "blog.heroSub",
                "Accurate introductory briefs covering Al Nibras Group, the Al Nibras Finance & Academy family pilot, and ANG AI Edu."
              )}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400">
              <span>
                {locale === "ur"
                  ? "اداریہ: فیضان گیلانی — بانی، النبراس گروپ"
                  : "Editorial Lead: Faizan Gillani — Founder, Al Nibras Group"}
              </span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span>
                {locale === "ur" ? "آخری اپ ڈیٹ: " : "Last updated: "}
                <time dateTime={SITE_LAST_UPDATED} className="text-slate-200">
                  {formatLastUpdated(locale)}
                </time>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar & Briefs Grid */}
      <section className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 cosmic-grid-bg">
        <div className="mx-auto max-w-7xl">
          {/* Sharp Rectangular Segmented Filter Tabs */}
          <div
            className="flex flex-wrap items-center gap-2 mb-12 pb-6 border-b border-white/[0.08]"
            role="tablist"
            aria-label={t("blog.filterAria", "Filter product briefs by track")}
          >
            {categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`min-h-[44px] px-4 py-2.5 font-heading text-[11px] font-extrabold uppercase tracking-[0.16em] transition-colors duration-150 cursor-pointer ${
                    active
                      ? "bg-[#5A9BD5] text-[#050D1A]"
                      : "bg-[#0C1B30]/75 border border-white/[0.1] text-[#CBD5E1] hover:border-[#5A9BD5] hover:text-white"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* 3-Column Editorial Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredBriefs.map((brief) => (
              <article
                key={brief.id}
                className="cosmic-surface overflow-hidden flex flex-col justify-between group transition-[transform,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-[#5A9BD5]/55 cosmic-enter"
              >
                <div>
                  <div className="relative h-52 w-full overflow-hidden bg-[#050D1A] border-b border-white/[0.08]">
                    <Image
                      src={brief.image}
                      alt={brief.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      referrerPolicy="no-referrer"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050D1A]/70 via-transparent to-transparent"
                    />
                  </div>

                  <div className="p-5 sm:p-7">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400 mb-3">
                      <span className="font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#E8B84B]">
                        {brief.categoryLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#CBD5E1]">
                        <Calendar
                          className="h-3.5 w-3.5 text-[#5A9BD5]"
                          aria-hidden="true"
                        />
                        <time dateTime={SITE_LAST_UPDATED}>{brief.date}</time>
                      </span>
                    </div>

                    <h2 className="font-heading text-lg font-extrabold uppercase tracking-tight text-white mb-3 leading-snug break-words">
                      {brief.title}
                    </h2>

                    <p className="text-sm text-[#CBD5E1] leading-relaxed mb-4">
                      {brief.description}
                    </p>

                    <details className="mb-4 border-t border-white/[0.08] pt-3">
                      <summary className="cursor-pointer font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-slate-300 hover:text-[#E8B84B] transition-colors">
                        {locale === "ur" ? "مکمل خلاصہ دیکھیں" : "Inline Brief Summary"}
                      </summary>
                      <div className="mt-3 space-y-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {brief.fullBrief.map((paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ))}
                      </div>
                    </details>

                    <p className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                      <User className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{brief.author}</span>
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-7 pb-5 sm:pb-6 pt-3 border-t border-white/[0.08]">
                  <button
                    type="button"
                    onClick={() => setSelectedBriefId(brief.id)}
                    className="inline-flex min-h-[44px] items-center gap-2 font-heading text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#5A9BD5] hover:text-white transition-colors cursor-pointer"
                  >
                    {t("blog.readMore", "Read Full Brief")}
                    <ArrowRight
                      className="h-3.5 w-3.5 rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Accessible In-Page Full Brief Reader Modal */}
      {selectedBrief && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#030812]/80 backdrop-blur-sm p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="brief-modal-title"
          onClick={() => setSelectedBriefId(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="cosmic-enter relative w-full max-w-2xl max-h-[85vh] max-h-[85dvh] overflow-y-auto overscroll-contain pb-[env(safe-area-inset-bottom)] border border-white/[0.14] bg-[#091628] text-white shadow-2xl"
          >
            <span
              aria-hidden="true"
              className="block h-[3px] w-full bg-gradient-to-r from-[#E04F5F] via-[#E8B84B] to-[#5A9BD5]"
            />
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-white/[0.08] bg-[#091628]/95 backdrop-blur-sm">
              <span className="font-heading text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-[#E8B84B] min-w-0">
                {t("blog.modalTag", "Product Brief")} ·{" "}
                {selectedBrief.categoryLabel} · {selectedBrief.date}
              </span>
              <button
                type="button"
                onClick={() => setSelectedBriefId(null)}
                className="inline-flex h-11 w-11 items-center justify-center border border-white/[0.14] text-[#CBD5E1] hover:border-[#5A9BD5] hover:text-white transition-colors cursor-pointer shrink-0"
                aria-label={t("blog.modalCloseAria", "Close product brief")}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-8 space-y-5">
              <h2
                id="brief-modal-title"
                className="font-heading text-xl sm:text-3xl font-black uppercase text-white leading-snug break-words"
              >
                {selectedBrief.title}
              </h2>

              <p className="text-xs text-slate-400">
                {t("blog.byAuthor", "By")} {selectedBrief.author}
              </p>

              <div className="relative h-48 sm:h-52 w-full overflow-hidden border border-white/[0.08]">
                <Image
                  src={selectedBrief.image}
                  alt={selectedBrief.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 640px"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="space-y-4 text-sm sm:text-[15px] text-[#CBD5E1] leading-relaxed">
                {selectedBrief.fullBrief.map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={localizePath("/contact/")}
                  className="inline-flex min-h-[44px] items-center gap-1.5 font-heading text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#E8B84B] hover:text-white transition-colors"
                >
                  {t("blog.modalInquire", "Inquire about this pilot track")}
                  <ArrowRight
                    className="h-3.5 w-3.5 rtl:rotate-180"
                    aria-hidden="true"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedBriefId(null)}
                  className="cosmic-btn-outline min-h-[44px] px-4 py-2 text-[11px] cursor-pointer"
                >
                  {t("blog.modalCloseBtn", "Close Brief")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
