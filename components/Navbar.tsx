"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useI18n } from "@/components/I18nContext";

const PRIMARY_NAV_LINKS = [
  { key: "navbar.about", fallback: "About", href: "/about/" },
  { key: "navbar.verticals", fallback: "Verticals", href: "/verticals/" },
  { key: "navbar.finance", fallback: "Finance", href: "/finance/" },
  { key: "navbar.skills", fallback: "Skills", href: "/skills/" },
];

const DRAWER_LINKS = [
  { key: "navbar.drawerHome", fallback: "Home", href: "/", num: "01" },
  {
    key: "navbar.drawerAbout",
    fallback: "About & Manifesto",
    href: "/about/",
    num: "02",
  },
  {
    key: "navbar.drawerVerticals",
    fallback: "Our Verticals",
    href: "/verticals/",
    num: "03",
  },
  {
    key: "navbar.drawerFinance",
    fallback: "Finance & Academy",
    href: "/finance/",
    num: "04",
  },
  {
    key: "navbar.drawerSkills",
    fallback: "Skills & Tech",
    href: "/skills/",
    num: "05",
  },
  {
    key: "navbar.drawerBlog",
    fallback: "Product Briefs",
    href: "/blog/",
    num: "06",
  },
  {
    key: "navbar.drawerSitemap",
    fallback: "Website Map",
    href: "/sitemap/",
    num: "07",
  },
  {
    key: "navbar.drawerContact",
    fallback: "Contact Us",
    href: "/contact/",
    num: "08",
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname() || "/";
  const { locale, localizePath, switchLocaleHref, t } = useI18n();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Lock background scroll cleanly when mobile navigation drawer is open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const isLinkActive = (href: string) => {
    const localized = localizePath(href);
    const normalizedPath = pathname.endsWith("/") ? pathname : `${pathname}/`;
    const normalizedHref = localized.endsWith("/")
      ? localized
      : `${localized}/`;
    return normalizedPath === normalizedHref;
  };

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full glass-nav bg-[#050D1A]/95 backdrop-blur-md border-b border-white/10 pt-[env(safe-area-inset-top)]">
      <div className="mx-auto max-w-7xl px-3 min-[375px]:px-4 sm:px-6 lg:px-8">
        <div className="flex lg:grid lg:grid-cols-3 h-16 sm:h-[72px] items-center justify-between gap-2 sm:gap-4">
          {/* Start Zone: Touch-Safe Menu Trigger + Clean Desktop Nav Links */}
          <div className="flex items-center gap-4 xl:gap-6 shrink-0">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center sm:justify-start gap-2 -ms-1.5 px-2 text-xs font-heading font-bold uppercase tracking-[0.14em] text-slate-200 hover:text-[#5A9BD5] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
              aria-label={t("navbar.toggleAria", "Toggle navigation menu")}
              aria-expanded={isOpen}
            >
              {isOpen ? (
                <X className="h-5 w-5 text-[#5A9BD5]" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5 text-[#E8B84B]" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {isOpen
                  ? t("navbar.close", "Close")
                  : t("navbar.menu", "Menu")}
              </span>
            </button>

            <nav
              className="hidden xl:flex items-center gap-6 border-s border-white/[0.1] ps-6"
              aria-label={t("navbar.primaryNavAria", "Primary navigation")}
            >
              {PRIMARY_NAV_LINKS.map((link) => {
                const active = isLinkActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={localizePath(link.href)}
                    onClick={closeMenu}
                    className={`inline-flex min-h-[44px] items-center text-[11px] font-heading font-bold uppercase tracking-[0.15em] transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      active
                        ? "text-[#E8B84B]"
                        : "text-slate-300 hover:text-white"
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    {t(link.key, link.fallback)}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Center Zone: Circular Cropped Al Nibras Emblem & Wordmark */}
          <div className="flex items-center justify-center min-w-0">
            <Link
              href={localizePath("/")}
              onClick={closeMenu}
              className="inline-flex min-h-[44px] items-center gap-2 sm:gap-2.5 group shrink-0 px-1"
            >
              <div className="relative aspect-square w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-full overflow-hidden [clip-path:circle(50%_at_50%_50%)]">
                <Image
                  src="/al-nibras-logo.png"
                  alt={
                    locale === "ur"
                      ? "النبراس گروپ — دائرہ نما لوگو"
                      : "Al Nibras Group — Circular Emblem Logo"
                  }
                  fill
                  sizes="36px"
                  className="object-cover object-center scale-[1.03]"
                  referrerPolicy="no-referrer"
                  priority
                />
              </div>
              <span className="font-heading text-[11px] min-[375px]:text-xs sm:text-sm font-extrabold uppercase tracking-[0.12em] sm:tracking-[0.2em] text-white group-hover:text-[#E8B84B] transition-colors duration-150 whitespace-nowrap">
                {t("navbar.shortBrand", "Al Nibras")}
              </span>
            </Link>
          </div>

          {/* End Zone: Touch-Safe SSR Language Switcher + Direct Contact Link */}
          <div className="flex items-center justify-end gap-1.5 min-[400px]:gap-3 sm:gap-5 shrink-0">
            <Link
              href={switchLocaleHref}
              onClick={closeMenu}
              hrefLang={locale === "en" ? "ur" : "en"}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[11px] font-heading font-bold uppercase tracking-[0.12em] text-slate-200 hover:text-[#E8B84B] transition-colors duration-150 whitespace-nowrap cursor-pointer px-2.5 border border-white/[0.14] hover:border-[#E8B84B]/60 bg-[#0C1B30]/60"
              aria-label={
                locale === "en"
                  ? t("navbar.switchToUrAria", "Switch to Urdu")
                  : t("navbar.switchToEnAria", "Switch to English")
              }
            >
              {locale === "en" ? "اردو" : "EN"}
            </Link>

            <Link
              href={localizePath("/contact/")}
              onClick={closeMenu}
              className="hidden min-[420px]:inline-flex min-h-[44px] items-center gap-1.5 px-2 text-[11px] font-heading font-bold uppercase tracking-[0.14em] text-white hover:text-[#5A9BD5] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>{t("navbar.contact", "Contact")}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-[#5A9BD5] rtl:-scale-x-100"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Architectural Cosmic Navigation Drawer */}
      {isOpen && (
        <div
          className="cosmic-enter border-t border-white/10 bg-[#050D1A]/98 backdrop-blur-xl max-h-[calc(100dvh-4rem-env(safe-area-inset-top))] overflow-y-auto overscroll-contain pb-[env(safe-area-inset-bottom)]"
          style={{ WebkitBackdropFilter: "blur(20px)" }}
        >
          <nav
            className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8"
            aria-label={t("navbar.fullDirAria", "Full navigation directory")}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.08] border border-white/[0.08]">
              {DRAWER_LINKS.map((item) => {
                const active = isLinkActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={localizePath(item.href)}
                    onClick={closeMenu}
                    className={`group flex min-h-[54px] items-center justify-between p-4 sm:p-5 bg-[#091628] hover:bg-[#0C1B30] transition-colors duration-150 ${
                      active ? "text-[#E8B84B]" : "text-white"
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    <div className="flex items-baseline gap-3 min-w-0">
                      <span
                        dir="ltr"
                        className="font-mono text-[11px] text-[#5A9BD5] tabular-nums shrink-0"
                      >
                        {item.num}
                      </span>
                      <span className="font-heading text-xs font-bold uppercase tracking-[0.14em] group-hover:text-[#5A9BD5] transition-colors break-words">
                        {t(item.key, item.fallback)}
                      </span>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 text-slate-500 group-hover:text-[#E8B84B] transition-colors shrink-0 rtl:-scale-x-100"
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
