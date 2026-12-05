import type { Metadata, Viewport } from "next";
import { SITE_LAST_UPDATED } from "@/lib/aeo-content";

export { SITE_LAST_UPDATED };

export const sharedViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#050D1A",
};

export type SiteLocale = "en" | "ur";

export type PublicPageKey =
  | "home"
  | "about"
  | "verticals"
  | "finance"
  | "skills"
  | "blog"
  | "contact"
  | "sitemap";

export const BASE_URL = "https://alnibras.pk";

export interface PageMetaCopy {
  path: string;
  title: string;
  absoluteTitle?: boolean;
  description: string;
  ogAlt: string;
}

export const PAGE_METADATA: Record<SiteLocale, Record<PublicPageKey, PageMetaCopy>> = {
  en: {
    home: {
      path: "/",
      title: "Al Nibras Group — Pakistan's School-to-Business Ecosystem",
      absoluteTitle: true,
      description:
        "Al Nibras Group is a Lahore-based social enterprise ecosystem connecting foundational education, family Islamic financial literacy, and youth technology skills.",
      ogAlt: "Al Nibras Group — Lahore Social Enterprise Ecosystem",
    },
    about: {
      path: "/about/",
      title: "About Us & Founder Vision",
      description:
        "Meet Faizan Gillani and explore Al Nibras Group's Lahore pilot connecting primary schooling, family financial literacy, and youth digital skills.",
      ogAlt: "About Al Nibras Group and Founder Faizan Gillani",
    },
    verticals: {
      path: "/verticals/",
      title: "Core Verticals: Education, Finance & Tech",
      description:
        "See how Al Nibras Education, Al Nibras Finance & Academy, and Al Nibras Technology connect into one ring-fenced social enterprise ecosystem in Pakistan.",
      ogAlt: "Al Nibras Group Core Verticals",
    },
    finance: {
      path: "/finance/",
      title: "Al Nibras Finance — Family Financial Learning Platform",
      description:
        "Explore Al Nibras Finance & Academy, a parent-supervised Islamic financial literacy platform and simulated learning ledger for families in Pakistan.",
      ogAlt: "Al Nibras Finance & Academy Simulated Learning Ledger",
    },
    skills: {
      path: "/skills/",
      title: "Capabilities & Student Operators",
      description:
        "Explore Al Nibras Group's ANG AI Edu and Student Operators capabilities across workflow automation, Next.js web engineering, and financial learning design.",
      ogAlt: "Al Nibras Group Capabilities & Student Operators",
    },
    blog: {
      path: "/blog/",
      title: "Product Briefs & Pilot Updates",
      description:
        "Read official introductory product briefs and 2026 pilot updates covering Al Nibras Group, Al Nibras Finance & Academy, and ANG AI Edu.",
      ogAlt: "Al Nibras Group Product Briefs & Pilot Updates",
    },
    contact: {
      path: "/contact/",
      title: "Contact & Partner With Us",
      description:
        "Connect with Al Nibras Group in Lahore to join the family financial literacy pilot, collaborate on school programs, or mentor Pakistani youth.",
      ogAlt: "Contact Al Nibras Group Lahore HQ",
    },
    sitemap: {
      path: "/sitemap/",
      title: "Section Wise Website Map",
      description:
        "Interactive section-wise website map for Al Nibras Group — browse Home, About, Verticals, Finance App, Capabilities, Product Briefs, and Contact pages.",
      ogAlt: "Al Nibras Group Section Wise Website Map",
    },
  },
  ur: {
    home: {
      path: "/ur/",
      title: "النبراس گروپ — پاکستان کا اسکول سے عملی مہارتوں تک تعلیمی ایکوسسٹم",
      absoluteTitle: true,
      description:
        "النبراس گروپ لاہور میں قائم ایک سوشل انٹرپرائز ایکوسسٹم ہے جو بنیادی تعلیم، خاندانی اسلامی مالیاتی خواندگی اور نوجوانوں کی ڈیجیٹل مہارتوں کو آپس میں جوڑتا ہے۔",
      ogAlt: "النبراس گروپ تعلیمی ایکوسسٹم لاہور",
    },
    about: {
      path: "/ur/about/",
      title: "ہمارے بارے میں اور بانی کا وژن",
      description:
        "بانی فیضان گیلانی اور لاہور میں النبراس گروپ کے مشن سے واقف ہوں جو بنیادی تعلیم، خاندانی مالیاتی خواندگی اور عملی مہارتوں کے منظم نظام پر کام کر رہا ہے۔",
      ogAlt: "النبراس گروپ — ہمارے بارے میں اور بانی فیضان گیلانی",
    },
    verticals: {
      path: "/ur/verticals/",
      title: "بنیادی شعبہ جات: تعلیم، مالیاتی خواندگی اور ٹیکنالوجی",
      description:
        "جانیں کہ النبراس ایجوکیشن، النبراس فنانس اور النبراس ٹیکنالوجی پاکستان میں کس طرح ایک مربوط تعلیمی اور سوشل انٹرپرائز نظام بناتے ہیں۔",
      ogAlt: "النبراس گروپ کے بنیادی شعبہ جات",
    },
    finance: {
      path: "/ur/finance/",
      title: "النبراس فنانس — خاندانی مالیاتی تعلیم کا پلیٹ فارم",
      description:
        "النبراس فنانس اینڈ اکیڈمی کا جائزہ لیں: پاکستان میں خاندانوں کے لیے والدین کی نگرانی میں اسلامی مالیاتی خواندگی اور نقلی تعلیمی لیجر پلیٹ فارم۔",
      ogAlt: "النبراس فنانس اینڈ اکیڈمی نقلی تعلیمی لیجر",
    },
    skills: {
      path: "/ur/skills/",
      title: "عملی صلاحیتیں اور اسٹوڈنٹ آپریٹرز",
      description:
        "ورک فلو آٹومیشن، Next.js ویب انجینئرنگ اور اسلامی مالیاتی تعلیم کے پروڈکٹ ڈیزائن میں النبراس گروپ کی تکنیکی مہارتیں دیکھیں۔",
      ogAlt: "النبراس گروپ کی عملی صلاحیتیں",
    },
    blog: {
      path: "/ur/blog/",
      title: "پروڈکٹ بریفس اور پائلٹ اپ ڈیٹس",
      description:
        "النبراس گروپ، النبراس فنانس اینڈ اکیڈمی فیملی پائلٹ اور ANG AI Edu کے بارے میں مستند تعارفی بریفس اور پائلٹ اپ ڈیٹس پڑھیں۔",
      ogAlt: "النبراس گروپ پروڈکٹ بریفس",
    },
    contact: {
      path: "/ur/contact/",
      title: "رابطہ اور شراکت داری",
      description:
        "فیملی پائلٹ میں شمولیت، اسکول تعاون یا تکنیکی تربیتی پروگراموں کے لیے لاہور میں النبراس گروپ کی ٹیم سے براہِ راست رابطہ کریں۔",
      ogAlt: "النبراس گروپ سے رابطہ کریں",
    },
    sitemap: {
      path: "/ur/sitemap/",
      title: "سیکشن وار ویب سائٹ میپ",
      description:
        "النبراس گروپ کا انٹرایکٹو ویب سائٹ میپ — ہوم، ہمارے بارے میں، شعبہ جات، فنانس پلیٹ فارم، مہارتیں، پروڈکٹ بریفس اور رابطہ صفحات دیکھیں۔",
      ogAlt: "النبراس گروپ ویب سائٹ میپ",
    },
  },
};

