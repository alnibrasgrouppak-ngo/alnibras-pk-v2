import enDict from "@/dictionaries/en.json";
import urDict from "@/dictionaries/ur.json";

export type AeoLocale = "en" | "ur";
export type SummaryPageKey = "home" | "about" | "verticals" | "finance" | "skills";

export const SITE_LAST_UPDATED = "2026-11-27";

export function formatLastUpdated(locale: AeoLocale): string {
  return locale === "ur" ? "27 نومبر 2026" : "November 27, 2026";
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export interface DirectAnswerConfig {
  kicker: string;
  heading: string;
  summary: string;
  scopeNote: string;
  attribution: string;
  updatedLabel: string;
  links: Array<{ href: string; label: string }>;
}

export interface ComparisonTableConfig {
  kicker: string;
  heading: string;
  sub: string;
  headers: string[];
  rows: string[][];
}

export function getHomeFaqs(locale: AeoLocale): FaqEntry[] {
  const dict = locale === "ur" ? urDict : enDict;
  const home = dict.home;

  return [
    { id: "faq-1", question: home.faqQ1, answer: home.faqA1 },
    { id: "faq-2", question: home.faqQ2, answer: home.faqA2 },
    { id: "faq-3", question: home.faqQ3, answer: home.faqA3 },
    { id: "faq-4", question: home.faqQ4, answer: home.faqA4 },
    { id: "faq-5", question: home.faqQ5, answer: home.faqA5 },
  ];
}

export function getFinanceFaqs(locale: AeoLocale): FaqEntry[] {
  if (locale === "ur") {
    return [
      {
        id: "finance-faq-1",
        question: "کیا النبراس فنانس ایک بینک ہے یا اصل رقم جمع کرتا ہے؟",
        answer:
          "نہیں۔ 2026 کے پائلٹ مرحلے میں النبراس فنانس اینڈ اکیڈمی صرف ایک تعلیمی پلیٹ فارم ہے جو والدین کی نگرانی میں نقلی تعلیمی لیجر (Simulated Learning Ledger) فراہم کرتا ہے۔ یہ بینک نہیں ہے اور نہ ہی حقیقی رقم، ڈپازٹ یا پیمنٹ کسٹڈی رکھتا ہے۔",
      },
      {
        id: "finance-faq-2",
        question: "پاکستان میں والدین اور بچے اس پائلٹ سے کیا سیکھتے ہیں؟",
        answer:
          "والدین اور بچے اردو اور انگریزی دونوں زبانوں میں ضرورت بمقابلہ خواہش، گھریلو بجٹ، باقاعدہ بچت، صدقہ و خیرات، اور سود سے پاک اسلامی مالیات کے بنیادی اصول محفوظ نقلی مشقوں کے ذریعے سیکھتے ہیں۔",
      },
      {
        id: "finance-faq-3",
        question: "والدین بچوں کی سرگرمی اور ڈیٹا پر کیسے کنٹرول رکھتے ہیں؟",
        answer:
          "پلیٹ فارم گارڈین فرسٹ (Guardian-First) اصول پر بنایا گیا ہے جہاں ہر نقلی اندراج اور سیکھنے کے ہدف کی منظوری والدین کے کنٹرول میں رہتی ہے، اور بچوں کے ڈیٹا کی سخت حفاظتی حدود برقرار رکھی جاتی ہیں۔",
      },
    ];
  }

  return [
    {
      id: "finance-faq-1",
      question: "Is Al Nibras Finance a bank or does it hold real money?",
      answer:
        "No. During the 2026 pilot phase, Al Nibras Finance & Academy is strictly an educational platform featuring a parent-supervised simulated learning ledger. It is not a bank and does not hold real-money deposits, issue stored-value wallets, or process financial custody.",
    },
    {
      id: "finance-faq-2",
      question: "What do parents and children in Pakistan learn in the family pilot?",
      answer:
        "Families practice needs versus wants, budgeting, consistent saving habits, charitable giving, and interest-free Islamic finance fundamentals together in both English and Urdu through guided non-cash learning quests.",
    },
    {
      id: "finance-faq-3",
      question: "How do parents supervise children's activity and data?",
      answer:
        "Onboarding is guardian-first: parents review and approve every simulated ledger entry and learning milestone, with clear child-safe data boundaries and zero unsupervised financial transactions.",
    },
  ];
}

export const DIRECT_ANSWERS: Record<AeoLocale, Record<SummaryPageKey, DirectAnswerConfig>> = {
  en: {
    home: {
      kicker: "Direct Answer · Canonical Brief",
      heading: "What is Al Nibras Group?",
      summary:
        "Al Nibras Group (النبراس گروپ) is a pilot-stage social enterprise ecosystem in Lahore, Pakistan, founded by Faizan Gillani. It connects three ring-fenced tracks: primary school collaboration with Mustafai School System, bilingual family Islamic financial literacy via Al Nibras Finance & Academy's simulated learning ledger, and youth digital skills training through ANG AI Edu and the Student Operators Program.",
      scopeNote:
        "2026 Pilot Scope: Non-banking educational platform. School education records and commercial product tracks remain strictly separate.",
      attribution: "Editorial & Entity Lead: Faizan Gillani — Founder, Al Nibras Group",
      updatedLabel: "Last updated",
      links: [
        { href: "/about/", label: "About & Founder" },
        { href: "/verticals/", label: "Three Core Verticals" },
        { href: "/finance/", label: "Simulated Ledger Pilot" },
        { href: "/skills/", label: "Student Operators" },
        { href: "/sitemap/", label: "Website Map" },
      ],
    },
    about: {
      kicker: "Direct Answer · Entity & Governance",
      heading: "Mission, Founder & Ring-Fenced Governance",
      summary:
        "Founded in Lahore by Faizan Gillani, Al Nibras Group is developing a testable school-to-capability ecosystem in Pakistan so families and youth gain durable financial habits and practical digital skills rather than relying solely on short-term aid cycles. During the 2026 pilot phase, NGO schooling collaboration and software learning tracks operate under strict legal and operational separation.",
      scopeNote:
        "Transparency Standard: Pilot-stage initiative in Lahore. No unverified scale claims, fabricated enrollment counts, or unauthorized institutional endorsements.",
      attribution: "Reviewed by: Faizan Gillani — Founder, Al Nibras Group",
      updatedLabel: "Last updated",
      links: [
        { href: "/verticals/", label: "Explore Verticals" },
        { href: "/finance/", label: "Finance & Academy Pilot" },
        { href: "/blog/", label: "Official Product Briefs" },
        { href: "/contact/", label: "Contact Lahore HQ" },
      ],
    },
    verticals: {
      kicker: "Direct Answer · Closed-Loop Model",
      heading: "How the Three Verticals Work Together",
      summary:
        "Al Nibras Group organizes its Lahore pilot around three complementary verticals: (1) Al Nibras Education for consent-based foundational schooling and logic labs with Mustafai School System, (2) Al Nibras Finance & Academy for parent-supervised Islamic financial literacy using a non-cash simulated learning ledger, and (3) Al Nibras Technology for youth web engineering, workflow automation, and AI literacy through ANG AI Edu.",
      scopeNote:
        "Each vertical maintains independent records and explicit pilot boundaries before any future scale-up.",
      attribution: "Architecture Lead: Faizan Gillani — Founder, Al Nibras Group",
      updatedLabel: "Last updated",
      links: [
        { href: "/finance/", label: "Al Nibras Finance" },
        { href: "/skills/", label: "Technical Capabilities" },
        { href: "/about/", label: "Founder Vision" },
        { href: "/contact/", label: "Partner With Us" },
      ],
    },
    finance: {
      kicker: "Direct Answer · Simulated Learning Ledger",
      heading: "What is Al Nibras Finance & Academy?",
      summary:
        "Al Nibras Finance & Academy is a bilingual (English and Urdu) Islamic financial literacy platform for Pakistani families. Children complete parent-approved learning quests and practice budgeting, saving, and charitable planning on an explicitly labeled simulated learning ledger—with zero real-money deposits, zero banking custody, and zero interest-bearing instruments during the 2026 pilot.",
      scopeNote:
        "Compliance Boundary: Educational software pilot only—not a licensed bank, EMI, or payment service provider.",
      attribution: "Product Owner: Faizan Gillani — Founder, Al Nibras Group",
      updatedLabel: "Last updated",
      links: [
        { href: "/verticals/", label: "Ecosystem Verticals" },
        { href: "/skills/", label: "Product Architecture" },
        { href: "/blog/", label: "Read Finance Pilot Brief" },
        { href: "/contact/", label: "Join Family Pilot" },
      ],
    },
    skills: {
      kicker: "Direct Answer · ANG AI Edu & Student Operators",
      heading: "What Technical Capabilities Does Al Nibras Build?",
      summary:
        "Al Nibras Technology trains learners and senior youth through two aligned initiatives: ANG AI Edu (a separate digital skills learning track with deterministic quizzes and structured lessons) and the Student Operators Program, which mentors candidates in workflow automation (n8n, Make), Next.js web engineering, bilingual LTR/RTL architecture, and Islamic financial learning product design.",
      scopeNote:
        "Mentored Pilot Tracks: Practical portfolio delivery under experienced technical review, ring-fenced from primary school records.",
      attribution: "Program Lead: Faizan Gillani — Founder, Al Nibras Group",
      updatedLabel: "Last updated",
      links: [
        { href: "/verticals/", label: "All Three Verticals" },
        { href: "/finance/", label: "Finance Platform" },
        { href: "/blog/", label: "ANG AI Edu Brief" },
        { href: "/contact/", label: "Mentor or Collaborate" },
      ],
    },
  },
  ur: {
    home: {
      kicker: "براہِ راست تعارف · مستند خلاصہ",
      heading: "النبراس گروپ کیا ہے؟",
      summary:
        "النبراس گروپ (Al Nibras Group) لاہور، پاکستان میں قائم ایک پائلٹ مرحلے کا سوشل انٹرپرائز ایکوسسٹم ہے جس کی بنیاد فیضان گیلانی نے رکھی۔ یہ تین الگ مگر مربوط شعبوں کو جوڑتا ہے: مصطفائی اسکول سسٹم کے ساتھ بنیادی تعلیمی تعاون، النبراس فنانس اینڈ اکیڈمی کے نقلی تعلیمی لیجر کے ذریعے اردو و انگریزی میں اسلامی مالیاتی خواندگی، اور ANG AI Edu و اسٹوڈنٹ آپریٹرز پروگرام کے تحت نوجوانوں کی ڈیجیٹل مہارتیں۔",
      scopeNote:
        "2026 پائلٹ حدود: یہ غیر بینکاری تعلیمی نظام ہے۔ اسکول ایجوکیشن ریکارڈز اور کمرشل یا پائلٹ سافٹ ویئر ٹریکس سختی سے الگ رکھے جاتے ہیں۔",
      attribution: "اداریہ و بانی: فیضان گیلانی — بانی، النبراس گروپ",
      updatedLabel: "آخری اپ ڈیٹ",
      links: [
        { href: "/about/", label: "ہمارے بارے میں اور بانی" },
        { href: "/verticals/", label: "تین بنیادی شعبہ جات" },
        { href: "/finance/", label: "نقلی تعلیمی لیجر پائلٹ" },
        { href: "/skills/", label: "اسٹوڈنٹ آپریٹرز" },
        { href: "/sitemap/", label: "ویب سائٹ میپ" },
      ],
    },
    about: {
      kicker: "براہِ راست تعارف · مشن اور گورننس",
      heading: "بانی کا وژن اور شفاف ادارہ جاتی حدود",
      summary:
        "لاہور میں فیضان گیلانی کی جانب سے شروع کیا گیا النبراس گروپ پاکستان میں ایک قابلِ جانچ تعلیمی اور عملی مہارتوں کا ایکوسسٹم تشکیل دے رہا ہے تاکہ خاندان اور نوجوان صرف عارضی امداد پر انحصار کے بجائے پائیدار مالیاتی عادات اور عملی ڈیجیٹل مہارتیں سیکھ سکیں۔ 2026 کے پائلٹ مرحلے میں این جی او تعلیمی تعاون اور سافٹ ویئر ٹریکس واضح طور پر الگ رکھے گئے ہیں۔",
      scopeNote:
        "شفافیت کا معیار: لاہور میں پائلٹ مرحلے کا منصوبہ۔ کوئی غیر مصدقہ اعداد و شمار، فرضی دعوے یا غیر مجاز توثیق شائع نہیں کی جاتی۔",
      attribution: "نظرِ ثانی: فیضان گیلانی — بانی، النبراس گروپ",
      updatedLabel: "آخری اپ ڈیٹ",
      links: [
        { href: "/verticals/", label: "شعبہ جات دیکھیں" },
        { href: "/finance/", label: "فنانس اینڈ اکیڈمی پائلٹ" },
        { href: "/blog/", label: "مستند پروڈکٹ بریفس" },
        { href: "/contact/", label: "لاہور ہیڈ کوارٹر سے رابطہ" },
      ],
    },
    verticals: {
      kicker: "براہِ راست تعارف · مربوط تعلیمی ڈھانچہ",
      heading: "تینوں شعبہ جات آپس میں کیسے جڑتے ہیں؟",
      summary:
        "النبراس گروپ اپنا لاہور پائلٹ تین مربوط ستونوں پر استوار کرتا ہے: (1) النبراس ایجوکیشن جو مصطفائی اسکول سسٹم کے تعاون سے بنیادی تعلیم اور منطقی تربیت دیتا ہے، (2) النبراس فنانس اینڈ اکیڈمی جو والدین کی نگرانی میں غیر نقد نقلی تعلیمی لیجر کے ذریعے اسلامی مالیاتی خواندگی سکھاتا ہے، اور (3) النبراس ٹیکنالوجی جو ANG AI Edu اور اسٹوڈنٹ آپریٹرز کے ذریعے ویب انجینئرنگ اور آٹومیشن کی تربیت فراہم کرتا ہے۔",
      scopeNote:
        "ہر شعبے کے ریکارڈ اور پائلٹ حدود مستقبل کی توسیع سے پہلے مکمل طور پر الگ اور واضح رکھے گئے ہیں۔",
      attribution: "ایکوسسٹم لیڈ: فیضان گیلانی — بانی، النبراس گروپ",
      updatedLabel: "آخری اپ ڈیٹ",
      links: [
        { href: "/finance/", label: "النبراس فنانس" },
        { href: "/skills/", label: "تکنیکی صلاحیتیں" },
        { href: "/about/", label: "بانی کا وژن" },
        { href: "/contact/", label: "شراکت داری" },
      ],
    },
    finance: {
      kicker: "براہِ راست تعارف · نقلی تعلیمی لیجر",
      heading: "النبراس فنانس اینڈ اکیڈمی کیا ہے؟",
      summary:
        "النبراس فنانس اینڈ اکیڈمی پاکستانی خاندانوں کے لیے اردو اور انگریزی میں اسلامی مالیاتی خواندگی کا تعلیمی پلیٹ فارم ہے۔ بچے والدین کی منظوری سے تعلیمی اسباق مکمل کرتے ہیں اور ایک واضح نقلی تعلیمی لیجر پر بجٹ، بچت اور صدقہ کی مشق کرتے ہیں—2026 پائلٹ مرحلے میں اس میں کوئی حقیقی رقم، بینک ڈپازٹ یا سودی نظام شامل نہیں۔",
      scopeNote:
        "قانونی و تعلیمی حد: یہ صرف تعلیمی سافٹ ویئر پائلٹ ہے—کوئی لائسنس یافتہ بینک، EMI یا پیمنٹ سروس فراہم کنندہ نہیں۔",
      attribution: "پروڈکٹ لیڈ: فیضان گیلانی — بانی، النبراس گروپ",
      updatedLabel: "آخری اپ ڈیٹ",
      links: [
        { href: "/verticals/", label: "ایکوسسٹم کے شعبہ جات" },
        { href: "/skills/", label: "پروڈکٹ آرکیٹیکچر" },
        { href: "/blog/", label: "فنانس پائلٹ بریف پڑھیں" },
        { href: "/contact/", label: "فیملی پائلٹ میں شمولیت" },
      ],
    },
    skills: {
      kicker: "براہِ راست تعارف · ANG AI Edu اور اسٹوڈنٹ آپریٹرز",
      heading: "النبراس کون سی تکنیکی مہارتیں تیار کرتا ہے؟",
      summary:
        "النبراس ٹیکنالوجی دو الگ مگر ہم آہنگ پروگراموں کے ذریعے نوجوانوں کو عملی تربیت دیتا ہے: ANG AI Edu (منظم اسباق اور جانچ کے معیار پر مبنی ڈیجیٹل اسکلز LMS ٹریک) اور اسٹوڈنٹ آپریٹرز پروگرام، جہاں طلباء رہنمائی کے تحت ورک فلو آٹومیشن، Next.js ویب انجینئرنگ، دو لسانی LTR/RTL آرکیٹیکچر اور تعلیمی پروڈکٹ ڈیزائن سیکھتے ہیں۔",
      scopeNote:
        "رہنمائی میں پائلٹ ٹریکس: تجربہ کار تکنیکی نگرانی میں عملی تربیت، جو پرائمری اسکول ریکارڈز سے مکمل طور پر الگ رکھی جاتی ہے۔",
      attribution: "پروگرام لیڈ: فیضان گیلانی — بانی، النبراس گروپ",
      updatedLabel: "آخری اپ ڈیٹ",
      links: [
        { href: "/verticals/", label: "تینوں شعبہ جات" },
        { href: "/finance/", label: "فنانس پلیٹ فارم" },
        { href: "/blog/", label: "ANG AI Edu بریف" },
        { href: "/contact/", label: "رہنمائی یا تعاون" },
      ],
    },
  },
};

export const VERTICALS_COMPARISON: Record<AeoLocale, ComparisonTableConfig> = {
  en: {
    kicker: "Structured Comparison · Pilot Architecture",
    heading: "Al Nibras Ecosystem Tracks at a Glance",
    sub: "Clear operational boundaries separating primary education, family financial literacy, and youth digital skills during the 2026 pilot phase.",
    headers: ["Vertical / Track", "Primary Audience", "2026 Pilot Scope", "Governance Boundary"],
    rows: [
      [
        "Al Nibras Education (Mustafai School Collaboration)",
        "Primary & middle school students in Lahore",
        "Foundational literacy, logic training, and digital device orientation",
        "Consent-based NGO / school collaboration; records strictly separate from commercial tracks",
      ],
      [
        "Al Nibras Finance & Academy",
        "Parents and children (families in Pakistan)",
        "Bilingual EN/UR Islamic financial literacy lessons & parent-approved simulated learning ledger",
        "Educational pilot only — zero real-money custody, banking, or payment processing",
      ],
      [
        "Al Nibras Technology (ANG AI Edu & Student Operators)",
        "Senior youth, university students, and adult learners",
        "Structured LMS track for AI literacy, Next.js engineering, and mentored workflow automation",
        "Separate commercial / skill-training track with reviewed completion criteria",
      ],
    ],
  },
  ur: {
    kicker: "منظم تقابلی جائزہ · پائلٹ ڈھانچہ",
    heading: "النبراس ایکوسسٹم کے تینوں ٹریکس کا مختصر موازنہ",
    sub: "2026 کے پائلٹ مرحلے میں بنیادی تعلیم، خاندانی مالیاتی خواندگی اور نوجوانوں کی تکنیکی تربیت کی واضح عملی حدود۔",
    headers: ["شعبہ / ٹریک", "ہدف سامعین", "2026 پائلٹ دائرہ کار", "گورننس کی حد"],
    rows: [
      [
        "النبراس ایجوکیشن (مصطفائی اسکول تعاون)",
        "لاہور میں پرائمری اور مڈل اسکول کے طلباء",
        "بنیادی تعلیم، منطقی تربیت اور ڈیجیٹل خواندگی لیبز",
        "رضامندی پر مبنی اسکول تعاون؛ ریکارڈز کمرشل ٹریکس سے مکمل الگ",
      ],
      [
        "النبراس فنانس اینڈ اکیڈمی",
        "پاکستان میں والدین اور بچے (خاندان)",
        "اردو و انگریزی میں اسلامی مالیاتی اسباق اور والدین کی منظوری والا نقلی تعلیمی لیجر",
        "صرف تعلیمی پائلٹ — کوئی حقیقی رقم، بینکاری یا ادائیگی کی کسٹڈی نہیں",
      ],
      [
        "النبراس ٹیکنالوجی (ANG AI Edu اور اسٹوڈنٹ آپریٹرز)",
        "سینئر نوجوان، یونیورسٹی طلباء اور بالغ سیکھنے والے",
        "AI خواندگی، Next.js ویب انجینئرنگ اور ورک فلو آٹومیشن کی منظم تربیت",
        "الگ اسکل ٹریننگ ٹریک جس میں واضح تکمیلی معیار اور رہنمائی شامل ہے",
      ],
    ],
  },
};

export const FINANCE_BOUNDARY_COMPARISON: Record<AeoLocale, ComparisonTableConfig> = {
  en: {
    kicker: "Regulatory & Educational Clarity · 2026 Pilot",
    heading: "Simulated Learning Ledger vs. Real Banking",
    sub: "Transparent distinction explaining how Al Nibras Finance & Academy protects Pakistani families and maintains clear non-banking boundaries.",
    headers: ["Capability / Attribute", "Al Nibras Simulated Learning Ledger (Pilot)", "Real Bank / Stored-Value Wallet"],
    rows: [
      [
        "Real-Money Deposits & Custody",
        "None — 100% non-cash simulated learning points",
        "Holds real PKR funds under banking / EMI licensing",
      ],
      [
        "Interest (Riba) & Debt Products",
        "Strictly excluded — interest-free Islamic literacy curriculum",
        "May offer conventional interest-bearing loans or credit",
      ],
      [
        "Approval & Supervision Model",
        "Guardian-first: parents approve every quest and simulated balance entry",
        "Account holder transacts directly with external merchants",
      ],
      [
        "Primary Objective",
        "Teach budgeting, saving, needs vs. wants, and charity safely at home",
        "Execute commercial payments, transfers, and cash settlement",
      ],
    ],
  },
  ur: {
    kicker: "قانونی اور تعلیمی وضاحت · 2026 پائلٹ",
    heading: "نقلی تعلیمی لیجر بمقابلہ حقیقی بینکاری",
    sub: "شفاف موازنہ جو واضح کرتا ہے کہ النبراس فنانس اینڈ اکیڈمی پاکستانی خاندانوں کو غیر بینکاری تعلیمی ماحول میں کیسے محفوظ رکھتا ہے۔",
    headers: ["خصوصیت / معیار", "النبراس نقلی تعلیمی لیجر (پائلٹ)", "حقیقی بینک / ڈیجیٹل والیٹ"],
    rows: [
      [
        "حقیقی رقم اور ڈپازٹ کسٹڈی",
        "کوئی نہیں — 100% غیر نقد نقلی تعلیمی پوائنٹس",
        "بینکاری یا EMI لائسنس کے تحت اصل رقم جمع رکھتا ہے",
      ],
      [
        "سود (ربا) اور قرض کی مصنوعات",
        "مکمل طور پر خارج — سود سے پاک اسلامی مالیاتی نصاب",
        "روایتی سودی قرضے یا کریڈٹ سہولیات شامل ہو سکتی ہیں",
      ],
      [
        "نگرانی اور منظوری کا نظام",
        "گارڈین فرسٹ: ہر مشق اور نقلی اندراج کی منظوری والدین دیتے ہیں",
        "اکاؤنٹ ہولڈر براہِ راست بیرونی ادائیگیاں کرتا ہے",
      ],
      [
        "بنیادی مقصد",
        "گھر پر محفوظ ماحول میں بجٹ، بچت اور صدقہ کی عادت سکھانا",
        "تجارتی ادائیگیاں، رقم کی منتقلی اور نقد لین دین انجام دینا",
      ],
    ],
  },
};
