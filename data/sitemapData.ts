import type {
  DetailBulletGroup,
  DetailTable,
  SiteMapBranch,
  SiteMapConfig,
  SiteMapFooterLink,
  SiteMapLeaf,
  SiteMapNodeContent,
} from "@/data/executionPlanData";

export type {
  DetailBulletGroup,
  DetailTable,
  SiteMapBranch,
  SiteMapConfig,
  SiteMapFooterLink,
  SiteMapLeaf,
  SiteMapNodeContent,
};

/**
 * Public-facing Section Wise Website Map data for alnibras.pk (English).
 * Lists only public website pages and their visible sections.
 */
export const siteMapData: SiteMapConfig = {
  kicker: "Section Wise",
  title: "Website Map",
  metaLine:
    "Al Nibras Group · Public Website Architecture · Home · About · Verticals · Finance · Skills · Blog · Contact",
  decisionPrinciple:
    "Navigate every public page and section across the Al Nibras Group ecosystem.",
  root: {
    id: "home",
    label: "Home",
    href: "/",
    content: {
      sectionNumber: "01. Public Homepage",
      title: "Al Nibras Group — Homepage Overview",
      subtitle: "Route: /",
      summary:
        "The central public hub introducing Al Nibras Group's school-to-business social enterprise ecosystem in Lahore, connecting foundational learning, family financial literacy, and student-operated technology pipelines.",
      tables: [
        {
          caption: "Homepage Sections",
          headers: ["Section", "Anchor / Link", "What Visitors Find"],
          rows: [
            [
              "Hero & Mission Brief",
              "/#home",
              "Core positioning, primary calls to action, and quick links to the ecosystem loop.",
            ],
            [
              "Closed-Loop Ecosystem",
              "/#ecosystem",
              "Interactive 4-stage loop diagram connecting School, Finance Learning, Business, and Reinvestment.",
            ],
            [
              "Core Verticals",
              "/#verticals",
              "Overview cards for Al Nibras Education, Al Nibras Finance, and Al Nibras Technology.",
            ],
            [
              "At a Glance & Pilot Scope",
              "/#platforms / #impact",
              "Institutional summary, active workstreams, and transparent pilot-stage architecture overview.",
            ],
            [
              "FAQ & Direct Contact",
              "/#faq / #contact",
              "Answers to common visitor questions and a direct inquiry form.",
            ],
          ],
        },
      ],
      pageHref: "/",
      pageLabel: "Open Homepage",
    },
  },
  branches: [
    {
      id: "about",
      label: "About Us",
      href: "/about/",
      content: {
        sectionNumber: "02. Organization",
        title: "About Al Nibras Group",
        subtitle: "Route: /about/",
        summary:
          "Discover our founder story, current development stages, and the educational framework shaping our Lahore-based social enterprise ecosystem.",
        pageHref: "/about/",
        pageLabel: "Visit About Page",
      },
      children: [
        {
          id: "about-story",
          label: "Founder Story",
          content: {
            sectionNumber: "02.1 Leadership & Origin",
            title: "The Founder's Story",
            summary:
              "How Faizan Gillani initiated Al Nibras Group in Lahore to replace short-term aid dependency with structured education, financial literacy, and youth enterprise pipelines.",
            pageHref: "/about/",
            pageLabel: "Read Story",
          },
        },
        {
          id: "about-milestones",
          label: "Development Stages",
          content: {
            sectionNumber: "02.2 Progression",
            title: "Ecosystem Development Stages",
            summary:
              "Overview of our four structured stages: Blueprint Architecture, Mustafai School Collaboration, Al Nibras Finance Family Pilot, and Student Operators Program.",
            pageHref: "/about/",
            pageLabel: "View Stages",
          },
        },
        {
          id: "about-manifesto",
          label: "Educational Framework",
          content: {
            sectionNumber: "02.3 Philosophy",
            title: "11 Systemic Educational Hallucinations & Al Nibras Solutions",
            summary:
              "A bilingual English and Urdu framework pairing 11 recurring educational challenges with Al Nibras Group's pilot-accurate classroom, family financial learning, and human-centered AI solutions.",
            pageHref: "/about/#educational-framework",
            pageLabel: "Explore Framework",
          },
        },
      ],
    },
    {
      id: "verticals",
      label: "Verticals",
      href: "/verticals/",
      content: {
        sectionNumber: "03. Core Pillars",
        title: "Our Three Operational Verticals",
        subtitle: "Route: /verticals/",
        summary:
          "A deep dive into the three interconnected pillars of Al Nibras Group: Education, Finance Learning, and Technology.",
        pageHref: "/verticals/",
        pageLabel: "Explore Verticals",
      },
      children: [
        {
          id: "vertical-education",
          label: "Education",
          content: {
            sectionNumber: "03.1 Pillar One",
            title: "Al Nibras Education — Mustafai School System",
            summary:
              "Foundational primary learning paired with structured logic training, hands-on digital literacy labs, and character development in Lahore.",
            pageHref: "/verticals/",
            pageLabel: "View Education Pillar",
          },
        },
        {
          id: "vertical-finance",
          label: "Finance Learning",
          content: {
            sectionNumber: "03.2 Pillar Two",
            title: "Al Nibras Finance — Family Financial Literacy",
            summary:
              "A parent-supervised Islamic financial learning platform turning everyday budgeting, saving, and stewardship concepts into guided practice.",
            pageHref: "/finance/",
            pageLabel: "Visit Finance Page",
          },
        },
        {
          id: "vertical-technology",
          label: "Technology",
          content: {
            sectionNumber: "03.3 Pillar Three",
            title: "Al Nibras Technology — Student Operators",
            summary:
              "Structured training and mentored technical micro-agencies where advanced learners build real digital workflows and enterprise skills.",
            pageHref: "/skills/",
            pageLabel: "View Capabilities",
          },
        },
      ],
    },
    {
      id: "finance",
      label: "Finance App",
      href: "/finance/",
      content: {
        sectionNumber: "04. Flagship Pilot",
        title: "Al Nibras Finance — Family Financial Learning",
        subtitle: "Route: /finance/",
        summary:
          "Explore our interactive simulated learning ledger preview, Islamic financial education modules, and parent-supervised design guardrails built for families in Pakistan.",
        callout: {
          label: "Pilot Disclosure",
          text: "The pilot experience uses a simulated learning ledger for educational practice — it does not hold real-money deposits or operate as a bank.",
        },
        pageHref: "/finance/",
        pageLabel: "Open Finance Page",
      },
      children: [
        {
          id: "finance-simulator",
          label: "Simulated Ledger",
          content: {
            sectionNumber: "04.1 Interactive Preview",
            title: "Interactive Simulated Learning Ledger",
            summary:
              "Try our on-page interactive preview showing how learners complete quests and track non-cash simulated learning balances with parent oversight.",
            pageHref: "/finance/",
            pageLabel: "Try Interactive Preview",
          },
        },
        {
          id: "finance-principles",
          label: "Islamic Principles",
          content: {
            sectionNumber: "04.2 Curriculum",
            title: "Interest-Free Financial Literacy Curriculum",
            summary:
              "Age-appropriate lessons covering needs vs. wants, budgeting habits, charitable giving (Sadaqah), and core Riba-free Islamic finance principles.",
            pageHref: "/finance/",
            pageLabel: "Explore Features",
          },
        },
        {
          id: "finance-guardrails",
          label: "Parental Controls",
          content: {
            sectionNumber: "04.3 Family Safety",
            title: "Parent-Supervised Guardrails",
            summary:
              "Guardian-first onboarding, approval workflows, and child-safe privacy practices designed to keep parents in full control of the learning journey.",
            pageHref: "/finance/",
            pageLabel: "Learn About Guardrails",
          },
        },
      ],
    },
    {
      id: "skills",
      label: "Skills & Tech",
      href: "/skills/",
      content: {
        sectionNumber: "05. Capabilities",
        title: "Capabilities & Student Operators",
        subtitle: "Route: /skills/",
        summary:
          "Review the engineering, automation, and product design competencies cultivated inside Al Nibras Group's technical tracks and Student Operators Program.",
        pageHref: "/skills/",
        pageLabel: "View Skills Page",
      },
      children: [
        {
          id: "skills-automation",
          label: "Automation",
          content: {
            sectionNumber: "05.1 Growth & Ops",
            title: "Digital Marketing & Workflow Automation",
            summary:
              "Automated customer pipelines, CRM synchronization, API workflows, and structured lead operations using modern automation stacks.",
            pageHref: "/skills/",
            pageLabel: "See Automation Track",
          },
        },
        {
          id: "skills-engineering",
          label: "Web Engineering",
          content: {
            sectionNumber: "05.2 Full-Stack Web",
            title: "Next.js & TypeScript Engineering",
            summary:
              "High-performance React and Next.js App Router applications with technical SEO, accessibility, and clean responsive design.",
            pageHref: "/skills/",
            pageLabel: "See Engineering Track",
          },
        },
        {
          id: "skills-fintech-ux",
          label: "Product & UX",
          content: {
            sectionNumber: "05.3 EdTech & Fintech Design",
            title: "Financial Learning Product Architecture",
            summary:
              "Parent-child workflow modeling, simulated ledger specifications, bilingual UX prototyping, and mobile-first web architecture.",
            pageHref: "/skills/",
            pageLabel: "See Product Track",
          },
        },
      ],
    },
    {
      id: "blog-contact",
      label: "Blog & Contact",
      href: "/blog/",
      content: {
        sectionNumber: "06. Insights & Connect",
        title: "Ecosystem Insights & Contact Hub",
        subtitle: "Routes: /blog/ and /contact/",
        summary:
          "Read product briefs and pilot updates from Al Nibras Group or connect directly with our team for pilot enrollment, school partnerships, and institutional inquiries.",
        pageHref: "/blog/",
        pageLabel: "Read Product Briefs",
      },
      children: [
        {
          id: "blog-articles",
          label: "Product Briefs",
          content: {
            sectionNumber: "06.1 Publications",
            title: "Product Briefs & Pilot Updates",
            summary:
              "Introductory briefs covering Al Nibras Group, the Al Nibras Finance & Academy family pilot, and ANG AI Edu with full in-page reading views.",
            pageHref: "/blog/",
            pageLabel: "Open Briefs",
          },
        },
        {
          id: "contact-form",
          label: "Contact Form",
          content: {
            sectionNumber: "06.2 Direct Inquiry",
            title: "Partner & Pilot Inquiry Form",
            summary:
              "Reach the Al Nibras Group team for partnerships, pilot participation, volunteering, or general institutional inquiries.",
            pageHref: "/contact/",
            pageLabel: "Open Contact Page",
          },
        },
        {
          id: "contact-hq",
          label: "Lahore HQ",
          content: {
            sectionNumber: "06.3 Location & Channels",
            title: "Headquarters & Direct Channels",
            summary:
              "Based in Lahore, Punjab, Pakistan. Reach us directly via info@alnibras.pk, phone (+92 331 262 7716), or our official social channels.",
            pageHref: "/contact/",
            pageLabel: "View Contact Details",
          },
        },
      ],
    },
  ],
  footer: {
    label: "Footer & Public Links",
    links: [
      { id: "footer-about", label: "About Us", href: "/about/" },
      { id: "footer-verticals", label: "Verticals", href: "/verticals/" },
      { id: "footer-finance", label: "Finance App", href: "/finance/" },
      { id: "footer-skills", label: "Skills", href: "/skills/" },
      { id: "footer-blog", label: "Blog", href: "/blog/" },
      { id: "footer-contact", label: "Contact", href: "/contact/" },
      {
        id: "footer-xml",
        label: "XML Sitemap",
        href: "/sitemap.xml",
        external: true,
      },
    ],
  },
};

