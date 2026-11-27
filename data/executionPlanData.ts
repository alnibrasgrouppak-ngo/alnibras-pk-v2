export interface DetailTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface DetailBulletGroup {
  heading: string;
  items: string[];
}

export interface SiteMapNodeContent {
  sectionNumber: string;
  title: string;
  subtitle?: string;
  summary: string;
  callout?: {
    label: string;
    text: string;
  };
  tables?: DetailTable[];
  bulletGroups?: DetailBulletGroup[];
  pageHref?: string;
  pageLabel?: string;
}

export interface SiteMapLeaf {
  id: string;
  label: string;
  href?: string;
  external?: boolean;
  content: SiteMapNodeContent;
}

export interface SiteMapBranch {
  id: string;
  label: string;
  href?: string;
  content: SiteMapNodeContent;
  children: SiteMapLeaf[];
}

export interface SiteMapFooterLink {
  id: string;
  label: string;
  href?: string;
  external?: boolean;
  content?: SiteMapNodeContent;
}

export interface SiteMapConfig {
  kicker: string;
  title: string;
  metaLine: string;
  decisionPrinciple: string;
  root: {
    id: string;
    label: string;
    href?: string;
    content: SiteMapNodeContent;
  };
  branches: SiteMapBranch[];
  footer: {
    label: string;
    links: SiteMapFooterLink[];
  };
}

/**
 * Internal 90-Day Execution Plan data (unlisted at /internal/execution-plan).
 * Kept strictly separated from the public website map.
 */
