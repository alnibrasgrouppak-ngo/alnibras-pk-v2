import {
  BASE_URL,
  PAGE_METADATA,
  getPublicUrls,
  type PublicPageKey,
  type SiteLocale,
} from "@/lib/seo";
import {
  SITE_LAST_UPDATED,
  getFinanceFaqs,
  getHomeFaqs,
} from "@/lib/aeo-content";

const RAW_SOCIAL_PROFILES: Array<string | undefined> = [
  "https://www.linkedin.com/company/alnibrasgroup/",
  "https://www.facebook.com/alnibrasorg",
  "https://x.com/AlNibrasGroup",
  "https://www.instagram.com/alnibrasgroup",
];

export const VERIFIED_SOCIAL_PROFILES: string[] = RAW_SOCIAL_PROFILES.filter(
  (url): url is string =>
    typeof url === "string" &&
    url.trim().length > 0 &&
    url.startsWith("https://")
);

export const ORG_ID = `${BASE_URL}/#organization`;
export const FOUNDER_ID = `${BASE_URL}/#founder`;
export const WEBSITE_ID = `${BASE_URL}/#website`;

const BREADCRUMB_LABELS: Record<SiteLocale, Record<PublicPageKey, string>> = {
  en: {
    home: "Home",
    about: "About Us",
    verticals: "Core Verticals",
    finance: "Al Nibras Finance",
    skills: "Capabilities & Student Operators",
    blog: "Product Briefs",
    contact: "Contact",
    sitemap: "Website Map",
  },
  ur: {
    home: "ہوم",
    about: "ہمارے بارے میں",
    verticals: "بنیادی شعبہ جات",
    finance: "النبراس فنانس",
    skills: "عملی صلاحیتیں",
    blog: "پروڈکٹ بریفس",
    contact: "رابطہ",
    sitemap: "ویب سائٹ میپ",
  },
};

export function buildRootGraphJsonLd(locale: SiteLocale) {
  const isUr = locale === "ur";

  const organizationNode = {
    "@type": ["Organization", "EducationalOrganization"],
    "@id": ORG_ID,
    name: "Al Nibras Group",
    alternateName: "النبراس گروپ",
    url: `${BASE_URL}/`,
    logo: {
      "@type": "ImageObject",
      "@id": `${BASE_URL}/#logo`,
      url: `${BASE_URL}/al-nibras-logo.png`,
      contentUrl: `${BASE_URL}/al-nibras-logo.png`,
      width: 512,
      height: 512,
      caption: "Al Nibras Group Circular Emblem Logo",
    },
    image: `${BASE_URL}/al-nibras-logo.png`,
    description: PAGE_METADATA[locale].home.description,
    email: "info@alnibras.pk",
    telephone: "+92-331-2627716",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lahore",
      addressRegion: "Punjab",
      addressCountry: "PK",
    },
    areaServed: {
      "@type": "Country",
      name: "Pakistan",
    },
    founder: {
      "@id": FOUNDER_ID,
    },
    knowsAbout: [
      "Foundational Education in Pakistan",
      "Islamic Financial Literacy for Families",
      "Simulated Learning Ledger",
      "Youth Digital Skills and AI Literacy",
      "Social Enterprise Ecosystem",
    ],
    ...(VERIFIED_SOCIAL_PROFILES.length > 0
      ? { sameAs: VERIFIED_SOCIAL_PROFILES }
      : {}),
  };

  const founderNode = {
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: "Faizan Gillani",
    alternateName: "فیضان گیلانی",
    jobTitle: isUr ? "بانی، النبراس گروپ" : "Founder",
    worksFor: {
      "@id": ORG_ID,
    },
    image: {
      "@type": "ImageObject",
      url: `${BASE_URL}/founder.jpg`,
      caption: "Faizan Gillani — Founder, Al Nibras Group",
    },
    url: isUr ? `${BASE_URL}/ur/about/` : `${BASE_URL}/about/`,
    homeLocation: {
      "@type": "Place",
      name: "Lahore, Punjab, Pakistan",
    },
  };

  const websiteNode = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: "Al Nibras Group",
    alternateName: "النبراس گروپ",
    url: `${BASE_URL}/`,
    inLanguage: ["en", "ur"],
    description: PAGE_METADATA[locale].home.description,
    publisher: {
      "@id": ORG_ID,
    },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [organizationNode, founderNode, websiteNode],
  };
}

