"use client";

import Link from "next/link";
import { ArrowUpRight, Users, School, Handshake } from "lucide-react";
import { useI18n } from "@/components/I18nContext";
import { Reveal } from "@/components/MotionPrimitives";

const pilotTracks = [
  {
    index: "01",
    icon: Users,
    titleKey: "home.pilotTracks.t1Title",
    descKey: "home.pilotTracks.t1Desc",
  },
  {
    index: "02",
    icon: School,
    titleKey: "home.pilotTracks.t2Title",
    descKey: "home.pilotTracks.t2Desc",
  },
  {
    index: "03",
    icon: Handshake,
    titleKey: "home.pilotTracks.t3Title",
    descKey: "home.pilotTracks.t3Desc",
  },
];

export default function Partners() {
  const { localizePath, t } = useI18n();

  return (
    <section
      id="partners"
      className="relative scroll-mt-24 w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#050D1A] border-b border-white/[0.08] overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.24em] text-[#E8B84B] mb-3">
              {t("home.partnersKicker", "Pilot Program & Early Partner Inquiries")}
            </p>
            <h2 className="font-heading text-[clamp(1.75rem,5vw,2.5rem)] font-black uppercase tracking-tight text-white mb-3 break-words">
              {t("home.partnersTitle")}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {t("home.partnersSub")}
            </p>
          </div>

          <Link
            href={localizePath("/contact/")}
            className="cosmic-btn-outline inline-flex min-h-[44px] items-center justify-center gap-2 px-6 py-3.5 text-xs self-start md:self-auto whitespace-nowrap transition-transform duration-200 hover:-translate-y-0.5"
          >
            <span>{t("home.partnersCta", "Inquire About The Pilot")}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 text-[#5A9BD5]"
              aria-hidden="true"
            />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.08] border border-white/[0.08]">
          {pilotTracks.map((track, idx) => {
            const Icon = track.icon;
            return (
              <Reveal
                key={track.index}
                delay={idx * 70}
                className={`group flex flex-col justify-between p-6 sm:p-8 bg-[#0C1B30]/75 hover:bg-[#0C1B30] transition-colors duration-200 ${
                  idx === 2 ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex h-10 w-10 items-center justify-center border border-white/[0.12] group-hover:border-[#E8B84B]/60 bg-[#091628] text-[#5A9BD5] group-hover:text-[#E8B84B] transition-colors duration-200">
                      <Icon
                        className="h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-110"
                        aria-hidden="true"
                      />
                    </div>
                    <span
                      dir="ltr"
                      className="font-mono text-xs font-bold text-[#E8B84B] tabular-nums"
                    >
                      {track.index}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-extrabold uppercase tracking-[0.04em] text-white mb-3">
                    {t(track.titleKey)}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {t(track.descKey)}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