export const executionPlanData: SiteMapConfig = {
  kicker: "Internal Roadmap",
  title: "Execution Plan",
  metaLine:
    "Al Nibras Group Execution Plan · 16 Nov 2026 – 13 Feb 2027 · Finance + Academy · ANG AI Edu · Shared Nibras AI",
  decisionPrinciple:
    "Decision principle: prove repeated user value before expanding features or spending heavily.",
  root: {
    id: "home",
    label: "Home",
    href: "/",
    content: {
      sectionNumber: "01. Executive Summary",
      title: "Al Nibras Group — Execution Plan Overview",
      subtitle: "Planning Window: 16 November 2026 – 13 February 2027",
      summary:
        "Al Nibras ke paas ab multiple demos aur ek clear integrated concept maujood hai. Agla kaam mazeed features add karna nahi; existing product ko stable, safe, measurable aur real users ke liye useful banana hai. Al Nibras Finance & Academy ko family-focused hybrid Fintech + EdTech product ke taur par primary consumer pilot banayein, ANG AI Edu ko general skills / professional learning ke liye separate LMS track rakhein, aur Nibras AI ko shared, governed AI service banayein — lekin apps ko abhi foran merge na karein.",
      callout: {
        label: "Primary Positioning",
        text: "Al Nibras Finance & Academy: A family-focused Islamic financial learning and money-management platform — combining children's financial education, parent controls, family goals and reviewed Islamic finance learning.",
      },
      tables: [
        {
          caption: "Portfolio Workstreams & 90-Day Outcomes",
          headers: ["Workstream", "Role in Portfolio", "90-Day Outcome"],
          rows: [
            [
              "Al Nibras Group website",
              "Corporate brand, product discovery, trust and partner information",
              "Accurate product pages, transparent claims, pilot sign-up funnel",
            ],
            [
              "Al Nibras Finance & Academy",
              "Family financial education + parent-supervised money-management experience",
              "20–30 pilot families, validated core flows, pricing and retention evidence",
            ],
            [
              "ANG AI Edu",
              "General AI/digital skills LMS for students and adults",
              "15–20 learner pilot, course completion and instructor workflow validated",
            ],
            [
              "Nibras AI / Nibras Buddy",
              "Shared AI capability: curiosity, mentor and parent guidance",
              "Safe, evaluated AI MVP; replace obsolete model reference",
            ],
            [
              "NGO / Mustafai School use cases",
              "Pilot access, education delivery and impact learning",
              "Small, consent-based education pilot; keep NGO records/funds ring-fenced",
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
      id: "group-strategy",
      label: "Group Strategy",
      href: "/about/",
      content: {
        sectionNumber: "01 & 02. Strategy & Positioning",
        title: "Al Nibras Group — Portfolio Strategy & Positioning",
        summary:
          "Corporate brand, product discovery, trust, and clear product boundaries across Finance & Academy, ANG AI Edu, Nibras AI Core, the corporate website, and Mustafai School NGO programmes.",
        bulletGroups: [
          {
            heading: "Decisions to Make Now",
            items: [
              "Pakistan-first; English + Urdu support; mobile-first web experience for the pilot.",
              "No real-money custody, stored-value wallet or payment service in the first pilot. Wallet is explicitly a simulated learning ledger until regulatory route and licensed partner are confirmed.",
              "Build in parallel only where work is independent. Finance & Academy is the main family pilot; ANG AI Edu has a narrower learning pilot.",
              "Use the existing apps and code where sound. Do not rebuild or consolidate databases until technical audit confirms the lowest-risk route.",
              "Bootstrap assumption: budget is not confirmed, therefore the plan prioritizes a small contractor/core team and gated spending.",
            ],
          },
        ],
        pageHref: "/about/",
        pageLabel: "Visit About Us",
      },
      children: [
        {
          id: "decisions-now",
          label: "Decisions Now",
          content: {
            sectionNumber: "01.1 Executive Decisions",
            title: "Decisions to Make Now",
            summary:
              "Immediate operating boundaries governing scope, money handling, technical reuse, and bootstrap spending for the 90-day pilot window.",
            bulletGroups: [
              {
                heading: "Immediate Pilot Guardrails",
                items: [
                  "Pakistan-first; English + Urdu support; mobile-first web experience for the pilot.",
                  "No real-money custody, stored-value wallet or payment service in the first pilot. Wallet is explicitly a simulated learning ledger until regulatory route and licensed partner are confirmed.",
                  "Build in parallel only where work is independent. Finance & Academy is the main family pilot; ANG AI Edu has a narrower learning pilot.",
                  "Use the existing apps and code where sound. Do not rebuild or consolidate databases until technical audit confirms the lowest-risk route.",
                  "Bootstrap assumption: budget is not confirmed, therefore the plan prioritizes a small contractor/core team and gated spending.",
                ],
              },
            ],
          },
        },
        {
          id: "day-90-gates",
          label: "Day 90 Gates",
          content: {
            sectionNumber: "01.2 Success Thresholds",
            title: "What Success Looks Like by Day 90",
            summary:
              "Targets are working thresholds for this pilot and must be reviewed after the first baseline cohort. They are not claims about expected market performance.",
            tables: [
              {
                caption: "Proposed Day 90 Validation Gates",
                headers: ["Outcome", "Proposed Gate (Not a Market Benchmark)"],
                rows: [
                  [
                    "Finance & Academy",
                    "20–30 families onboarded; at least 15 complete a meaningful parent + child journey",
                  ],
                  [
                    "ANG AI Edu",
                    "15–20 learners; at least 10 complete one short course or defined learning module",
                  ],
                  [
                    "Reliability",
                    "Zero unresolved critical security, payment-state or child-safety issues at public beta",
                  ],
                  [
                    "Retention",
                    "Measure 7-day and 30-day active family / learner retention; decide whether to scale based on observed cohort results",
                  ],
                  [
                    "Commercial validation",
                    "At least 10 structured willingness-to-pay interviews and a controlled price test; do not infer PMF from sign-ups",
                  ],
                  [
                    "Go-to-market",
                    "One repeatable acquisition channel identified and measured; no large paid-media scale before activation and retention evidence",
                  ],
                ],
              },
            ],
          },
        },
        {
          id: "product-boundaries",
          label: "Product Boundaries",
          content: {
            sectionNumber: "02.1 Portfolio Boundaries",
            title: "Product Portfolio & Boundaries",
            summary:
              "Clear separation of primary users, jobs-to-be-done, and explicit non-goals for each Al Nibras platform during the pilot.",
            callout: {
              label: "Public Marketing Boundary",
              text: "Publicly verified banking or wallet permissions abhi establish nahi hui. Is liye 'Kids Banking', 'digital bank', 'deposit account' aur 'Pakistan's first' jaise claims ko public marketing mein tab tak use na karein jab tak legal status, partner role aur comparative evidence documented na ho.",
            },
            tables: [
              {
                caption: "Platform Scope & Exclusions",
                headers: [
                  "Product / Platform",
                  "Primary User",
                  "Primary Job",
                  "What It Should Not Become Yet",
                ],
                rows: [
                  [
                    "Al Nibras Finance & Academy",
                    "Parents, children 7–17, families",
                    "Teach financial literacy and let parents supervise learning / simulated allowances / family goals",
                    "A bank, unlicensed wallet issuer, investment platform or open-ended money-transfer service",
                  ],
                  [
                    "ANG AI Edu",
                    "Learners, adult professionals, instructors, training partners",
                    "Deliver structured AI / digital / business courses, assessments and learning records",
                    "A duplicate kids wallet or an all-purpose content marketplace",
                  ],
                  [
                    "Nibras AI Core / Buddy",
                    "Parent, child, learner, internal staff",
                    "Provide role-specific educational assistance with guardrails and reviewed knowledge",
                    "Unsupervised financial adviser, fatwa issuer, grant facts generator or single chatbot for every domain",
                  ],
                  [
                    "Al Nibras Group website",
                    "Families, partners, schools, funders",
                    "Explain the group, products, governance, evidence and calls to action",
                    "A page with unverified traction, compliance or 'first in Pakistan' claims",
                  ],
                  [
                    "NGO / Mustafai School",
                    "Beneficiaries, teachers, donors, programme staff",
                    "Deliver education and social-impact programmes",
                    "A source of forced product adoption or mixed commercial/donation funds",
                  ],
                ],
              },
            ],
          },
        },
        {
          id: "competitive-watchlist",
          label: "8-Company Watchlist",
          content: {
            sectionNumber: "02.2 Competitive Position",
            title: "Competitive Position — 8-Company Watchlist",
            summary:
              "Yeh benchmark mapping strategic interpretation hai, direct competitor feature-by-feature technical teardown nahi. Monitoring scope user ke pehle diye hue 8 names tak hi rahegi.",
            tables: [
              {
                caption: "Strategic Benchmark Mapping",
                headers: ["Competitor", "Benchmark Area", "Al Nibras Response"],
                rows: [
                  [
                    "Al Nafi",
                    "Technology / professional education",
                    "Career-path courses, credible instructors, evidence-backed certificates",
                  ],
                  [
                    "DigiSkills.pk",
                    "Accessible digital skills training",
                    "Simple entry-level learning, practical outcomes, Urdu-friendly content",
                  ],
                  [
                    "Nearpeer",
                    "Online learning and assessment",
                    "Clear lesson structure, learning support, course completion analytics",
                  ],
                  [
                    "Taleemabad",
                    "School learning and teacher enablement",
                    "Parent + child experience, curriculum mapping, school-ready reporting",
                  ],
                  [
                    "Oraan",
                    "Savings habits and financial goals",
                    "Family savings education and transparent goals; no unsupported returns",
                  ],
                  [
                    "JazzCash",
                    "Payments and wallet user experience",
                    "Do not imitate licensed payment services; integrate only through approved partner route",
                  ],
                  [
                    "Easypaisa",
                    "Mass-market digital payments",
                    "Benchmark onboarding and support; do not imply affiliation",
                  ],
                  [
                    "DigiKhata",
                    "Digital records and financial visibility",
                    "Simple family ledger and understandable reports",
                  ],
                ],
              },
            ],
          },
        },
      ],
    },
    {
      id: "finance-academy",
      label: "Finance & Academy",
      href: "/finance/",
      content: {
        sectionNumber: "03.A Family MVP Scope",
        title: "Al Nibras Finance & Academy — Family MVP",
        subtitle: "Primary consumer pilot · 20–30 pilot families",
        summary:
          "Family-focused hybrid Fintech + EdTech pilot combining parent-supervised simulated allowances, family savings goals, 3 reviewed Islamic financial literacy courses, non-cash learning games, and guarded Nibras Buddy guidance in Urdu and English.",
        tables: [
          {
            caption: "MVP Build-Now Acceptance Conditions",
            headers: ["MVP: Build Now", "Acceptance Condition"],
            rows: [
              [
                "Parent account + child profile",
                "Parent verifies account; child profile is linked only by parent / authorized guardian",
              ],
              [
                "Role-based parent / child screens",
                "Parent and child permissions differ; no child can approve own requests",
              ],
              [
                "Simulated pocket-money ledger",
                "Every item is labelled 'simulation / not real money'; balance is derived from a ledger, not editable text",
              ],
              [
                "Request / approve / reject flow",
                "Parent action is timestamped; child sees status; every action has an audit record",
              ],
              [
                "Family goal tracker",
                "Goal, target, progress and contributions are visible; no promise of financial return",
              ],
              [
                "3 short reviewed courses",
                "Needs vs Wants; Budgeting & Saving; Riba / Islamic finance fundamentals",
              ],
              [
                "2–3 simple learning games",
                "Educational value and scoring rules are clear; points are non-cash",
              ],
              [
                "Nibras Buddy limited mode",
                "Only reviewed learning content; age band, safe responses, escalation and feedback",
              ],
              [
                "Urdu + English",
                "Human-reviewed copy, correct RTL layout and no mixed-script corruption",
              ],
              [
                "Basic parent progress summary",
                "Shows actual lesson / quiz events; no fabricated progress or unsupported 'financial health score'",
              ],
            ],
          },
        ],
        pageHref: "/finance/",
        pageLabel: "Open Finance App Page",
      },
      children: [
        {
          id: "parent-child-roles",
          label: "Parent & Child Roles",
          content: {
            sectionNumber: "03.A.1 Identity & Access",
            title: "Parent Account, Child Profile & Role Permissions",
            summary:
              "Strict guardian-verified onboarding with separate parent and child screens so children can learn safely while parents keep full supervisory control.",
            tables: [
              {
                headers: ["Capability", "Acceptance Condition"],
                rows: [
                  [
                    "Parent account + child profile",
                    "Parent verifies account; child profile is linked only by parent / authorized guardian",
                  ],
                  [
                    "Role-based parent / child screens",
                    "Parent and child permissions differ; no child can approve own requests",
                  ],
                  [
                    "Urdu + English",
                    "Human-reviewed copy, correct RTL layout and no mixed-script corruption",
                  ],
                  [
                    "Basic parent progress summary",
                    "Shows actual lesson / quiz events; no fabricated progress or unsupported 'financial health score'",
                  ],
                ],
              },
            ],
          },
        },
        {
          id: "simulated-ledger",
          label: "Simulated Ledger",
          content: {
            sectionNumber: "03.A.2 Money Simulation",
            title: "Simulated Pocket-Money Ledger & Family Goals",
            summary:
              "Explicitly a non-custodial learning simulation with auditable ledger entries and timestamped parent approvals — zero real-money custody in the first pilot.",
            tables: [
              {
                headers: ["Capability", "Acceptance Condition"],
                rows: [
                  [
                    "Simulated pocket-money ledger",
                    "Every item is labelled 'simulation / not real money'; balance is derived from a ledger, not editable text",
                  ],
                  [
                    "Request / approve / reject flow",
                    "Parent action is timestamped; child sees status; every action has an audit record",
                  ],
                  [
                    "Family goal tracker",
                    "Goal, target, progress and contributions are visible; no promise of financial return",
                  ],
                ],
              },
            ],
          },
        },
        {
          id: "courses-games",
          label: "Courses & Games",
          content: {
            sectionNumber: "03.A.3 Learning Core",
            title: "Reviewed Courses, Learning Games & Nibras Buddy",
            summary:
              "Focused curriculum of 3 short reviewed Islamic financial literacy courses paired with 2–3 non-cash games and guarded Buddy mode.",
            tables: [
              {
                headers: ["Capability", "Acceptance Condition"],
                rows: [
                  [
                    "3 short reviewed courses",
                    "Needs vs Wants; Budgeting & Saving; Riba / Islamic finance fundamentals",
                  ],
                  [
                    "2–3 simple learning games",
                    "Educational value and scoring rules are clear; points are non-cash",
                  ],
                  [
                    "Nibras Buddy limited mode",
                    "Only reviewed learning content; age band, safe responses, escalation and feedback",
                  ],
                ],
              },
            ],
          },
        },
        {
          id: "finance-deferred",
          label: "Deferred Scope",
          content: {
            sectionNumber: "03.A.4 Exclusions",
            title: "Defer Until Proof and Approvals",
            summary:
              "High-risk regulated financial services, unreviewed Shariah calculations, and premature scaling features are explicitly excluded from the initial pilot.",
            bulletGroups: [
              {
                heading: "Explicitly Deferred Items",
                items: [
                  "Actual wallet balances, deposits, withdrawals, remittances or peer-to-peer payments.",
                  "JazzCash / Easypaisa / bank API integrations before a signed, approved partner arrangement and compliance design.",
                  "Automated Zakat advice until formula, nisab source, assets/liabilities scope, dates and edge cases are reviewed by a qualified Shariah expert.",
                  "Investment recommendations, product comparisons that imply suitability, and any guaranteed returns.",
                  "Large course catalog and complex referral / ambassador / revenue-share schemes.",
                  "Public school dashboards with identifiable child data before school agreements, consent and access controls are in place.",
                ],
              },
            ],
          },
        },
      ],
    },
    {
      id: "ang-ai-edu",
      label: "ANG AI Edu",
      href: "/skills/",
      content: {
        sectionNumber: "03.B General Learning MVP",
        title: "ANG AI Edu — General AI & Digital Skills LMS",
        subtitle: "Narrower learning pilot · 15–20 learners",
        summary:
          "For pilot, ANG AI ko general AI / digital skills LMS rakhein. Finance-specific courses Al Nibras Academy par bhi host ho sakte hain, magar same course ko duplicate manage karne ke bajaye single content owner aur shared course catalogue strategy banayein.",
        tables: [
          {
            caption: "ANG AI Edu MVP Acceptance Conditions",
            headers: ["Build Now", "Acceptance Condition"],
            rows: [
              [
                "Student registration and profile",
                "Roles and access work; demo accounts are labelled",
              ],
              [
                "Course catalog + course details",
                "Instructor, duration, lessons, outcomes and price are accurate",
              ],
              [
                "Lesson player / reading material",
                "Resume works; completed lesson state persists",
              ],
              [
                "Quiz and assessment",
                "Scoring is deterministic; answer key and feedback reviewed",
              ],
              [
                "My Learning + progress",
                "Numbers reconcile with lesson and quiz events",
              ],
              [
                "Certificates",
                "ANG AI branding, real learner name, unique ID and verification page; issue only after defined completion criteria",
              ],
              [
                "Admin / instructor basics",
                "Authorized user can create/edit course, lesson and learner cohort",
              ],
              [
                "Basic learning analytics",
                "Clear definitions for hours, progress, completion and streak",
              ],
            ],
          },
        ],
        pageHref: "/skills/",
        pageLabel: "Visit Capabilities Page",
      },
      children: [
        {
          id: "lms-catalog",
          label: "Catalog & Profiles",
          content: {
            sectionNumber: "03.B.1 Enrollment & Discovery",
            title: "Student Registration, Profiles & Course Catalog",
            summary:
              "Clean role-based onboarding and accurate, transparent course metadata with a single content owner strategy across Al Nibras learning platforms.",
            tables: [
              {
                headers: ["Build Now", "Acceptance Condition"],
                rows: [
                  [
                    "Student registration and profile",
                    "Roles and access work; demo accounts are labelled",
                  ],
                  [
                    "Course catalog + course details",
                    "Instructor, duration, lessons, outcomes and price are accurate",
                  ],
                ],
              },
            ],
          },
        },
        {
          id: "lesson-quiz",
          label: "Player & Quizzes",
          content: {
            sectionNumber: "03.B.2 Core Learning Flow",
            title: "Lesson Player, Deterministic Quizzes & Progress",
            summary:
              "Persistent lesson resume states, deterministic assessment scoring, and reconciled progress tracking tied directly to actual learning events.",
            tables: [
              {
                headers: ["Build Now", "Acceptance Condition"],
                rows: [
                  [
                    "Lesson player / reading material",
                    "Resume works; completed lesson state persists",
                  ],
                  [
                    "Quiz and assessment",
                    "Scoring is deterministic; answer key and feedback reviewed",
                  ],
                  [
                    "My Learning + progress",
                    "Numbers reconcile with lesson and quiz events",
                  ],
                ],
              },
            ],
          },
        },
        {
          id: "verified-certificates",
          label: "Certificates",
          content: {
            sectionNumber: "03.B.3 Credentialing",
            title: "Evidence-Backed ANG AI Certificates",
            summary:
              "Certificates are issued strictly upon meeting defined completion criteria, featuring verifiable unique IDs rather than vanity completion badges.",
            bulletGroups: [
              {
                heading: "Certificate Acceptance Criteria",
                items: [
                  "ANG AI branding with verified real learner name.",
                  "Unique certificate ID paired with a public verification page.",
                  "Issued only after defined lesson completion and quiz pass criteria are satisfied.",
                ],
              },
            ],
          },
        },
        {
          id: "instructor-analytics",
          label: "Instructor & Analytics",
          content: {
            sectionNumber: "03.B.4 Operations",
            title: "Admin / Instructor Basics & Learning Analytics",
            summary:
              "Essential course authoring and cohort management tools paired with transparent metric definitions.",
            tables: [
              {
                headers: ["Build Now", "Acceptance Condition"],
                rows: [
                  [
                    "Admin / instructor basics",
                    "Authorized user can create/edit course, lesson and learner cohort",
                  ],
                  [
                    "Basic learning analytics",
                    "Clear definitions for hours, progress, completion and streak",
                  ],
                ],
              },
            ],
          },
        },
      ],
    },
    {
      id: "shared-nibras-ai",
      label: "Shared Nibras AI",
      href: "/verticals/",
      content: {
        sectionNumber: "03.C & 04. AI Service & Readiness",
        title: "Shared Nibras AI — Modes, Migration & Governance",
        summary:
          "One server-side, governed AI gateway serving role-specific modes (Curiosity Engine, Nibras Mentor, Parent Coach, and planned internal NGO Grant Writer) with strict age-band, privacy, and curriculum retrieval controls.",
        callout: {
          label: "Critical Migration Blocker",
          text: "Uploaded AI Architecture v1.0 names Gemini 2.0 Flash as the live model. Google's official deprecation schedule lists Gemini 2.0 Flash as shut down from 1 June 2026. As of 14 November 2026, the production AI endpoint must be verified and migrated to a supported stable paid-tier model before pilot.",
        },
        tables: [
          {
            caption: "Initial Shared Nibras AI Modes",
            headers: ["Mode", "Pilot Behaviour", "Guardrail"],
            rows: [
              [
                "Curiosity Engine",
                "Age-banded question, hint, explanation and follow-up",
                "'Never answer' rule na lagayein; child ko zaroorat par sahi, age-appropriate explanation bhi mile",
              ],
              [
                "Nibras Mentor",
                "Reviewed financial literacy concepts and basic budgeting education",
                "No personalized investment/credit advice; no unverified halal/haram rulings",
              ],
              [
                "Parent Coach",
                "Practical family learning activities and parent summaries",
                "No diagnosis, shame, coercion or unsupported attribution to named educators",
              ],
              [
                "NGO Grant Writer",
                "Internal-only draft assistant after data controls are ready",
                "Planned phase; every grant fact, eligibility, budget and impact metric human-verified",
              ],
            ],
          },
        ],
        pageHref: "/verticals/",
        pageLabel: "View Ecosystem Verticals",
      },
      children: [
        {
          id: "curiosity-engine",
          label: "Curiosity Engine",
          content: {
            sectionNumber: "03.C.1 Child Learning AI",
            title: "Curiosity Engine Mode",
            summary:
              "Delivers age-banded questions, hints, explanations, and follow-up prompts designed to nurture safe child curiosity without frustrating dead-ends.",
            bulletGroups: [
              {
                heading: "Pilot Behaviour & Guardrails",
                items: [
                  "Age-banded question, hint, explanation and follow-up tailored to the child's age tier.",
                  "'Never answer' rule na lagayein — child ko zaroorat par sahi, age-appropriate explanation bhi mile.",
                  "Only draws from reviewed learning content with safe escalation and feedback paths.",
                  "Never infers financial health scores from child chats or joins chat history to money records.",
                ],
              },
            ],
          },
        },
        {
          id: "mentor-coach",
          label: "Mentor & Coach",
          content: {
            sectionNumber: "03.C.2 Guidance Modes",
            title: "Nibras Mentor, Parent Coach & Grant Writer",
            summary:
              "Distinct role-bound AI assistants rather than one unsupervised chatbot trying to handle every domain.",
            tables: [
              {
                headers: ["Mode", "Pilot Behaviour", "Guardrail"],
                rows: [
                  [
                    "Nibras Mentor",
                    "Reviewed financial literacy concepts and basic budgeting education",
                    "No personalized investment/credit advice; no unverified halal/haram rulings",
                  ],
                  [
                    "Parent Coach",
                    "Practical family learning activities and parent summaries",
                    "No diagnosis, shame, coercion or unsupported attribution to named educators",
                  ],
                  [
                    "NGO Grant Writer",
                    "Internal-only draft assistant after data controls are ready",
                    "Planned phase; every grant fact, eligibility, budget and impact metric human-verified",
                  ],
                ],
              },
            ],
          },
        },
        {
          id: "model-migration",
          label: "Model Migration",
          content: {
            sectionNumber: "04.2 AI Architecture Correction",
            title: "Critical AI Model Migration & Data Privacy Tier",
            summary:
              "AI Architecture v1.0 references Gemini 2.0 Flash, which was shut down on 1 June 2026. Production model endpoints and data-processing tiers must be verified and migrated before pilot launch.",
            callout: {
              label: "Free vs Paid Tier Privacy Rule",
              text: "Google's Gemini pricing distinguishes Free and Paid tiers; free-tier content may be used to improve Google products, while paid-tier content is not. Do not send children's personal information, family financial data or identifiable chat logs to a free-tier endpoint.",
            },
            bulletGroups: [
              {
                heading: "Required Migration Actions",
                items: [
                  "Inventory the actual runtime model in code and deployment settings.",
                  "Benchmark a currently supported stable model across Urdu/English quality, child-safe responses, financial accuracy, latency, token cost and rate limits.",
                  "Do not select a model solely because an old document says 'free tier'.",
                  "Confirm current terms, retention and data-processing conditions before production use.",
                ],
              },
            ],
          },
        },
        {
          id: "ai-governance",
          label: "AI Governance",
          content: {
            sectionNumber: "04.3 Prompt & Knowledge Governance",
            title: "AI Knowledge Library, Attribution & Evaluation",
            summary:
              "Strict distinction between AI-generated drafts and scholar-approved curriculum, supported by automated red-team test sets.",
            bulletGroups: [
              {
                heading: "Knowledge & Evaluation Rules",
                items: [
                  "Replace 'trained on Abbas Hussain philosophy' with a controlled, permissioned knowledge library and clear attribution. Do not claim model training or endorsement unless technically and legally true.",
                  "Use retrieval from approved curriculum and source documents for Islamic finance, Zakat and course content; return source title and date where applicable.",
                  "Keep 'AI-generated draft' distinct from scholar-approved content. Scholar review must record reviewer, date, version and scope.",
                  "Create test sets for hallucination, prompt injection, harmful advice, privacy leakage, Urdu translation, age suitability and refusal/escalation.",
                  "AI must not infer financial health scores from child chats or join chat history to money data without a defined, lawful and consented purpose.",
                ],
              },
            ],
          },
        },
      ],
    },
    {
      id: "trust-architecture",
      label: "Trust & Tech",
      href: "/contact/",
      content: {
        sectionNumber: "04 & 05. Architecture, Regulation & Safety",
        title: "Technical Architecture, Regulation, Shariah & Child Safety",
        summary:
          "Independent product experiences backed by shared identity standards, strict data isolation, SBP/SECP regulatory boundaries, scholar-reviewed Islamic finance governance, and child-first data protection.",
        tables: [
          {
            caption: "Technical Architecture Layers",
            headers: ["Layer", "Recommended Design"],
            rows: [
              [
                "Identity",
                "Common account strategy / SSO roadmap; parent, child, learner, instructor, admin roles; guardian-child relation",
              ],
              [
                "Product data",
                "Finance learning ledger, LMS learning records and NGO programme records logically separated; no default cross-product access",
              ],
              [
                "API",
                "Server-side APIs; secrets server-only; role checks and rate limits; documented request/response contracts",
              ],
              [
                "Database",
                "Supabase can remain if current setup is secure; enforce Row Level Security (RLS), least privilege, backups and audit logs",
              ],
              [
                "AI gateway",
                "One server-side AI service with approved mode, age band, context policy, usage limits, output checks and audit metadata",
              ],
              [
                "Analytics",
                "Product events with minimal personal data; consent-aware, pseudonymous identifiers; separate child records from marketing attribution",
              ],
              [
                "Payments",
                "No custodial wallet in pilot; future integration only through licensed bank / EMI / payment partner and a reviewed contract",
              ],
              [
                "Monitoring",
                "Error logs, latency, AI cost, failed transactions (if later), abuse reports and admin audit trails",
              ],
            ],
          },
        ],
        pageHref: "/contact/",
        pageLabel: "Contact & Governance",
      },
      children: [
        {
          id: "tech-layers",
          label: "Tech Architecture",
          content: {
            sectionNumber: "04.1 Architecture Principle",
            title: "Independent Products, Clear Data Boundaries",
            summary:
              "Abhi foran sab apps ko ek database mein merge na karein. Pehle current code, tables, user IDs, auth providers, secrets aur data flows map karein.",
            tables: [
              {
                headers: ["Layer", "Recommended Design"],
                rows: [
                  [
                    "Identity",
                    "Common account strategy / SSO roadmap; parent, child, learner, instructor, admin roles; guardian-child relation",
                  ],
                  [
                    "Product data",
                    "Finance learning ledger, LMS learning records and NGO programme records logically separated; no default cross-product access",
                  ],
                  [
                    "API",
                    "Server-side APIs; secrets server-only; role checks and rate limits; documented request/response contracts",
                  ],
                  [
                    "Database",
                    "Supabase with Row Level Security (RLS), least privilege, backups and audit logs",
                  ],
                  [
                    "AI gateway",
                    "Server-side AI service with approved mode, age band, usage limits, output checks and audit metadata",
                  ],
                  [
                    "Analytics & Payments",
                    "Consent-aware pseudonymous analytics; zero custodial wallets until licensed partner contract",
                  ],
                ],
              },
            ],
          },
        },
        {
          id: "release-checklist",
          label: "Release Checklist",
          content: {
            sectionNumber: "04.4 Go-Live Controls",
            title: "Minimum Technical Release Checklist",
            summary:
              "Every control below must pass before opening the public pilot or beta cohort.",
            tables: [
              {
                headers: ["Control", "Pass Condition"],
                rows: [
                  [
                    "Authentication / authorization",
                    "Role test matrix passes for parent, child, learner, instructor and admin",
                  ],
                  [
                    "RLS and data isolation",
                    "Automated negative tests show one family cannot read another family's data",
                  ],
                  [
                    "Secrets",
                    "AI, Supabase service role and payment keys never appear in client bundle or browser logs",
                  ],
                  [
                    "Backups / recovery",
                    "Backup and restore process tested; owner and recovery time defined",
                  ],
                  [
                    "AI safety",
                    "No unresolved high-severity child safety, privacy or financial misinformation failure",
                  ],
                  [
                    "Observability",
                    "Error rate, latency, cost and user feedback can be reviewed each week",
                  ],
                ],
              },
            ],
          },
        },
        {
          id: "sbp-secp-regulation",
          label: "SBP & SECP Rules",
          content: {
            sectionNumber: "05.1 Financial Services Boundary",
            title: "SBP EMI, PSO/PSP & Regulatory Sandbox Boundaries",
            summary:
              "MVP ko financial education + parent-supervised simulation ke taur par launch karein. Actual funds hold karna, stored value issue karna, payment instrument provide karna ya customer money move karna alag regulated activities ho sakti hain. Final scope Pakistan-based fintech counsel aur relevant licensed partner se confirm karna hoga.",
            bulletGroups: [
              {
                heading: "Regulatory Frameworks to Respect",
                items: [
                  "SBP EMI Framework: SBP revised EMI regulations in 2023 (authorized EMI list updated as of 9 January 2026). Take legal opinion on licensing vs partner route before launching any stored-value wallet.",
                  "SBP Payment Systems (PSO/PSP): Authorization stages and custodial-money limitations are defined — 'payment API integration' alone does not make Al Nibras a wallet issuer or bank.",
                  "SBP Regulatory Sandbox: Offers non-licensed local startups a route to apply with a defined testing plan; do not treat it as an automatic licence, funding or unrestricted live-money permission.",
                  "SECP Regulatory Sandbox: Separate route for innovative finance solutions; seek scope-specific legal advice before entering securities, investments or SECP-regulated activities.",
                ],
              },
            ],
          },
        },
        {
          id: "shariah-child-safety",
          label: "Shariah & Safety",
          content: {
            sectionNumber: "05.2 & 05.3 Child Safety & Shariah Governance",
            title: "Children's Data Protection & Islamic Finance Governance",
            summary:
              "Guardian-first consent, minimal child data collection, documented Shariah review for Zakat/Islamic claims, and strict accounting ring-fencing.",
            bulletGroups: [
              {
                heading: "Children & Family Data Protection",
                items: [
                  "Parent/guardian consent before child account activation; child-facing privacy notice in simple Urdu and English.",
                  "Use age-bands; collect exact date of birth, school, location or contact info only when product need is established.",
                  "No targeted advertising or referral incentives directed at children. Parent account is the marketing owner.",
                  "Written retention, deletion and access rules for child chat, learning records and family financial records.",
                  "Never share family data by default with NGO, marketing tools, analytics vendors or AI providers.",
                  "Complete consent, privacy notice, data deletion request workflow, incident response and vendor review before pilot.",
                ],
              },
              {
                heading: "Islamic Finance & Zakat Governance",
                items: [
                  "Keep the Zakat calculator informational; clearly explain method, nisab source/date, lunar-year assumption, eligible assets and liabilities.",
                  "Obtain documented approval and version history from a qualified scholar / Shariah reviewer for all calculation rules and edge cases.",
                  "Use '0% interest', 'Riba-free' and 'Shariah-compliant' claims strictly for features supported by independent review.",
                  "Never confuse Noor Coins / non-cash points with real cash, deposits or redeemable stored value.",
                  "Keep bank accounts, accounting ledgers, permissions and reports separate for donations, Zakat collections, NGO grants and commercial subscriptions.",
                ],
              },
            ],
          },
        },
      ],
    },
  ],
  footer: {
    label: "Footer",
    links: [
      {
        id: "marketing-trust-rule",
        label: "Marketing Trust Rule",
        content: {
          sectionNumber: "05.4 Public Claims Discipline",
          title: "Marketing Trust & Evidence Rule",
          summary:
            "Every public number, compliance badge, or traction claim published on the website must be backed by verifiable internal records.",
          callout: {
            label: "Mandatory Publishing Gate",
            text: "Website par 12,400+ families, Rs 4.2M Zakat delivered, 96% pass rate, 38 courses aur 1,900+ certificates jaise screenshot claims supporting records ke baghair publish na karein. Har public metric ke saath definition, date range aur evidence owner ho.",
          },
        },
      },
      {
        id: "ngo-ringfence",
        label: "NGO Ring-Fencing",
        content: {
          sectionNumber: "01 & 05. NGO / Mustafai School",
          title: "NGO / Mustafai School Governance & Ring-Fencing",
          summary:
            "Mustafai School and NGO initiatives provide consent-based pilot access and social-impact learning while maintaining complete operational and financial separation from commercial subscriptions.",
          bulletGroups: [
            {
              heading: "Ring-Fencing Controls",
              items: [
                "Small, consent-based education pilot only — never force product adoption on beneficiaries.",
                "Separate bank accounts, accounting ledgers, permissions and reports for donations, Zakat collections, NGO grants and commercial subscriptions.",
                "Logically separate NGO programme records from family financial ledgers and LMS data; no default cross-product sharing.",
              ],
            },
          ],
        },
      },
      {
        id: "xml-sitemap",
        label: "XML Sitemap",
        href: "/sitemap.xml",
        external: true,
      },
      {
        id: "contact-links",
        label: "Contact & Social",
        href: "/contact/",
      },
    ],
  },
};