export function buildPageGraphJsonLd(
  locale: SiteLocale,
  page: PublicPageKey
) {
  const isUr = locale === "ur";
  const inLanguage = isUr ? "ur-PK" : "en-US";
  const copy = PAGE_METADATA[locale][page];
  const urls = getPublicUrls(page);
  const homeUrls = getPublicUrls("home");
  const canonicalUrl = isUr ? urls.ur : urls.en;
  const homeUrl = isUr ? homeUrls.ur : homeUrls.en;
  const siteName = isUr ? "النبراس گروپ" : "Al Nibras Group";
  const pageTitle = copy.absoluteTitle
    ? copy.title
    : `${copy.title} | ${siteName}`;

  const pageTypes: string[] = ["WebPage"];
  if (page === "about") pageTypes.push("AboutPage");
  if (page === "contact") pageTypes.push("ContactPage");
  if (page === "blog") pageTypes.push("CollectionPage");

  const webPageNode: Record<string, unknown> = {
    "@type": pageTypes.length === 1 ? pageTypes[0] : pageTypes,
    "@id": `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: pageTitle,
    description: copy.description,
    inLanguage,
    datePublished: "2026-01-15",
    dateModified: SITE_LAST_UPDATED,
    isPartOf: {
      "@id": WEBSITE_ID,
    },
    about: {
      "@id": ORG_ID,
    },
    author: {
      "@id": FOUNDER_ID,
    },
    publisher: {
      "@id": ORG_ID,
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url:
        page === "about"
          ? `${BASE_URL}/founder.jpg`
          : `${BASE_URL}/og-image.jpg`,
    },
  };

  const graph: Array<Record<string, unknown>> = [webPageNode];

  if (page !== "home") {
    const breadcrumbId = `${canonicalUrl}#breadcrumb`;
    webPageNode.breadcrumb = { "@id": breadcrumbId };
    graph.push({
      "@type": "BreadcrumbList",
      "@id": breadcrumbId,
      inLanguage,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: BREADCRUMB_LABELS[locale].home,
          item: homeUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: BREADCRUMB_LABELS[locale][page],
          item: canonicalUrl,
        },
      ],
    });
  }

  if (page === "home") {
    const homeFaqs = getHomeFaqs(locale);
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      inLanguage,
      isPartOf: { "@id": `${canonicalUrl}#webpage` },
      mainEntity: homeFaqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    });

    graph.push({
      "@type": "HowTo",
      "@id": `${canonicalUrl}#howto`,
      inLanguage,
      name: isUr
        ? "النبراس اسکول ٹو بزنس ایکوسسٹم کیسے کام کرتا ہے"
        : "How the Al Nibras School-to-Business Ecosystem Works",
      description: isUr
        ? "پاکستان میں بنیادی تعلیم، خاندانی مالیاتی خواندگی اور تکنیکی مہارتوں کو جوڑنے والا مرحلہ وار تعلیمی ڈھانچہ۔"
        : "Step-by-step architecture connecting foundational education, family Islamic financial literacy, and youth technical skills in Pakistan.",
      step: isUr
        ? [
            {
              "@type": "HowToStep",
              position: 1,
              name: "اسکول کا مرحلہ",
              text: "مصطفائی اسکول سسٹم بنیادی پرائمری تعلیم اور جدید ڈیجیٹل خواندگی فراہم کرتا ہے۔",
            },
            {
              "@type": "HowToStep",
              position: 2,
              name: "مالیاتی تعلیم کا مرحلہ",
              text: "خاندان والدین کی نگرانی میں نقلی تعلیمی لیجر کے ذریعے بجٹ، بچت اور اسلامی مالیات کے بنیادی اصول سیکھتے ہیں۔",
            },
            {
              "@type": "HowToStep",
              position: 3,
              name: "عملی مہارتوں کا مرحلہ",
              text: "اسٹوڈنٹ آپریٹرز پروگرام سینئر طلباء کو رہنمائی میں تکنیکی ورک فلوز کی تربیت دیتا ہے۔",
            },
            {
              "@type": "HowToStep",
              position: 4,
              name: "پائیداری کا مرحلہ",
              text: "پائیدار انٹرپرائز سرگرمیاں تعلیمی ایکوسسٹم کی معاونت اور توسیع میں مدد دیتی ہیں۔",
            },
          ]
        : [
            {
              "@type": "HowToStep",
              position: 1,
              name: "School Stage",
              text: "Mustafai School System delivers primary education and modern digital literacy orientation.",
            },
            {
              "@type": "HowToStep",
              position: 2,
              name: "Finance Learning Stage",
              text: "Families use our parent-supervised simulated learning ledger to practice budgeting, saving, and Islamic finance fundamentals.",
            },
            {
              "@type": "HowToStep",
              position: 3,
              name: "Business & Skills Stage",
              text: "Student Operators Program and ANG AI Edu train senior learners in mentored technical execution workflows.",
            },
            {
              "@type": "HowToStep",
              position: 4,
              name: "Reinvestment Stage",
              text: "Sustainable enterprise operations help support and expand the learning ecosystem.",
            },
          ],
    });
  }

  if (page === "about") {
    webPageNode.mainEntity = { "@id": ORG_ID };
  }

  if (page === "finance") {
    const financeFaqs = getFinanceFaqs(locale);
    graph.push({
      "@type": "WebApplication",
      "@id": `${canonicalUrl}#app`,
      name: isUr
        ? "النبراس فنانس اینڈ اکیڈمی (پائلٹ)"
        : "Al Nibras Finance & Academy (Pilot)",
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      inLanguage: ["en", "ur"],
      isAccessibleForFree: true,
      url: canonicalUrl,
      description: copy.description,
      provider: { "@id": ORG_ID },
      creator: { "@id": FOUNDER_ID },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "PKR",
      },
    });

    graph.push({
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      inLanguage,
      isPartOf: { "@id": `${canonicalUrl}#webpage` },
      mainEntity: financeFaqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    });
  }

  if (page === "blog") {
    const briefTitles = isUr
      ? [
          {
            id: "brief-1",
            headline:
              "النبراس گروپ کا تعارف: تعلیم، مالیاتی خواندگی اور عملی مہارتوں کا ربط",
            description:
              "لاہور میں النبراس گروپ کے پائلٹ ڈھانچے اور این جی او و کمرشل ٹریکس کی علیحدگی پر تعارفی بریف۔",
            image: `${BASE_URL}/al-nibras-hero-banner.png`,
          },
          {
            id: "brief-2",
            headline:
              "النبراس فنانس اینڈ اکیڈمی: فیملی پائلٹ اور نقلی تعلیمی لیجر کا جائزہ",
            description:
              "والدین کی نگرانی میں نقلی تعلیمی لیجر اور اردو و انگریزی میں اسلامی مالیاتی اسباق کا طریقہ کار۔",
            image: `${BASE_URL}/finance-mockup.png`,
          },
          {
            id: "brief-3",
            headline: "ANG AI Edu: ڈیجیٹل مہارتوں اور AI تعلیم کا الگ ٹریک",
            description:
              "طلباء اور بالغ سیکھنے والوں کے لیے منظم اسباق، جانچ کے معیار اور عملی پروجیکٹ ٹریک کا تعارف۔",
            image: `${BASE_URL}/technology-operators.png`,
          },
        ]
      : [
          {
            id: "brief-1",
            headline:
              "Al Nibras Group Overview: Connecting Education, Financial Literacy & Practical Skills",
            description:
              "An introductory brief on Al Nibras Group's Lahore-based pilot architecture and why NGO education records and commercial product tracks stay strictly separate.",
            image: `${BASE_URL}/al-nibras-hero-banner.png`,
          },
          {
            id: "brief-2",
            headline:
              "Al Nibras Finance & Academy: Inside the Family Pilot & Simulated Learning Ledger",
            description:
              "How our parent-supervised simulated ledger, family goal tracker, and bilingual English/Urdu Islamic finance lessons work without real-money custody.",
            image: `${BASE_URL}/finance-mockup.png`,
          },
          {
            id: "brief-3",
            headline: "ANG AI Edu: Focused Digital Skills & AI Learning Track",
            description:
              "An overview of our separate learning management track for students and adults covering structured lessons, deterministic quizzes, and completion standards.",
            image: `${BASE_URL}/technology-operators.png`,
          },
        ];

    for (const brief of briefTitles) {
      graph.push({
        "@type": "Article",
        "@id": `${canonicalUrl}#${brief.id}`,
        headline: brief.headline,
        description: brief.description,
        image: brief.image,
        inLanguage,
        datePublished: "2026-11-01",
        dateModified: SITE_LAST_UPDATED,
        author: { "@id": FOUNDER_ID },
        publisher: { "@id": ORG_ID },
        mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
      });
    }
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