export function getPublicUrls(page: PublicPageKey) {
  const enPath = PAGE_METADATA.en[page].path;
  const urPath = PAGE_METADATA.ur[page].path;
  return {
    en: `${BASE_URL}${enPath}`,
    ur: `${BASE_URL}${urPath}`,
    xDefault: `${BASE_URL}${enPath}`,
  };
}

const PLACEHOLDER_VERIFICATION_TOKENS = new Set([
  "google-search-console-verification-token",
  "0123456789ABCDEF0123456789ABCDEF",
  "your-google-site-verification-code",
  "your-bing-verification-code",
]);

function normalizeVerificationToken(
  value: string | undefined
): string | undefined {
  const token = value?.trim();
  if (!token || PLACEHOLDER_VERIFICATION_TOKENS.has(token)) {
    return undefined;
  }
  return token;
}

function buildSearchVerification(): Metadata["verification"] | undefined {
  const googleToken = normalizeVerificationToken(
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
  );
  const bingToken = normalizeVerificationToken(
    process.env.NEXT_PUBLIC_BING_VERIFICATION
  );

  if (!googleToken && !bingToken) {
    return undefined;
  }

  return {
    ...(googleToken ? { google: googleToken } : {}),
    ...(bingToken ? { other: { "msvalidate.01": bingToken } } : {}),
  };
}

