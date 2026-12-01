import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BadgeCheck } from "lucide-react";
import CtaSection from "@/components/CtaSection";
import PageHero from "@/components/PageHero";
import { currentLocale } from "@/lib/content";
import { getData } from "@/lib/content/data";
import { pageMetadata } from "@/lib/content/metadata";
import { CASES } from "@/lib/data";
import { localizePath } from "@/lib/i18n/config";

const SITE = "https://www.dadafuture.com";

const CASE_IDS = CASES.filter((c) => c.story).map((c) => c.id);

type Props = { params: Promise<{ lang: string; id: string }> };

export function generateStaticParams() {
  return CASE_IDS.map((id) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const locale = await currentLocale();
  const data = await getData();
  const item = data.CASES.find((c) => c.id === id);
  if (!item?.story) return {};
  return pageMetadata({
    locale,
    path: `/cases/${id}`,
    title:
      locale === "en"
        ? `${item.client} Case Study`
        : `${item.client}案例：${item.data}`,
    description: item.story.background,
  });
}

export default async function CaseDetailPage({ params }: Props) {
  const { id } = await params;
  const locale = await currentLocale();
  const data = await getData();
  const item = data.CASES.find((c) => c.id === id);
  if (!item?.story) notFound();

  const story = item.story;
  const href = (path: string) => localizePath(path, locale);
  const labels =
    locale === "en"
      ? {
          back: "Back to cases",
          background: "Background",
          challenge: "Challenge",
          actions: "Key actions",
          outcome: "Outcome",
          method: "Reusable playbook",
          services: "Related services",
          more: "More cases",
          view: "View case",
        }
      : locale === "zh-HK"
        ? {
            back: "返回案例中心",
            background: "背景",
            challenge: "卡點",
            actions: "關鍵動作",
            outcome: "結果",
            method: "可複用方法",
            services: "相關服務",
            more: "更多案例",
            view: "查看案例",
          }
        : {
            back: "返回案例中心",
            background: "背景",
            challenge: "卡点",
            actions: "关键动作",
            outcome: "结果",
            method: "可复用方法",
            services: "相关服务",
            more: "更多案例",
            view: "查看案例",
          };

  const related = data.CASES.filter((c) => c.story && c.id !== item.id && c.track.some((t) => item.track.includes(t))).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${item.client}：${item.data}`,
    description: story.background,
    about: item.industry,
    image: item.image,
    author: { "@id": `${SITE}/#organization` },
    publisher: { "@id": `${SITE}/#organization` },
    mainEntityOfPage: `${SITE}${href(`/cases/${item.id}`)}`,
    inLanguage: locale === "en" ? "en" : locale === "zh-HK" ? "zh-HK" : "zh-CN",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero title={item.client} subtitle={`${item.industry} · ${item.data}`} description={item.result} />

      <section className="py-14 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-5xl px-5 sm:px-8 lg:px-10">
          <Link
            href={href("/cases")}
            className="inline-flex items-center gap-1 text-sm font-medium text-sub transition hover:text-brand-700"
          >
            <ArrowLeft className="h-4 w-4" />
            {labels.back}
          </Link>

          <div className="mt-8 overflow-hidden rounded-[14px] ring-1 ring-line">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.image} alt={item.client} className="h-64 w-full object-cover md:h-80" />
          </div>

          <div className="mt-10 space-y-8">
            <div>
              <h2 className="text-lg font-bold text-brand-900">{labels.background}</h2>
              <p className="mt-2 text-base leading-relaxed text-ink">{story.background}</p>
            </div>
            <div>
              <h2 className="text-lg font-bold text-brand-900">{labels.challenge}</h2>
              <p className="mt-2 text-base leading-relaxed text-ink">{story.challenge}</p>
            </div>
            <div>
              <h2 className="text-lg font-bold text-brand-900">{labels.actions}</h2>
              <ul className="mt-3 space-y-3">
                {story.actions.map((a) => (
                  <li key={a} className="flex items-start gap-2 text-base leading-relaxed text-ink">
                    <BadgeCheck className="mt-1 h-4 w-4 shrink-0 text-leaf-600" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-lg font-bold text-brand-900">{labels.outcome}</h2>
              <p className="mt-2 text-base leading-relaxed text-ink">{story.outcome}</p>
            </div>
            <div className="rounded-[14px] bg-brand-900 p-6">
              <h2 className="text-sm font-bold tracking-widest text-amber-400">{labels.method}</h2>
              <p className="mt-2 text-lg font-medium leading-relaxed text-white">{story.method}</p>
            </div>
            <div>
              <h2 className="text-lg font-bold text-brand-900">{labels.services}</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {item.services.map((s) => (
                  <span key={s} className="rounded-full bg-surface px-3 py-1.5 text-sm text-brand-700 ring-1 ring-line">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-14">
              <h2 className="text-xl font-bold text-brand-900">{labels.more}</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((c) => (
                  <Link
                    key={c.id}
                    href={href(`/cases/${c.id}`)}
                    className="group rounded-[14px] bg-white p-5 ring-1 ring-line transition hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,128,144,0.12)]"
                  >
                    <p className="text-lg font-black text-amber-700">{c.data}</p>
                    <h3 className="mt-1 font-bold text-brand-900">{c.client}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-sub">{c.result}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-700">
                      {labels.view} <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <CtaSection locale={locale} />
    </>
  );
}
