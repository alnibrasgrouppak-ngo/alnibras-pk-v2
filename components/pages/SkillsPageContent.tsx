"use client";

import Link from "next/link";
import {
  Cpu,
  Code,
  ShieldCheck,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { useI18n } from "@/components/I18nContext";
import DirectAnswerBlock from "@/components/DirectAnswerBlock";
import {
  Reveal,
  HairlineReveal,
  WatermarkReveal,
} from "@/components/MotionPrimitives";

export default function SkillsPageContent() {
  const { t, localizePath } = useI18n();

  const skillCategories = [
    {
      index: "01",
      title: t(
        "skills.categories.c1.title",
        "Digital Marketing & Workflow Automation"
      ),
      icon: Cpu,
      description: t(
        "skills.categories.c1.desc",
        "Designing structured cloud workflows that automate lead capture, CRM updates, and operational reporting."
      ),
      skills: [
        {
          name: t(
            "skills.categories.c1.skills.s1",
            "Automated Customer Pipelines & Lead Capture"
          ),
          level: t("skills.categories.c1.levels.expert", "Core Track"),
        },
        {
          name: t(
            "skills.categories.c1.skills.s2",
            "Multi-Source API Synchronizations"
          ),
          level: t("skills.categories.c1.levels.advanced", "Applied"),
        },
        {
          name: t(
            "skills.categories.c1.skills.s3",
            "AI-Assisted Content & Support Workflows"
          ),
          level: t("skills.categories.c1.levels.expert", "Core Track"),
        },
        {
          name: t(
            "skills.categories.c1.skills.s4",
            "Structured CRM Synchronization Loops"
          ),
          level: t("skills.categories.c1.levels.advanced", "Applied"),
        },
      ],
      tools: [
        t("skills.categories.c1.tools.t1", "n8n.io"),
        t("skills.categories.c1.tools.t2", "Make.com"),
        t("skills.categories.c1.tools.t3", "HubSpot CRM"),
        t("skills.categories.c1.tools.t4", "Zapier"),
        t("skills.categories.c1.tools.t5", "Meta API"),
      ],
    },
    {
      index: "02",
      title: t(
        "skills.categories.c2.title",
        "Growth Strategy & Next.js Web Engineering"
      ),
      icon: Code,
      description: t(
        "skills.categories.c2.desc",
        "Building accessible, fast-loading web applications with strong technical SEO and clean TypeScript architecture."
      ),
      skills: [
        {
          name: t(
            "skills.categories.c2.skills.s1",
            "Full-Stack React & Next.js App Router Engineering"
          ),
          level: t("skills.categories.c2.levels.expert", "Core Track"),
        },
        {
          name: t(
            "skills.categories.c2.skills.s2",
            "Technical SEO & Core Web Vitals Optimization"
          ),
          level: t("skills.categories.c2.levels.expert", "Core Track"),
        },
        {
          name: t(
            "skills.categories.c2.skills.s3",
            "Responsive UI Systems & Accessibility Audits"
          ),
          level: t("skills.categories.c2.levels.advanced", "Applied"),
        },
        {
          name: t(
            "skills.categories.c2.skills.s4",
            "Bilingual LTR / RTL Web Architecture"
          ),
          level: t("skills.categories.c2.levels.advanced", "Applied"),
        },
      ],
      tools: [
        t("skills.categories.c2.tools.t1", "Next.js (App Router)"),
        t("skills.categories.c2.tools.t2", "TypeScript"),
        t("skills.categories.c2.tools.t3", "Tailwind CSS"),
        t("skills.categories.c2.tools.t4", "CSS Motion & Web Animations"),
        t("skills.categories.c2.tools.t5", "Lighthouse Audits"),
      ],
    },
    {
      index: "03",
      title: t(
        "skills.categories.c3.title",
        "Islamic Financial Learning Product Architecture"
      ),
      icon: ShieldCheck,
      description: t(
        "skills.categories.c3.desc",
        "Designing parent-supervised simulated learning ledgers, interactive curricula, and mobile-first family experiences."
      ),
      skills: [
        {
          name: t(
            "skills.categories.c3.skills.s1",
            "Simulated Learning Ledger Specifications"
          ),
          level: t("skills.categories.c3.levels.expert", "Core Track"),
        },
        {
          name: t(
            "skills.categories.c3.skills.s2",
            "Non-Cash Learning Quest & Progression Systems"
          ),
          level: t("skills.categories.c3.levels.expert", "Core Track"),
        },
        {
          name: t(
            "skills.categories.c3.skills.s3",
            "Mobile-First Family Pilot Testing"
          ),
          level: t("skills.categories.c3.levels.advanced", "Applied"),
        },
        {
          name: t(
            "skills.categories.c3.skills.s4",
            "Parent-Child Role & Approval Flows"
          ),
          level: t("skills.categories.c3.levels.expert", "Core Track"),
        },
      ],
      tools: [
        t("skills.categories.c3.tools.t1", "Product Specs"),
        t("skills.categories.c3.tools.t2", "Figma Prototyping"),
        t("skills.categories.c3.tools.t3", "Islamic Finance Curriculum"),
        t("skills.categories.c3.tools.t4", "UX Wireframing"),
      ],
    },
  ];

  return (
    <div className="min-h-screen min-h-[100svh] w-full bg-[#050D1A] text-white overflow-x-clip">
      {/* Dark Cosmic Header */}
      <section className="relative w-full overflow-x-clip overflow-y-hidden pt-24 pb-16 sm:pt-28 sm:pb-24 px-4 sm:px-6 lg:px-8 border-b border-white/[0.08] cosmic-nebula-hero cosmic-grid-bg">
        {/* Oversized Faint Watermark */}
        <WatermarkReveal
          parallaxOffset={22}
          className="pointer-events-none select-none absolute -top-2 end-4 lg:end-12 font-heading text-[6.5rem] sm:text-[10rem] lg:text-[14rem] font-black uppercase tracking-[0.08em] leading-none text-white/[0.035]"
        >
          {t("skills.watermark", "SKILLS")}
        </WatermarkReveal>

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="max-w-3xl relative ps-5 cosmic-enter">
            <HairlineReveal
              orientation="vertical"
              delay={120}
              className="cosmic-accent-rail absolute start-0 top-1 bottom-1 w-[3px]"
            />
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.26em] text-[#E8B84B] mb-3">
              {t("skills.badge", "Operational Capabilities")}
            </p>
            <h1 className="font-heading text-[clamp(2rem,6.5vw,3.75rem)] font-black uppercase tracking-tight text-white leading-[1.06] mb-5 break-words">
              {t("skills.heroTitle", "Our Core Competencies")}
            </h1>
            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-2xl">
              {t(
                "skills.heroSub",
                "Technical foundations, workflow automation, and product design capabilities cultivated across the Al Nibras Group ecosystem and Student Operators tracks."
              )}
            </p>
          </div>
        </div>
      </section>

      {/* AEO Direct Answer Summary */}
      <DirectAnswerBlock page="skills" />

      {/* Capability Matrix */}
      <section className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#091628] border-b border-white/[0.08]">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl mb-14">
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.26em] text-[#5A9BD5] mb-3">
              {t("skills.gridBadge", "Capability Matrix")}
            </p>
            <h2 className="font-heading text-[clamp(1.75rem,5vw,3rem)] font-black uppercase tracking-tight text-white mb-4 break-words">
              {t("skills.gridTitle", "Operational Strengths")}
            </h2>
            <p className="text-base text-[#CBD5E1] leading-relaxed">
              {t(
                "skills.gridSub",
                "Pairing modern software engineering with practical marketing operations and educational product design."
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <Reveal
                  as="article"
                  key={cat.index}
                  delay={idx * 70}
                  className={`cosmic-surface p-5 sm:p-8 flex flex-col justify-between relative overflow-hidden ${
                    idx === 2 ? "md:col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#E04F5F] via-[#E8B84B] to-[#5A9BD5] opacity-80"
                  />
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex h-11 w-11 items-center justify-center border border-white/[0.12] bg-[#050D1A] text-[#E8B84B]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-heading text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#5A9BD5] tabular-nums">
                        {t("skills.verticalLabel", "Track")} {cat.index}
                      </span>
                    </div>

                    <h3 className="font-heading text-lg font-extrabold uppercase tracking-tight text-white mb-3 leading-snug">
                      {cat.title}
                    </h3>

                    <p className="text-sm text-[#CBD5E1] leading-relaxed mb-7">
                      {cat.description}
                    </p>

                    <div className="space-y-3 mb-7">
                      <p className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-[#E8B84B]">
                        {t("skills.coreDisciplines", "Core Disciplines")}
                      </p>
                      <ul className="space-y-3">
                        {cat.skills.map((skill, sIdx) => (
                          <li
                            key={sIdx}
                            className="flex items-start justify-between gap-3 text-sm"
                          >
                            <div className="flex items-start gap-2 text-slate-200">
                              <CheckCircle2
                                className="h-4 w-4 text-[#5A9BD5] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{skill.name}</span>
                            </div>
                            <span className="font-heading text-[10px] font-bold uppercase tracking-wider text-slate-400 shrink-0 mt-0.5">
                              {skill.level}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Toolchain List */}
                  <div className="pt-5 border-t border-white/[0.08]">
                    <p className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-3">
                      {t("skills.ecosystemFrameworks", "Ecosystem Tools")}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {cat.tools.map((tool, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 text-xs font-medium border border-white/[0.1] bg-[#050D1A]/80 text-[#CBD5E1]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom Partnership CTA */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-[#050D1A] cosmic-grid-bg">
        <div className="mx-auto max-w-7xl">
          <div className="cosmic-surface relative overflow-hidden px-5 py-10 sm:px-14 sm:py-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7 sm:gap-8">
            <span
              aria-hidden="true"
              className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#E04F5F] via-[#E8B84B] to-[#5A9BD5]"
            />
            <div className="max-w-2xl">
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.26em] text-[#E8B84B] mb-2.5">
                {t("skills.ctaKicker", "Collaborate")}
              </p>
              <h2 className="font-heading text-[clamp(1.5rem,4.5vw,2rem)] font-black uppercase text-white tracking-tight mb-3 break-words">
                {t(
                  "skills.ctaTitle",
                  "Align With Our Operational Infrastructure"
                )}
              </h2>
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                {t(
                  "skills.ctaSub",
                  "We welcome educators, technical mentors, and institutional partners interested in collaborating on pilot training cohorts."
                )}
              </p>
            </div>

            <Link
              href={localizePath("/contact/")}
              className="cosmic-cta inline-flex min-h-[48px] items-center justify-center gap-2 px-7 py-3.5 text-xs shrink-0 whitespace-nowrap"
            >
              {t("skills.ctaBtn", "Initiate Operational Connection")}
              <ArrowUpRight
                className="h-4 w-4 rtl:-scale-x-100"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