/**
 * Public-facing Section Wise Website Map data for alnibras.pk (Pakistani Urdu).
 */
export const siteMapDataUr: SiteMapConfig = {
  kicker: "سیکشن وار",
  title: "ویب سائٹ میپ",
  metaLine:
    "النبراس گروپ · عوامی ویب سائٹ ساخت · ہوم · ہمارے بارے میں · شعبہ جات · فنانس · مہارتیں · پروڈکٹ بریفس · رابطہ",
  decisionPrinciple:
    "النبراس گروپ ایکوسسٹم کے ہر عوامی صفحے اور سیکشن کا براہِ راست جائزہ لیں۔",
  root: {
    id: "home",
    label: "ہوم",
    href: "/ur/",
    content: {
      sectionNumber: "01. مرکزی صفحہ",
      title: "النبراس گروپ — ہوم پیج کا جائزہ",
      subtitle: "روٹ: /ur/",
      summary:
        "مرکزی عوامی صفحہ جو لاہور میں النبراس گروپ کے اسکول سے عملی مہارتوں تک کے سوشل انٹرپرائز ایکوسسٹم کا تعارف پیش کرتا ہے، جہاں بنیادی تعلیم، خاندانی مالیاتی خواندگی اور طلباء کے ٹیکنالوجی ٹریکس یکجا ہیں۔",
      tables: [
        {
          caption: "ہوم پیج کے سیکشنز",
          headers: ["سیکشن", "لنک", "وزٹرز کے لیے معلومات"],
          rows: [
            [
              "ہیرو اور مشن کا تعارف",
              "/ur/#home",
              "مرکزی تعارف، بنیادی بٹنز اور ایکوسسٹم لوپ تک فوری رسائی۔",
            ],
            [
              "کلوزڈ لوپ ایکوسسٹم",
              "/ur/#ecosystem",
              "اسکول، مالیاتی تعلیم، عملی مہارتوں اور پائیدار توسیع کو جوڑنے والا 4 مراحل کا ڈھانچہ۔",
            ],
            [
              "بنیادی شعبہ جات",
              "/ur/#verticals",
              "النبراس ایجوکیشن، النبراس فنانس اور النبراس ٹیکنالوجی کا انٹرایکٹو جائزہ۔",
            ],
            [
              "پلیٹ فارمز اور پائلٹ دائرہ کار",
              "/ur/#platforms / #impact",
              "فعال پروگرامز اور شفاف پائلٹ مرحلے کا ڈھانچہ۔",
            ],
            [
              "عمومی سوالات اور رابطہ",
              "/ur/#faq / #contact",
              "اکثر پوچھے گئے سوالات کے جوابات اور براہِ راست رابطہ فارم۔",
            ],
          ],
        },
      ],
      pageHref: "/ur/",
      pageLabel: "ہوم پیج کھولیں",
    },
  },
  branches: [
    {
      id: "about",
      label: "ہمارے بارے میں",
      href: "/ur/about/",
      content: {
        sectionNumber: "02. ادارہ",
        title: "النبراس گروپ کے بارے میں",
        subtitle: "روٹ: /ur/about/",
        summary:
          "بانی کی کہانی، موجودہ ترقیاتی مراحل اور ہمارے 11 نکاتی تعلیمی منشور کا مطالعہ کریں جو لاہور میں ہمارے سوشل انٹرپرائز ایکوسسٹم کی رہنمائی کرتے ہیں۔",
        pageHref: "/ur/about/",
        pageLabel: "ہمارے بارے میں صفحہ دیکھیں",
      },
      children: [
        {
          id: "about-story",
          label: "بانی کی کہانی",
          content: {
            sectionNumber: "02.1 قیادت اور آغاز",
            title: "بانی کی کہانی",
            summary:
              "فیضان گیلانی نے لاہور میں النبراس گروپ کا آغاز کس طرح کیا تاکہ قلیل مدتی امداد کے بجائے منظم تعلیم، مالیاتی خواندگی اور نوجوانوں کی مہارتوں کا نظام بنایا جا سکے۔",
            pageHref: "/ur/about/",
            pageLabel: "کہانی پڑھیں",
          },
        },
        {
          id: "about-milestones",
          label: "ترقیاتی مراحل",
          content: {
            sectionNumber: "02.2 پیش رفت",
            title: "ایکوسسٹم کی ترقی کے مراحل",
            summary:
              "ہمارے چار منظم مراحل کا جائزہ: بلیو پرنٹ آرکیٹیکچر، مصطفائی اسکول تعاون، النبراس فنانس فیملی پائلٹ، اور ANG AI Edu و اسٹوڈنٹ آپریٹرز۔",
            pageHref: "/ur/about/",
            pageLabel: "مراحل دیکھیں",
          },
        },
        {
          id: "about-manifesto",
          label: "تعلیمی منشور",
          content: {
            sectionNumber: "02.3 تعلیمی فلسفہ",
            title: "11 نظامی تعلیمی مغالطے اور النبراس کے عملی حل",
            summary:
              "اردو اور انگریزی میں دو لسانی فریم ورک جو روایتی تعلیم کے 11 چیلنجز کے مقابلے میں النبراس کے کلاس روم، فیملی مالیاتی تعلیم اور انسان دوست AI حل پیش کرتا ہے۔",
            pageHref: "/ur/about/#educational-framework",
            pageLabel: "تعلیمی منشور دیکھیں",
          },
        },
      ],
    },
    {
      id: "verticals",
      label: "شعبہ جات",
      href: "/ur/verticals/",
      content: {
        sectionNumber: "03. بنیادی ستون",
        title: "ہمارے تین عملی شعبہ جات",
        subtitle: "روٹ: /ur/verticals/",
        summary:
          "النبراس گروپ کے تین باہم مربوط ستونوں کا تفصیلی جائزہ: تعلیم، خاندانی مالیاتی خواندگی اور ٹیکنالوجی۔",
        pageHref: "/ur/verticals/",
        pageLabel: "شعبہ جات دیکھیں",
      },
      children: [
        {
          id: "vertical-education",
          label: "تعلیم",
          content: {
            sectionNumber: "03.1 پہلا ستون",
            title: "النبراس ایجوکیشن — مصطفائی اسکول سسٹم",
            summary:
              "لاہور میں بنیادی پرائمری تعلیم کے ساتھ منظم منطقی تربیت، عملی ڈیجیٹل خواندگی لیبز اور کردار سازی۔",
            pageHref: "/ur/verticals/",
            pageLabel: "تعلیمی ستون دیکھیں",
          },
        },
        {
          id: "vertical-finance",
          label: "مالیاتی تعلیم",
          content: {
            sectionNumber: "03.2 دوسرا ستون",
            title: "النبراس فنانس — خاندانی مالیاتی خواندگی",
            summary:
              "والدین کی نگرانی میں اسلامی مالیاتی تعلیم کا پلیٹ فارم جو روزمرہ بجٹ، بچت اور ذمہ داری کے اصولوں کو عملی مشق میں بدلتا ہے۔",
            pageHref: "/ur/finance/",
            pageLabel: "فنانس صفحہ دیکھیں",
          },
        },
        {
          id: "vertical-technology",
          label: "ٹیکنالوجی",
          content: {
            sectionNumber: "03.3 تیسرا ستون",
            title: "النبراس ٹیکنالوجی — اسٹوڈنٹ آپریٹرز",
            summary:
              "منظم تربیت اور رہنمائی پر مبنی تکنیکی ٹریکس جہاں سینئر طلباء حقیقی ڈیجیٹل ورک فلوز اور ویب انجینئرنگ سیکھتے ہیں۔",
            pageHref: "/ur/skills/",
            pageLabel: "عملی صلاحیتیں دیکھیں",
          },
        },
      ],
    },
    {
      id: "finance",
      label: "فنانس پلیٹ فارم",
      href: "/ur/finance/",
      content: {
        sectionNumber: "04. مرکزی پائلٹ",
        title: "النبراس فنانس — خاندانی مالیاتی تعلیم",
        subtitle: "روٹ: /ur/finance/",
        summary:
          "پاکستانی خاندانوں کے لیے تیار کردہ انٹرایکٹو نقلی تعلیمی لیجر پیش منظر، اسلامی مالیاتی اسباق اور والدین کے حفاظتی انتظامات دیکھیں۔",
        callout: {
          label: "پائلٹ وضاحت",
          text: "پائلٹ تجربہ تعلیمی مشق کے لیے نقلی تعلیمی لیجر استعمال کرتا ہے — یہ بینک نہیں ہے اور نہ ہی حقیقی رقم یا ڈپازٹ رکھتا ہے۔",
        },
        pageHref: "/ur/finance/",
        pageLabel: "فنانس صفحہ کھولیں",
      },
      children: [
        {
          id: "finance-simulator",
          label: "نقلی لیجر",
          content: {
            sectionNumber: "04.1 انٹرایکٹو پیش منظر",
            title: "انٹرایکٹو نقلی تعلیمی لیجر",
            summary:
              "صفحے پر موجود انٹرایکٹو نمونہ آزمائیں کہ طلباء والدین کی نگرانی میں غیر نقد تعلیمی مشنز مکمل کر کے نقلی پوائنٹس کیسے ٹریک کرتے ہیں۔",
            pageHref: "/ur/finance/",
            pageLabel: "انٹرایکٹو پیش منظر آزمائیں",
          },
        },
        {
          id: "finance-principles",
          label: "اسلامی اصول",
          content: {
            sectionNumber: "04.2 نصاب",
            title: "بلا سود مالیاتی خواندگی کا نصاب",
            summary:
              "عمر کے مطابق اسباق جن میں ضرورت بمقابلہ خواہش، بچت کی عادت، صدقہ اور بلا سود اسلامی مالیات کے بنیادی اصول شامل ہیں۔",
            pageHref: "/ur/finance/",
            pageLabel: "خصوصیات دیکھیں",
          },
        },
        {
          id: "finance-guardrails",
          label: "والدین کی نگرانی",
          content: {
            sectionNumber: "04.3 خاندانی تحفظ",
            title: "والدین کی نگرانی میں حفاظتی اصول",
            summary:
              "سرپرست کی تصدیق، منظوری کے مراحل اور بچوں کے ڈیٹا کی حفاظت کے اصول جو والدین کو مکمل کنٹرول دیتے ہیں۔",
            pageHref: "/ur/finance/",
            pageLabel: "حفاظتی اصول دیکھیں",
          },
        },
      ],
    },
    {
      id: "skills",
      label: "مہارتیں اور ٹیک",
      href: "/ur/skills/",
      content: {
        sectionNumber: "05. عملی صلاحیتیں",
        title: "عملی صلاحیتیں اور اسٹوڈنٹ آپریٹرز",
        subtitle: "روٹ: /ur/skills/",
        summary:
          "النبراس گروپ کے تکنیکی ٹریکس اور اسٹوڈنٹ آپریٹرز پروگرام میں سکھائی جانے والی ویب انجینئرنگ، آٹومیشن اور پروڈکٹ ڈیزائن مہارتیں دیکھیں۔",
        pageHref: "/ur/skills/",
        pageLabel: "مہارتوں کا صفحہ دیکھیں",
      },
      children: [
        {
          id: "skills-automation",
          label: "آٹومیشن",
          content: {
            sectionNumber: "05.1 گروتھ اور آپریشنز",
            title: "ڈیجیٹل مارکیٹنگ اور ورک فلو آٹومیشن",
            summary:
              "جدید آٹومیشن ٹولز کے ذریعے خودکار کسٹمر پائپ لائنز، CRM سنکرونائزیشن اور API ورک فلوز۔",
            pageHref: "/ur/skills/",
            pageLabel: "آٹومیشن ٹریک دیکھیں",
          },
        },
        {
          id: "skills-engineering",
          label: "ویب انجینئرنگ",
          content: {
            sectionNumber: "05.2 فل اسٹیک ویب",
            title: "Next.js اور TypeScript انجینئرنگ",
            summary:
              "تکنیکی SEO، ایکسیسبلٹی اور دو لسانی ڈیزائن کے ساتھ تیز رفتار React اور Next.js App Router ویب ایپلیکیشنز۔",
            pageHref: "/ur/skills/",
            pageLabel: "انجینئرنگ ٹریک دیکھیں",
          },
        },
        {
          id: "skills-fintech-ux",
          label: "پروڈکٹ اور UX",
          content: {
            sectionNumber: "05.3 تعلیمی پروڈکٹ ڈیزائن",
            title: "مالیاتی تعلیم کا پروڈکٹ آرکیٹیکچر",
            summary:
              "والدین اور بچوں کے ورک فلوز، نقلی لیجر تفصیلات، دو لسانی UX پروٹو ٹائپنگ اور موبائل فرسٹ ویب ڈیزائن۔",
            pageHref: "/ur/skills/",
            pageLabel: "پروڈکٹ ٹریک دیکھیں",
          },
        },
      ],
    },
    {
      id: "blog-contact",
      label: "بریفس اور رابطہ",
      href: "/ur/blog/",
      content: {
        sectionNumber: "06. بصیرت اور رابطہ",
        title: "پروڈکٹ بریفس اور رابطہ مرکز",
        subtitle: "روٹس: /ur/blog/ اور /ur/contact/",
        summary:
          "النبراس گروپ کے مستند پروڈکٹ بریفس اور پائلٹ اپ ڈیٹس پڑھیں یا فیملی پائلٹ، اسکول تعاون اور ادارہ جاتی رابطے کے لیے ہماری ٹیم سے گفتگو کریں۔",
        pageHref: "/ur/blog/",
        pageLabel: "پروڈکٹ بریفس پڑھیں",
      },
      children: [
        {
          id: "blog-articles",
          label: "پروڈکٹ بریفس",
          content: {
            sectionNumber: "06.1 تحریریں",
            title: "پروڈکٹ بریفس اور پائلٹ اپ ڈیٹس",
            summary:
              "النبراس گروپ، النبراس فنانس اینڈ اکیڈمی فیملی پائلٹ اور ANG AI Edu کے مکمل تعارفی بریفس۔",
            pageHref: "/ur/blog/",
            pageLabel: "بریفس کھولیں",
          },
        },
        {
          id: "contact-form",
          label: "رابطہ فارم",
          content: {
            sectionNumber: "06.2 براہِ راست پیغام",
            title: "شراکت داری اور پائلٹ رابطہ فارم",
            summary:
              "شراکت داری، پائلٹ میں شمولیت، رضاکارانہ رہنمائی یا عمومی استفسار کے لیے النبراس گروپ ٹیم سے رابطہ کریں۔",
            pageHref: "/ur/contact/",
            pageLabel: "رابطہ صفحہ کھولیں",
          },
        },
        {
          id: "contact-hq",
          label: "لاہور دفتر",
          content: {
            sectionNumber: "06.3 مقام اور ذرائع",
            title: "مرکزی دفتر اور براہِ راست ذرائع",
            summary:
              "لاہور، پنجاب، پاکستان میں قائم۔ براہِ راست info@alnibras.pk، فون (+92 331 262 7716) یا آفیشل سوشل چینلز پر رابطہ کریں۔",
            pageHref: "/ur/contact/",
            pageLabel: "رابطہ تفصیلات دیکھیں",
          },
        },
      ],
    },
  ],
  footer: {
    label: "فوٹر اور عوامی لنکس",
    links: [
      { id: "footer-about", label: "ہمارے بارے میں", href: "/ur/about/" },
      { id: "footer-verticals", label: "شعبہ جات", href: "/ur/verticals/" },
      { id: "footer-finance", label: "فنانس پلیٹ فارم", href: "/ur/finance/" },
      { id: "footer-skills", label: "مہارتیں", href: "/ur/skills/" },
      { id: "footer-blog", label: "پروڈکٹ بریفس", href: "/ur/blog/" },
      { id: "footer-contact", label: "رابطہ", href: "/ur/contact/" },
      {
        id: "footer-xml",
        label: "XML سائٹ میپ",
        href: "/sitemap.xml",
        external: true,
      },
    ],
  },
};

export function getSiteMapData(locale: "en" | "ur"): SiteMapConfig {
  return locale === "ur" ? siteMapDataUr : siteMapData;
}
