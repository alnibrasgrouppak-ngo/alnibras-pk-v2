"use client";

import { createContext, useContext, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import en from "@/dictionaries/en.json";
import ur from "@/dictionaries/ur.json";

export type Locale = "en" | "ur";
type Dictionary = Record<string, unknown>;

interface I18nContextType {
  locale: Locale;
  isRtl: boolean;
  setLocale: (locale: Locale) => void;
  localizePath: (href: string) => string;
  switchLocaleHref: string;
  t: (key: string, fallback?: string) => string;
  dictionaries: Record<Locale, Dictionary>;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);
const dictionaries: Record<Locale, Dictionary> = { en, ur };

export function localizeHref(href: string, locale: Locale): string {
  if (
    !href ||
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:")
  ) {
    return href;
  }

  if (href.startsWith("#")) {
    return locale === "ur" ? `/ur/${href}` : `/${href}`;
  }

  const [rawPath, hashPart] = href.split("#");
  const hash = hashPart ? `#${hashPart}` : "";

  if (rawPath.startsWith("/internal") || rawPath.startsWith("/api")) {
    return `${rawPath}${hash}`;
  }

  // Strip any existing /ur prefix to normalize base path
  let basePath = rawPath;
  if (basePath === "/ur" || basePath === "/ur/") {
    basePath = "/";
  } else if (basePath.startsWith("/ur/")) {
    basePath = basePath.slice(3);
  }

  // Ensure leading and trailing slash
  if (!basePath.startsWith("/")) {
    basePath = `/${basePath}`;
  }
  if (!basePath.endsWith("/") && !basePath.includes(".")) {
    basePath = `${basePath}/`;
  }

  if (locale === "ur") {
    return basePath === "/" ? `/ur/${hash}` : `/ur${basePath}${hash}`;
  }

  return `${basePath}${hash}`;
}

export function getSwitchLocaleHref(
  pathname: string,
  targetLocale: Locale
): string {
  const cleanPath = pathname || "/";
  if (cleanPath.startsWith("/internal")) {
    return targetLocale === "ur" ? "/ur/" : "/";
  }
  return localizeHref(cleanPath, targetLocale);
}

export function I18nProvider({
  initialLocale = "en",
  children,
}: {
  initialLocale?: Locale;
  children: React.ReactNode;
}) {
  const pathname = usePathname() || (initialLocale === "ur" ? "/ur/" : "/");
  const router = useRouter();

  // Derive active locale deterministically from server-seeded root layout locale or /ur route prefix
  const locale: Locale =
    initialLocale === "ur" ||
    pathname === "/ur" ||
    pathname.startsWith("/ur/")
      ? "ur"
      : "en";
  const isRtl = locale === "ur";

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute("lang", locale);
    html.setAttribute("dir", isRtl ? "rtl" : "ltr");
    html.setAttribute("translate", "no");
  }, [locale, isRtl]);

  const setLocale = (newLocale: Locale) => {
    const targetHref = getSwitchLocaleHref(pathname, newLocale);
    router.push(targetHref);
  };

  const localizePath = (href: string) => localizeHref(href, locale);
  const switchLocaleHref = getSwitchLocaleHref(
    pathname,
    locale === "en" ? "ur" : "en"
  );

  const t = (key: string, fallback?: string): string => {
    const parts = key.split(".");
    let current: unknown = dictionaries[locale] || dictionaries.en;
    for (const part of parts) {
      if (
        current &&
        typeof current === "object" &&
        part in (current as Record<string, unknown>)
      ) {
        current = (current as Record<string, unknown>)[part];
      } else {
        return fallback || key;
      }
    }
    return typeof current === "string" ? current : fallback || key;
  };

  return (
    <I18nContext.Provider
      value={{
        locale,
        isRtl,
        setLocale,
        localizePath,
        switchLocaleHref,
        t,
        dictionaries,
      }}
    >
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return context;
}
