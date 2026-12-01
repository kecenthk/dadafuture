"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { DataContent } from "@/lib/content/data";
import type { CasesCopy } from "@/lib/content/pages/zh/cases";
import { localizePath, type Locale } from "@/lib/i18n/config";

type Case = DataContent["CASES"][number];

/** 案例中心：四大赛道 tab + 数据卡片 */
export default function CaseTabs({
  cases,
  tracks,
  copy,
  locale,
}: {
  cases: Case[];
  tracks: { slug: string; name: string }[];
  copy: CasesCopy["tabs"];
  locale: Locale;
}) {
  const [tab, setTab] = useState("all");
  const tabs = [{ slug: "all", name: copy.all }, ...tracks];
  const list = tab === "all" ? cases : cases.filter((c) => c.track.includes(tab));
  const labels =
    locale === "en"
      ? { background: "Background", outcome: "Outcome", method: "Playbook" }
      : locale === "zh-HK"
        ? { background: "背景", outcome: "結果", method: "方法" }
        : { background: "背景", outcome: "结果", method: "方法" };

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.slug}
            type="button"
            onClick={() => setTab(t.slug)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition ${
              tab === t.slug
                ? "bg-brand-600 text-white"
                : "bg-white text-sub ring-1 ring-line hover:ring-brand-600"
            }`}
          >
            {t.name}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c) => (
          <article
            key={c.id}
            className="overflow-hidden rounded-[14px] bg-white ring-1 ring-line transition hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,128,144,0.12)]"
          >
            <div className="relative h-44 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.image} alt={c.client} className="h-full w-full object-cover" loading="lazy" />
              <span className="absolute top-3 left-3 rounded-full bg-brand-900/85 px-3 py-1 text-xs font-medium text-amber-400">
                {c.industry}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="text-xl font-black text-amber-700">{c.data}</p>
              <h3 className="mt-1 font-bold text-brand-800">{c.client}</h3>
              <p className="mt-1 text-xs text-sub">{c.clientType}</p>
              {c.story ? (
                <>
                  <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-sub">
                    <span className="font-semibold text-brand-800">{labels.background}：</span>
                    {c.story.background}
                  </p>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-sub">
                    <span className="font-semibold text-brand-800">{labels.outcome}：</span>
                    {c.story.outcome}
                  </p>
                  <p className="mt-2 line-clamp-2 border-l-2 border-amber-500 pl-2 text-xs leading-relaxed text-sub">
                    <span className="font-semibold text-amber-700">{labels.method}：</span>
                    {c.story.method}
                  </p>
                </>
              ) : (
                <p className="mt-2 text-sm leading-relaxed text-sub">{c.result}</p>
              )}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {c.services.map((s) => (
                  <span key={s} className="rounded-full bg-surface px-2.5 py-1 text-[11px] text-brand-700">
                    {s}
                  </span>
                ))}
              </div>
              {c.story && (
                <Link
                  href={localizePath(`/cases/${c.id}`, locale)}
                  className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-semibold text-amber-700 transition hover:text-amber-600"
                >
                  {locale === "en" ? "View full case" : "查看完整案例"}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
      <div className="mt-10 rounded-[14px] bg-brand-900 p-6 text-center md:p-8">
        <h2 className="text-lg font-bold text-white md:text-xl">{copy.ctaTitle}</h2>
        <p className="mt-2 text-sm text-brand-100">{copy.ctaDesc}</p>
        <Link
          href={localizePath("/contact", locale)}
          className="mt-5 inline-flex items-center gap-2 rounded-[10px] bg-amber-500 px-8 py-3 text-sm font-semibold text-brand-900 transition hover:bg-amber-400"
        >
          {copy.cta} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