export function buildRootMetadata(locale: SiteLocale): Metadata {
  const isUr = locale === "ur";
  const siteName = isUr ? "النبراس گروپ" : "Al Nibras Group";
  const home = PAGE_METADATA[locale].home;
  const urls = getPublicUrls("home");
  const verification = buildSearchVerification();

  return {
    metadataBase: new URL(BASE_URL),
    title: {
      default: home.title,
      template: `%s | ${siteName}`,
    },
    description: home.description,
    applicationName: "Al Nibras Group",
    authors: [{ name: "Faizan Gillani", url: `${BASE_URL}/about/` }],
    creator: "Faizan Gillani",
    publisher: siteName,
    ...(verification ? { verification } : {}),
    alternates: {
      types: {
        "text/plain": `${BASE_URL}/llms.txt`,
      },
    },
    other: {
      google: "notranslate",
      "geo.region": "PK-PB",
      "geo.placename": "Lahore",
      "geo.position": "31.5204;74.3587",
      ICBM: "31.5204, 74.3587",
      "msapplication-TileColor": "#050D1A",
    },
    openGraph: {
      type: "website",
      locale: isUr ? "ur_PK" : "en_US",
      alternateLocale: isUr ? ["en_US"] : ["ur_PK"],
      url: isUr ? urls.ur : urls.en,
      title: home.title,
      description: home.description,
      siteName,
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: home.ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: home.title,
      description: home.description,
      images: ["/og-image.jpg"],
      site: "@AlNibrasGroup",
      creator: "@AlNibrasGroup",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function buildPageMetadata(
  locale: SiteLocale,
  page: PublicPageKey
): Metadata {
  const isUr = locale === "ur";
  const siteName = isUr ? "النبراس گروپ" : "Al Nibras Group";
  const copy = PAGE_METADATA[locale][page];
  const urls = getPublicUrls(page);
  const canonicalUrl = isUr ? urls.ur : urls.en;
  const fullTitle = copy.absoluteTitle
    ? copy.title
    : `${copy.title} | ${siteName}`;

  return {
    title: copy.absoluteTitle ? { absolute: copy.title } : copy.title,
    description: copy.description,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: urls.en,
        ur: urls.ur,
        "x-default": urls.xDefault,
      },
      types: {
        "text/plain": `${BASE_URL}/llms.txt`,
      },
    },
    openGraph: {
      type: "website",
      locale: isUr ? "ur_PK" : "en_US",
      alternateLocale: isUr ? ["en_US"] : ["ur_PK"],
      url: canonicalUrl,
      title: fullTitle,
      description: copy.description,
      siteName,
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: copy.ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: copy.description,
      images: ["/og-image.jpg"],
      site: "@AlNibrasGroup",
      creator: "@AlNibrasGroup",
    },
  };
}
