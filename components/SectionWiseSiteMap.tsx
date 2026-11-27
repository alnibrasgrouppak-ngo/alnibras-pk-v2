"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  getSiteMapData,
  type SiteMapConfig,
  type SiteMapNodeContent,
} from "@/data/sitemapData";
import { useI18n } from "@/components/I18nContext";

interface SectionWiseSiteMapProps {
  data?: SiteMapConfig;
  inspectorHint?: string;
  allTabLabel?: string;
  tablistLabel?: string;
}

interface NodeEntry {
  id: string;
  label: string;
  parentLabel?: string;
  content: SiteMapNodeContent;
}

function DetailPanel({
  entry,
  openPageFallback,
  compact = false,
}: {
  entry: NodeEntry;
  openPageFallback: string;
  compact?: boolean;
}) {
  const { content } = entry;

  return (
    <article
      className={`${
        compact
          ? "pt-8 border-t border-neutral-200 first:pt-0 first:border-t-0"
          : ""
      }`}
    >
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
        <div className="space-y-1.5">
          <p className="text-xs font-medium tracking-wide text-[#8A670E]">
            {content.sectionNumber}
            {entry.parentLabel ? (
              <>
                <span className="mx-2 text-neutral-400" aria-hidden="true">
                  /
                </span>
                <span className="text-neutral-500">{entry.parentLabel}</span>
              </>
            ) : null}
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#141414] tracking-tight leading-snug">
            {content.title}
          </h2>
          {content.subtitle ? (
            <p className="text-xs sm:text-sm text-neutral-500 font-medium">
              {content.subtitle}
            </p>
          ) : null}
        </div>

        {content.pageHref ? (
          <Link
            href={content.pageHref}
            className="inline-flex min-h-[44px] items-center gap-1.5 self-start px-4 py-2 rounded-lg bg-[#FCFBE8] border border-[#E6DFB5] text-xs font-semibold text-[#1A1A1A] hover:border-[#AA8015] hover:bg-[#FAF5CE] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            {content.pageLabel || openPageFallback}
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        ) : null}
      </div>

      {/* Summary Prose */}
      <p className="text-sm sm:text-[15px] text-neutral-700 leading-relaxed max-w-4xl mb-6">
        {content.summary}
      </p>

      {/* Optional Highlight Callout */}
      {content.callout ? (
        <div className="rounded-xl bg-[#FDFCEF] border border-[#EAE2B7] px-5 py-4 mb-6">
          <p className="text-xs font-semibold text-[#8A670E] mb-1">
            {content.callout.label}
          </p>
          <p className="text-sm text-[#262626] leading-relaxed">
            {content.callout.text}
          </p>
        </div>
      ) : null}

      {/* Structured Tables */}
      {content.tables?.map((table, tIdx) => (
        <div key={tIdx} className="mb-6 last:mb-0">
          {table.caption ? (
            <h3 className="text-sm font-semibold text-[#1A1A1A] mb-3">
              {table.caption}
            </h3>
          ) : null}
          <div className="overflow-x-auto touch-scroll-x rounded-xl border border-neutral-200 bg-white">
            <table className="w-full text-start border-collapse text-sm tabular-nums">
              <thead>
                <tr className="bg-[#FAF9F0] border-b border-neutral-200">
                  {table.headers.map((header, hIdx) => (
                    <th
                      key={hIdx}
                      scope="col"
                      className="px-4 py-3 text-xs font-semibold text-[#1F1F1F] whitespace-nowrap text-start"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200/80">
                {table.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="hover:bg-[#FDFCEF]/60 transition-colors duration-150"
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-4 py-3 align-top leading-relaxed text-start ${
                          cIdx === 0
                            ? "font-semibold text-[#171717] min-w-[160px]"
                            : "text-neutral-700"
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
      ))}

      {/* Structured Bullet Lists */}
      {content.bulletGroups?.map((group, gIdx) => (
        <div
          key={gIdx}
          className="rounded-xl border border-neutral-200/90 bg-[#FAFAF7] p-5 mb-5 last:mb-0"
        >
          <h3 className="text-sm font-semibold text-[#171717] mb-3">
            {group.heading}
          </h3>
          <ul className="space-y-2.5 text-sm text-neutral-700 leading-relaxed list-disc ps-5 marker:text-[#AA8015]">
            {group.items.map((item, iIdx) => (
              <li key={iIdx}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </article>
  );
}

export default function SectionWiseSiteMap({
  data: customData,
  inspectorHint,
  allTabLabel,
  tablistLabel,
}: SectionWiseSiteMapProps) {
  const { locale, t } = useI18n();
  const data = customData ?? getSiteMapData(locale);

  const resolvedInspectorHint =
    inspectorHint ??
    t(
      "sitemap.inspectorHint",
      "Click any node above to inspect its page and section details"
    );
  const resolvedAllTabLabel =
    allTabLabel ?? t("sitemap.allTab", "All Mapped Sections");
  const resolvedTablistLabel =
    tablistLabel ?? t("sitemap.tablistAria", "Website map view mode");
  const openPageFallback = t("sitemap.openPage", "Open Page");

  const [selectedId, setSelectedId] = useState<string>(data.root.id);
  const [viewMode, setViewMode] = useState<"selected" | "all">("selected");
  const detailRef = useRef<HTMLDivElement | null>(null);

  const nodeIndex = useMemo(() => {
    const map = new Map<string, NodeEntry>();
    const list: NodeEntry[] = [];

    const rootEntry: NodeEntry = {
      id: data.root.id,
      label: data.root.label,
      content: data.root.content,
    };
    map.set(rootEntry.id, rootEntry);
    list.push(rootEntry);

    for (const branch of data.branches) {
      const branchEntry: NodeEntry = {
        id: branch.id,
        label: branch.label,
        content: branch.content,
      };
      map.set(branchEntry.id, branchEntry);
      list.push(branchEntry);

      for (const leaf of branch.children) {
        const leafEntry: NodeEntry = {
          id: leaf.id,
          label: leaf.label,
          parentLabel: branch.label,
          content: leaf.content,
        };
        map.set(leafEntry.id, leafEntry);
        list.push(leafEntry);
      }
    }

    for (const fLink of data.footer.links) {
      if (fLink.content) {
        const footerEntry: NodeEntry = {
          id: fLink.id,
          label: fLink.label,
          parentLabel: data.footer.label,
          content: fLink.content,
        };
        map.set(footerEntry.id, footerEntry);
        list.push(footerEntry);
      }
    }

    return { map, list };
  }, [data]);

  const activeEntry =
    nodeIndex.map.get(selectedId) || nodeIndex.map.get(data.root.id)!;

  const handleSelectNode = (id: string) => {
    setSelectedId(id);
    setViewMode("selected");
    if (detailRef.current) {
      const rect = detailRef.current.getBoundingClientRect();
      if (rect.top > window.innerHeight - 120) {
        detailRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const branchCount = data.branches.length;

  return (
    <section
      aria-labelledby="section-wise-sitemap-title"
      className="relative w-full py-10 sm:py-14 px-4 sm:px-6 lg:px-8 space-y-8"
    >
      {/* 1. Architectural Blueprint Tree Card */}
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-2xl bg-[#FFFFFF] text-[#171717] border border-neutral-200/90 shadow-[0_20px_60px_rgba(0,0,0,0.08)] dark:border-white/10 dark:shadow-[0_24px_70px_rgba(0,0,0,0.45)] px-4 py-8 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
        {/* Subtle Fading Blueprint Grid Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(148, 148, 142, 0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 148, 142, 0.22) 1px, transparent 1px)",
            backgroundSize: "58px 58px",
            backgroundPosition: "center center",
            maskImage:
              "radial-gradient(ellipse 70% 72% at 50% 54%, rgba(0,0,0,0.95) 35%, rgba(0,0,0,0) 88%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 72% at 50% 54%, rgba(0,0,0,0.95) 35%, rgba(0,0,0,0) 88%)",
          }}
        />

        {/* Centered Editorial Title */}
        <div className="cosmic-enter relative z-10 text-center mb-9 sm:mb-11">
          <p className="font-heading italic text-xl sm:text-3xl font-normal text-[#1E1E1E] tracking-tight mb-0.5">
            {data.kicker}
          </p>
          <h1
            id="section-wise-sitemap-title"
            className="font-body text-[clamp(1.85rem,6vw,3.25rem)] font-extrabold tracking-tight text-[#111111] leading-[1.08] break-words"
          >
            {data.title}
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-neutral-500 max-w-2xl mx-auto">
            {data.metaLine}
          </p>
        </div>

        {/* Desktop Tree Diagram */}
        <div className="relative z-10 hidden lg:flex flex-col items-center">
          {/* Level 0: Root Home Node */}
          <div className="flex flex-col items-center">
            <button
              type="button"
              onClick={() => handleSelectNode(data.root.id)}
              aria-pressed={selectedId === data.root.id && viewMode === "selected"}
              className={`inline-flex items-center justify-center min-w-[168px] px-8 py-3 rounded-lg text-base font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AA8015] whitespace-nowrap cursor-pointer ${
                selectedId === data.root.id && viewMode === "selected"
                  ? "bg-[#FAF4C8] border border-[#AA8015] text-[#111111] shadow-[0_8px_22px_rgba(170,128,21,0.22)]"
                  : "bg-[#FCFBE8] border border-[#F1ECC9] text-[#1A1A1A] shadow-[0_6px_20px_rgba(186,174,118,0.16)] hover:border-[#D4AF37] hover:bg-[#FAF7D4] hover:-translate-y-0.5"
              }`}
            >
              {data.root.label}
            </button>
            <div className="w-px h-9 bg-[#CFCFC9]" aria-hidden="true" />
          </div>

          {/* Level 1 & Level 2: Branches + Child Leaves */}
          <div
            className="w-full grid"
            style={{
              gridTemplateColumns: `repeat(${branchCount}, minmax(0, 1fr))`,
            }}
          >
            {data.branches.map((branch, idx) => {
              const isFirst = idx === 0;
              const isLast = idx === branchCount - 1;
              const isBranchActive =
                selectedId === branch.id && viewMode === "selected";

              return (
                <div
                  key={branch.id}
                  className="flex flex-col items-center relative"
                >
                  {/* Top Horizontal Spine + Drop Stem (RTL-safe logical start/end) */}
                  <div className="relative w-full h-7" aria-hidden="true">
                    {branchCount > 1 && (
                      <div
                        className={`absolute top-0 h-px bg-[#CFCFC9] ${
                          isFirst
                            ? "start-1/2 end-0"
                            : isLast
                            ? "start-0 end-1/2"
                            : "start-0 end-0"
                        }`}
                      />
                    )}
                    <div className="absolute top-0 start-1/2 w-px h-full bg-[#CFCFC9]" />
                  </div>

                  {/* Level 1 Branch Node */}
                  <div className="px-2 w-full flex justify-center">
                    <button
                      type="button"
                      onClick={() => handleSelectNode(branch.id)}
                      aria-pressed={isBranchActive}
                      className={`inline-flex items-center justify-center w-full max-w-[174px] px-4 py-2.5 rounded-lg text-sm font-medium text-center transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AA8015] whitespace-nowrap cursor-pointer ${
                        isBranchActive
                          ? "bg-[#FAF4C8] border border-[#AA8015] text-[#111111] shadow-[0_8px_20px_rgba(170,128,21,0.22)]"
                          : "bg-[#FCFBE8] border border-[#F1ECC9] text-[#1A1A1A] shadow-[0_6px_18px_rgba(186,174,118,0.15)] hover:border-[#D4AF37] hover:bg-[#FAF7D4] hover:-translate-y-0.5"
                      }`}
                    >
                      {branch.label}
                    </button>
                  </div>

                  {/* Vertical connector stem through children down to bottom collector */}
                  <div className="relative flex-1 w-full flex flex-col items-center pt-5 pb-6 px-2">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 bottom-0 start-1/2 w-px bg-[#D7D7D1]"
                    />

                    {/* Level 2 Child Leaf Nodes */}
                    <ul className="relative z-10 w-full flex flex-col items-center gap-3">
                      {branch.children.map((leaf) => {
                        const isLeafActive =
                          selectedId === leaf.id && viewMode === "selected";
                        return (
                          <li
                            key={leaf.id}
                            className="w-full flex justify-center"
                          >
                            <button
                              type="button"
                              onClick={() => handleSelectNode(leaf.id)}
                              aria-pressed={isLeafActive}
                              className={`inline-flex items-center justify-center min-w-[116px] max-w-[172px] px-3.5 py-2 rounded-md text-xs font-medium text-center transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AA8015] cursor-pointer ${
                                isLeafActive
                                  ? "bg-[#FAF4C8] border border-[#AA8015] text-[#111111] shadow-[0_6px_16px_rgba(170,128,21,0.2)]"
                                  : "bg-[#FDFCEF] border border-[#F2EED2] text-[#2B2B2B] shadow-[0_4px_12px_rgba(186,174,118,0.13)] hover:border-[#D4AF37] hover:text-[#111111] hover:bg-[#FAF6D2] hover:-translate-y-0.5"
                              }`}
                            >
                              {leaf.label}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Bottom Collector Spine (RTL-safe logical start/end) */}
                  <div className="relative w-full h-6" aria-hidden="true">
                    <div className="absolute top-0 start-1/2 w-px h-full bg-[#CFCFC9]" />
                    {branchCount > 1 && (
                      <div
                        className={`absolute bottom-0 h-px bg-[#CFCFC9] ${
                          isFirst
                            ? "start-1/2 end-0"
                            : isLast
                            ? "start-0 end-1/2"
                            : "start-0 end-0"
                        }`}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Vertical trunk down into Footer */}
          <div className="w-px h-7 bg-[#CFCFC9]" aria-hidden="true" />

          {/* Bottom Root: Footer Card */}
          <div className="w-full max-w-lg rounded-xl bg-[#FCFBE8] border border-[#F1ECC9] px-8 py-4 text-center shadow-[0_8px_24px_rgba(186,174,118,0.16)]">
            <p className="text-sm font-semibold text-[#1A1A1A] mb-2">
              {data.footer.label}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5">
              {data.footer.links.map((link) => {
                if (link.content) {
                  const isFooterActive =
                    selectedId === link.id && viewMode === "selected";
                  return (
                    <button
                      key={link.id}
                      type="button"
                      onClick={() => handleSelectNode(link.id)}
                      aria-pressed={isFooterActive}
                      className={`text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:underline whitespace-nowrap cursor-pointer ${
                        isFooterActive
                          ? "text-[#8A670E] underline underline-offset-4"
                          : "text-[#3A3A3A] hover:text-[#AA8015]"
                      }`}
                    >
                      {link.label}
                    </button>
                  );
                }
                if (link.external && link.href) {
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-[#3A3A3A] hover:text-[#AA8015] transition-colors duration-150 whitespace-nowrap"
                    >
                      {link.label}
                    </a>
                  );
                }
                return (
                  <Link
                    key={link.id}
                    href={link.href || "/"}
                    className="text-xs font-medium text-[#3A3A3A] hover:text-[#AA8015] transition-colors duration-150 whitespace-nowrap"
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Tree View */}
        <div className="relative z-10 flex flex-col items-center lg:hidden">
          <button
            type="button"
            onClick={() => handleSelectNode(data.root.id)}
            aria-pressed={selectedId === data.root.id && viewMode === "selected"}
            className={`inline-flex min-h-[44px] items-center justify-center min-w-[160px] px-7 py-2.5 rounded-lg text-base font-medium transition-all duration-150 cursor-pointer ${
              selectedId === data.root.id && viewMode === "selected"
                ? "bg-[#FAF4C8] border border-[#AA8015] text-[#111111]"
                : "bg-[#FCFBE8] border border-[#F1ECC9] text-[#1A1A1A] shadow-[0_6px_18px_rgba(186,174,118,0.16)]"
            }`}
          >
            {data.root.label}
          </button>

          <div className="w-px h-6 bg-[#CFCFC9]" aria-hidden="true" />

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {data.branches.map((branch) => {
              const isBranchActive =
                selectedId === branch.id && viewMode === "selected";
              return (
                <div
                  key={branch.id}
                  className="flex flex-col items-center rounded-xl bg-[#FFFFFF]/85 border border-[#ECEAD9] p-4"
                >
                  <button
                    type="button"
                    onClick={() => handleSelectNode(branch.id)}
                    aria-pressed={isBranchActive}
                    className={`inline-flex min-h-[44px] items-center justify-center w-full px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-150 cursor-pointer ${
                      isBranchActive
                        ? "bg-[#FAF4C8] border border-[#AA8015] text-[#111111]"
                        : "bg-[#FCFBE8] border border-[#F1ECC9] text-[#1A1A1A] shadow-[0_4px_14px_rgba(186,174,118,0.14)]"
                    }`}
                  >
                    {branch.label}
                  </button>

                  <div className="w-px h-4 bg-[#D7D7D1]" aria-hidden="true" />

                  <ul className="w-full flex flex-col items-center gap-2.5">
                    {branch.children.map((leaf) => {
                      const isLeafActive =
                        selectedId === leaf.id && viewMode === "selected";
                      return (
                        <li key={leaf.id} className="w-full flex justify-center">
                          <button
                            type="button"
                            onClick={() => handleSelectNode(leaf.id)}
                            aria-pressed={isLeafActive}
                            className={`inline-flex min-h-[44px] items-center justify-center w-full max-w-[230px] px-3.5 py-2 rounded-md text-xs font-medium transition-all duration-150 cursor-pointer ${
                              isLeafActive
                                ? "bg-[#FAF4C8] border border-[#AA8015] text-[#111111]"
                                : "bg-[#FDFCEF] border border-[#F2EED2] text-[#2B2B2B] shadow-[0_3px_10px_rgba(186,174,118,0.11)]"
                            }`}
                          >
                            {leaf.label}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="w-px h-6 bg-[#CFCFC9]" aria-hidden="true" />

          <div className="w-full max-w-md rounded-xl bg-[#FCFBE8] border border-[#F1ECC9] px-5 py-4 text-center shadow-[0_8px_22px_rgba(186,174,118,0.15)]">
            <p className="text-sm font-semibold text-[#1A1A1A] mb-2">
              {data.footer.label}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
              {data.footer.links.map((link) => {
                if (link.content) {
                  return (
                    <button
                      key={link.id}
                      type="button"
                      onClick={() => handleSelectNode(link.id)}
                      className="inline-flex min-h-[44px] items-center px-1 text-xs font-medium text-[#3A3A3A] hover:text-[#AA8015] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                    >
                      {link.label}
                    </button>
                  );
                }
                if (link.external && link.href) {
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center px-1 text-xs font-medium text-[#3A3A3A] hover:text-[#AA8015] transition-colors duration-150 whitespace-nowrap"
                    >
                      {link.label}
                    </a>
                  );
                }
                return (
                  <Link
                    key={link.id}
                    href={link.href || "/"}
                    className="inline-flex min-h-[44px] items-center px-1 text-xs font-medium text-[#3A3A3A] hover:text-[#AA8015] transition-colors duration-150 whitespace-nowrap"
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Quiet Decision Principle Footnote */}
        <p className="relative z-10 mt-8 text-center text-xs text-neutral-500">
          {data.decisionPrinciple}
        </p>
      </div>

      {/* 2. Interactive Section Detail Inspector */}
      <div
        ref={detailRef}
        className="scroll-mt-24 mx-auto max-w-6xl rounded-2xl bg-[#FFFFFF] text-[#171717] border border-neutral-200/90 shadow-[0_14px_40px_rgba(0,0,0,0.06)] dark:border-white/10 px-4 py-6 sm:px-10 sm:py-10"
      >
        {/* Top Inspector Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 mb-7 border-b border-neutral-200">
          <div className="text-xs text-neutral-500">
            <span>{resolvedInspectorHint}</span>
            <span className="mx-2 text-neutral-300" aria-hidden="true">
              ·
            </span>
            <span className="font-medium text-[#1A1A1A]">
              {viewMode === "selected"
                ? `${t("sitemap.viewingPrefix", "Viewing:")} ${activeEntry.label}`
                : `${t("sitemap.showingAllPrefix", "Showing all")} ${nodeIndex.list.length} ${t("sitemap.showingAllSuffix", "mapped nodes")}`}
            </span>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-neutral-100 self-start sm:self-auto"
            role="tablist"
            aria-label={resolvedTablistLabel}
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "selected"}
              onClick={() => setViewMode("selected")}
              className={`min-h-[44px] px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                viewMode === "selected"
                  ? "bg-white text-[#141414] shadow-sm"
                  : "text-neutral-600 hover:text-[#141414]"
              }`}
            >
              {t("sitemap.selectedTab", "Selected Section")}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "all"}
              onClick={() => setViewMode("all")}
              className={`min-h-[44px] px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                viewMode === "all"
                  ? "bg-white text-[#141414] shadow-sm"
                  : "text-neutral-600 hover:text-[#141414]"
              }`}
            >
              {resolvedAllTabLabel}
            </button>
          </div>
        </div>

        {/* Rendered Content */}
        {viewMode === "selected" ? (
          <DetailPanel
            entry={activeEntry}
            openPageFallback={openPageFallback}
          />
        ) : (
          <div className="space-y-8">
            {nodeIndex.list.map((entry) => (
              <DetailPanel
                key={entry.id}
                entry={entry}
                openPageFallback={openPageFallback}
                compact
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
