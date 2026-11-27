"use client";

import type { ComparisonTableConfig } from "@/lib/aeo-content";

export default function ComparisonMatrix({
  config,
  id,
  backgroundClass = "bg-[#050D1A]",
}: {
  config: ComparisonTableConfig;
  id: string;
  backgroundClass?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 ${backgroundClass} border-t border-white/[0.08] overflow-x-clip`}
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl mb-8 sm:mb-10">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.24em] text-[#E8B84B] mb-3">
            {config.kicker}
          </p>
          <h2
            id={`${id}-heading`}
            className="font-heading text-[clamp(1.6rem,4.8vw,2.5rem)] font-black uppercase tracking-tight text-white mb-3 break-words"
          >
            {config.heading}
          </h2>
          <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
            {config.sub}
          </p>
        </div>

        <div className="bg-[#0C1B30] border border-white/10 overflow-hidden">
          <div className="overflow-x-auto touch-scroll-x">
            <table className="w-full text-start border-collapse text-sm">
              <thead>
                <tr className="bg-[#050D1A]/85 border-b border-white/10">
                  {config.headers.map((header, idx) => (
                    <th
                      key={idx}
                      scope="col"
                      className="px-4 sm:px-6 py-4 font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#E8B84B] text-start whitespace-nowrap"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.08]">
                {config.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="hover:bg-[#102542]/70 transition-colors duration-150"
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-4 sm:px-6 py-4 align-top leading-relaxed text-start ${
                          cIdx === 0
                            ? "font-semibold text-white min-w-[200px]"
                            : "text-[#CBD5E1] min-w-[220px]"
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
