"use client";

import { GraduationCap, Wallet, Laptop, RefreshCw } from "lucide-react";
import { useI18n } from "@/components/I18nContext";
import { Reveal } from "@/components/MotionPrimitives";

interface InteractiveFlowProps {
  activeStep?: number | null;
  setActiveStep?: (step: number | null) => void;
}

export default function InteractiveFlow({
  activeStep,
  setActiveStep,
}: InteractiveFlowProps) {
  const { t } = useI18n();

  const nodes = [
    {
      id: 1,
      icon: GraduationCap,
      title: t("home.flow.s1.title", "1. School"),
      description: t(
        "home.flow.s1.desc",
        "Mustafai School System delivers foundational education and structured digital orientation."
      ),
    },
    {
      id: 2,
      icon: Wallet,
      title: t("home.flow.s2.title", "2. Finance Learning"),
      description: t(
        "home.flow.s2.desc",
        "Families practice budgeting and saving through our parent-supervised simulated learning ledger."
      ),
    },
    {
      id: 3,
      icon: Laptop,
      title: t("home.flow.s3.title", "3. Skills & Operators"),
      description: t(
        "home.flow.s3.desc",
        "Student Operators Program trains advanced learners in supervised web engineering and digital operations."
      ),
    },
    {
      id: 4,
      icon: RefreshCw,
      title: t("home.flow.s4.title", "4. Sustainability"),
      description: t(
        "home.flow.s4.desc",
        "Structured enterprise tracks help sustain and expand long-term educational access."
      ),
    },
  ];

  return (
    <div className="relative mx-auto max-w-5xl px-4 py-8">
      {/* Architectural Hairline Flow Connector for desktop view */}
      <div
        aria-hidden="true"
        className="absolute inset-x-12 top-16 hidden md:block z-0 pointer-events-none h-px bg-gradient-to-r from-[#E04F5F]/40 via-[#E8B84B]/50 to-[#5A9BD5]/40"
      />

      {/* Nodes Container */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">
        {nodes.map((node, idx) => {
          const Icon = node.icon;
          const isActive = activeStep === node.id;
          return (
            <Reveal
              key={node.id}
              delay={idx * 80}
              className={`cosmic-surface flex flex-col items-center p-6 transition-[transform,border-color] duration-300 ease-out hover:-translate-y-1 group cursor-pointer ${
                isActive
                  ? "border-[#E8B84B]/70 -translate-y-1"
                  : "hover:border-[#5A9BD5]/55"
              }`}
            >
              <div
                onMouseEnter={() => setActiveStep?.(node.id)}
                onMouseLeave={() => setActiveStep?.(null)}
                className="flex flex-col items-center w-full"
              >
                <div className="flex h-14 w-14 items-center justify-center border border-white/[0.12] bg-[#050D1A] text-[#E8B84B] group-hover:border-[#5A9BD5] transition-colors duration-300 mb-5">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3 className="font-heading text-base font-extrabold uppercase tracking-tight text-white mb-2 text-center group-hover:text-[#E8B84B] transition-colors duration-300 select-none">
                  {node.title}
                </h3>

                <p className="text-xs text-[#CBD5E1] text-center leading-relaxed">
                  {node.description}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
