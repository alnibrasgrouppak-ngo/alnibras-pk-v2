"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/components/I18nContext";

export default function Footer() {
  const { locale, localizePath, t } = useI18n();

  return (
    <footer className="relative w-full bg-[#040A15] text-slate-200 border-t border-white/[0.08] pt-16 pb-[calc(4rem+env(safe-area-inset-bottom))] px-4 sm:px-6 lg:px-8 overflow-x-clip">
      {/* Subtle Architectural Center Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 start-1/2 w-px bg-white/[0.04]"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-white/[0.08]">
          {/* Column 1: Brand & Social */}
          <div className="flex flex-col space-y-4">
            <Link
              href={localizePath("/")}
              className="flex items-center gap-3 group self-start min-h-[44px]"
            >
              <div className="relative aspect-square w-10 h-10 shrink-0 rounded-full overflow-hidden [clip-path:circle(50%_at_50%_50%)]">
                <Image
                  src="/al-nibras-logo.png"
                  alt={
                    locale === "ur"
                      ? "النبراس گروپ — دائرہ نما لوگو"
                      : "Al Nibras Group — Circular Emblem Logo"
                  }
                  fill
                  sizes="40px"
                  className="object-cover object-center scale-[1.03]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-heading text-sm font-extrabold uppercase tracking-[0.18em] text-white group-hover:text-[#E8B84B] transition-colors duration-150">
                {t("navbar.title", "Al Nibras Group")}
              </span>
            </Link>
            <p className="text-sm text-slate-400 max-w-xs leading-relaxed">
              {t("footer.desc")}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href="https://www.facebook.com/alnibrasorg"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center border border-white/[0.12] bg-[#0C1B30]/75 text-slate-300 hover:text-[#5A9BD5] hover:border-[#5A9BD5] transition-colors duration-150"
                aria-label="Follow Al Nibras Group on Facebook"
              >
                <svg
                  className="h-4 w-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.8c4.56-.93 8-4.96 8-9.8z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/alnibrasgroup/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center border border-white/[0.12] bg-[#0C1B30]/75 text-slate-300 hover:text-[#5A9BD5] hover:border-[#5A9BD5] transition-colors duration-150"
                aria-label="Follow Al Nibras Group on LinkedIn"
              >
                <svg
                  className="h-4 w-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href="https://x.com/AlNibrasGroup"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center border border-white/[0.12] bg-[#0C1B30]/75 text-slate-300 hover:text-[#5A9BD5] hover:border-[#5A9BD5] transition-colors duration-150"
                aria-label="Follow Al Nibras Group on X"
              >
                <svg
                  className="h-4 w-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/alnibrasgroup"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center border border-white/[0.12] bg-[#0C1B30]/75 text-slate-300 hover:text-[#5A9BD5] hover:border-[#5A9BD5] transition-colors duration-150"
                aria-label="Follow Al Nibras Group on Instagram"
              >
                <svg
                  className="h-4 w-4 stroke-current fill-none"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Ecosystem Navigation */}
          <div className="flex flex-col space-y-3.5">
            <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-[#E8B84B]">
              {t("footer.navTitle")}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href={localizePath("/")}
                  className="text-slate-300 hover:text-[#5A9BD5] transition-colors duration-150"
                >
                  {t("footer.homeHub")}
                </Link>
              </li>
              <li>
                <Link
                  href={localizePath("/about/")}
                  className="text-slate-300 hover:text-[#5A9BD5] transition-colors duration-150"
                >
                  {t("footer.founderVision")}
                </Link>
              </li>
              <li>
                <Link
                  href={localizePath("/verticals/")}
                  className="text-slate-300 hover:text-[#5A9BD5] transition-colors duration-150"
                >
                  {t("footer.operationalVerticals")}
                </Link>
              </li>
              <li>
                <Link
                  href={localizePath("/finance/")}
                  className="text-slate-300 hover:text-[#5A9BD5] transition-colors duration-150"
                >
                  {t("footer.financeApp")}
                </Link>
              </li>
              <li>
                <Link
                  href={localizePath("/sitemap/")}
                  className="text-slate-300 hover:text-[#5A9BD5] transition-colors duration-150"
                >
                  {t("footer.websiteMap", "Website Map")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Insights & Connect */}
          <div className="flex flex-col space-y-3.5">
            <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-[#E8B84B]">
              {t("footer.connectTitle")}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href={localizePath("/skills/")}
                  className="text-slate-300 hover:text-[#5A9BD5] transition-colors duration-150"
                >
                  {t("footer.groupCapabilities")}
                </Link>
              </li>
              <li>
                <Link
                  href={localizePath("/blog/")}
                  className="text-slate-300 hover:text-[#5A9BD5] transition-colors duration-150"
                >
                  {t("footer.editorialInsights")}
                </Link>
              </li>
              <li>
                <Link
                  href={localizePath("/contact/")}
                  className="text-slate-300 hover:text-[#5A9BD5] transition-colors duration-150"
                >
                  {t("footer.connectStrategically")}
                </Link>
              </li>
              <li>
                <a
                  href="https://al-nibras-finance.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-[#5A9BD5] transition-colors duration-150"
                >
                  {t("footer.liveFinanceAlpha")}
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-[#5A9BD5]"
                    aria-hidden="true"
                  />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & HQ */}
          <div className="flex flex-col space-y-3.5">
            <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-[#E8B84B]">
              {t("footer.hqTitle", "Headquarters")}
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>{t("footer.hqCity", "Lahore, Punjab, Pakistan")}</li>
              <li>
                <a
                  href="mailto:info@alnibras.pk"
                  dir="ltr"
                  className="inline-block text-[#5A9BD5] hover:underline"
                >
                  info@alnibras.pk
                </a>
              </li>
              <li>
                <span dir="ltr" className="inline-block tabular-nums">
                  +92 331 262 7716
                </span>
              </li>
            </ul>
            <div className="pt-3 border-t border-white/[0.08] space-y-1 text-xs text-slate-400">
              <p>{t("footer.hqPilotNote", "Pilot-Stage Social Enterprise, Lahore")}</p>
              <p>{t("footer.hqFounder", "Founder: Faizan Gillani")}</p>
            </div>
          </div>
        </div>

        {/* Quiet Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-xs text-slate-400 gap-4">
          <p className="text-center sm:text-start leading-relaxed">
            {t("footer.rights")}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-heading uppercase tracking-[0.12em] text-[11px]">
            <Link
              href={localizePath("/sitemap/")}
              className="inline-flex min-h-[44px] items-center hover:text-[#5A9BD5] transition-colors duration-150"
            >
              {t("footer.sitemap")}
            </Link>
            <span aria-hidden="true" className="text-slate-600">
              /
            </span>
            <Link
              href={localizePath("/#faq")}
              className="inline-flex min-h-[44px] items-center hover:text-[#5A9BD5] transition-colors duration-150"
            >
              {t("footer.faq", "FAQ")}
            </Link>
            <span aria-hidden="true" className="text-slate-600">
              /
            </span>
            <Link
              href={localizePath("/contact/")}
              className="inline-flex min-h-[44px] items-center hover:text-[#5A9BD5] transition-colors duration-150"
            >
              {t("footer.privacy")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
