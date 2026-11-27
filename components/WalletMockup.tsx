"use client";

import { useState } from "react";
import {
  Home,
  BarChart2,
  Award,
  User,
  CheckCircle2,
  RotateCcw,
} from "lucide-react";
import { useI18n } from "@/components/I18nContext";

const SAMPLE_QUESTS = [
  {
    id: 1,
    key: "finance.mockup.quest1",
    fallback: "Sample: Needs vs. Wants Lesson",
    reward: 50,
  },
  {
    id: 2,
    key: "finance.mockup.quest2",
    fallback: "Sample: Weekly Savings Goal",
    reward: 100,
  },
  {
    id: 3,
    key: "finance.mockup.quest3",
    fallback: "Sample: Budgeting Quiz",
    reward: 75,
  },
];

export default function WalletMockup() {
  const { t } = useI18n();
  const [completedIds, setCompletedIds] = useState<number[]>([]);
  const [activeAlert, setActiveAlert] = useState<number | null>(null);

  const samplePoints = SAMPLE_QUESTS.reduce(
    (sum, q) => (completedIds.includes(q.id) ? sum + q.reward : sum),
    0
  );

  const handleCompleteQuest = (questId: number, reward: number) => {
    if (completedIds.includes(questId)) return;
    setCompletedIds((prev) => [...prev, questId]);
    setActiveAlert(reward);
    setTimeout(() => setActiveAlert(null), 1500);
  };

  const handleReset = () => {
    setCompletedIds([]);
    setActiveAlert(null);
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-5 w-full">
      <div className="relative w-full max-w-[312px] mx-auto">
        {/* Subtle cosmic orbital ring accent behind device */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-6 rounded-full border border-white/[0.06] hidden sm:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-12 rounded-full border border-[#5A9BD5]/10 hidden sm:block"
        />

        {/* Dark Cosmic Midnight Navy Device Frame */}
        <div className="relative z-10 w-full max-w-[312px] min-h-[560px] sm:h-[596px] bg-[#050D1A] border-[8px] border-[#0F233D] rounded-[34px] shadow-[0_28px_70px_rgba(0,0,0,0.65)] overflow-hidden ring-1 ring-white/[0.12]">
          {/* Top Speaker */}
          <div className="absolute top-1.5 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 w-24 h-4 bg-[#030812] rounded-full z-20 flex items-center justify-center">
            <div className="w-10 h-1 bg-white/15 rounded-full" />
          </div>

          {/* Screen Content */}
          <div className="w-full h-full bg-[#050D1A] text-white p-4 sm:p-5 flex flex-col justify-between select-none pt-7 relative">
            {/* Explicit Sample UI Disclosure Header */}
            <div className="flex items-center justify-between text-[10px] text-[#CBD5E1] mb-3 font-mono border-b border-white/[0.08] pb-2">
              <span className="font-bold text-[#E8B84B] tracking-wider">
                {t("finance.mockup.sampleBadge", "SAMPLE UI")}
              </span>
              <span className="uppercase tracking-wider text-slate-400">
                {t("finance.mockup.previewBadge", "Simulated Preview")}
              </span>
            </div>

            {/* Simulated Ledger Card */}
            <div className="bg-[#0C1B30] border border-white/[0.1] p-4 relative overflow-hidden">
              <span
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#E04F5F] via-[#E8B84B] to-[#5A9BD5]"
              />
              <span className="font-heading text-[10px] uppercase tracking-[0.14em] text-[#E8B84B] font-bold">
                {t(
                  "finance.mockup.walletLabel",
                  "Sample UI / Simulated Learning Ledger"
                )}
              </span>

              <div className="flex items-baseline gap-2 my-2 tabular-nums">
                <span
                  key={samplePoints}
                  dir="ltr"
                  className="font-heading text-3xl font-black text-white transition-colors duration-200"
                >
                  {samplePoints.toLocaleString()}
                </span>
                <span className="font-heading text-[11px] font-bold text-[#5A9BD5] uppercase tracking-wider">
                  {t("finance.mockup.currency", "Sample Pts")}
                </span>
              </div>

              <p className="text-[10px] text-[#CBD5E1] font-medium mt-1">
                {t(
                  "finance.mockup.status",
                  "Simulation Only · Not Real Money · Not a Bank"
                )}
              </p>

              {/* Floating Sample Reward Confirmation */}
              {activeAlert !== null && (
                <div className="cosmic-enter absolute end-3 bottom-3 text-[10px] font-heading font-extrabold uppercase tracking-wider text-[#050D1A] bg-[#E8B84B] px-2 py-0.5 shadow pointer-events-none">
                  <span dir="ltr">+{activeAlert}</span>{" "}
                  {t("finance.mockup.ptsShort", "pts")}
                </div>
              )}
            </div>

            {/* Sample Quests Section */}
            <div className="flex-grow my-4 flex flex-col justify-start">
              <div className="flex items-center justify-between mb-3">
                <p className="font-heading text-[10px] font-extrabold text-[#5A9BD5] uppercase tracking-[0.16em]">
                  {t("finance.mockup.questTitle", "Sample Quests (Non-Cash)")}
                </p>
                {completedIds.length > 0 && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-[10px] font-heading uppercase tracking-wider text-[#CBD5E1] hover:text-white flex items-center gap-1 transition-colors duration-150 cursor-pointer"
                  >
                    <RotateCcw className="h-2.5 w-2.5" aria-hidden="true" />
                    {t("finance.mockup.reset", "Reset")}
                  </button>
                )}
              </div>

              <div className="space-y-2">
                {SAMPLE_QUESTS.map((quest) => {
                  const completed = completedIds.includes(quest.id);
                  return (
                    <button
                      key={quest.id}
                      type="button"
                      onClick={() => handleCompleteQuest(quest.id, quest.reward)}
                      disabled={completed}
                      className={`w-full min-h-[44px] flex items-center justify-between p-3 border text-start transition-colors duration-150 text-[11px] ${
                        completed
                          ? "bg-[#E8B84B]/10 border-[#E8B84B]/40 text-slate-400 cursor-default"
                          : "bg-[#091628] border-white/[0.08] text-white hover:border-[#5A9BD5]/60 cursor-pointer"
                      }`}
                    >
                      <div className="flex items-center gap-2 pe-2">
                        {completed ? (
                          <CheckCircle2
                            className="h-4 w-4 text-[#E8B84B] shrink-0"
                            aria-hidden="true"
                          />
                        ) : (
                          <div className="h-4 w-4 border border-white/30 shrink-0" />
                        )}
                        <span
                          className={
                            completed
                              ? "line-through text-slate-400"
                              : "font-medium"
                          }
                        >
                          {t(quest.key, quest.fallback)}
                        </span>
                      </div>
                      <span className="font-heading font-bold shrink-0 text-[#E8B84B] tabular-nums">
                        <span dir="ltr">+{quest.reward}</span>{" "}
                        {t("finance.mockup.ptsShort", "pts")}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Icon Bar */}
            <div className="flex justify-around items-center pt-3 border-t border-white/[0.08] text-slate-400">
              <Home className="h-4 w-4 text-[#5A9BD5]" aria-hidden="true" />
              <BarChart2 className="h-4 w-4" aria-hidden="true" />
              <Award className="h-4 w-4" aria-hidden="true" />
              <User className="h-4 w-4" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>

      <p className="text-xs text-[#CBD5E1] text-center max-w-[310px] leading-relaxed">
        {t(
          "finance.mockup.tapSimulate",
          "Sample UI / Simulated Learning Ledger: tap any sample quest above to test non-cash learning points. No real money or user data is shown."
        )}
      </p>
    </div>
  );
}
