import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BadgeCheck, X } from "lucide-react";
import CtaSection from "@/components/CtaSection";
import FaqAccordion from "@/components/FaqAccordion";
import PageHero from "@/components/PageHero";
import { currentLocale } from "@/lib/content";
import { pageMetadata } from "@/lib/content/metadata";
import { getCompare } from "@/lib/content/compare";
import { compareEntries as zhEntries } from "@/lib/content/compare/zh";
import { localizePath } from "@/lib/i18n/config";

const SITE = "https://www.dadafuture.com";

type Props = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
  return zhEntries.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const locale = await currentLocale();
  const entry = getCompare(locale).entries.find((e) => e.slug === slug);
  if (!entry) return {};
  return pageMetadata({
    locale,
    path: `/compare/${slug}`,
    title: entry.metaTitle,
    description: entry.metaDescription,
  });
}

export default async function CompareDetailPage({ params }: Props) {
  const { slug } = await params;
  const locale = await currentLocale();
  const { copy, entries } = getCompare(locale);
  const entry = entries.find((e) => e.slug === slug);
  if (!entry) notFound();

  const href = (path: string) => localizePath(path, locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: entry.title,
    description: entry.metaDescription,
    inLanguage: locale === "en" ? "en" : locale === "zh-HK" ? "zh-HK" : "zh-CN",
    author: { "@id": `${SITE}/#organization` },
    publisher: { "@id": `${SITE}/#organization` },
    mainEntityOfPage: `${SITE}${href(`/compare/${entry.slug}`)}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero title={entry.title} subtitle={entry.short} description={entry.conclusion} />

      <section className="py-14 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-5xl px-5 sm:px-8 lg:px-10">
          <Link
            href={href("/compare")}
            className="inline-flex items-center gap-1 text-sm font-medium text-sub transition hover:text-brand-700"
          >
            <ArrowLeft className="h-4 w-4" />
            {copy.listTitle}
          </Link>

          <div className="mt-8 space-y-4">
            {entry.intro.map((p, i) => (
              <p key={i} className="text-base leading-relaxed text-ink">
                {p}
              </p>
            ))}
          </div>

          <div className="mt-10 overflow-hidden rounded-[14px] ring-1 ring-line">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead>
                  <tr className="bg-brand-900 text-white">
                    <th className="px-4 py-3 font-semibold">{copy.tableHead}</th>
                    <th className="px-4 py-3 font-semibold text-amber-400">{entry.usLabel}</th>
                    <th className="px-4 py-3 font-semibold">{entry.themLabel}</th>
                  </tr>
                </thead>
                <tbody>
                  {entry.table.map((row) => (
                    <tr key={row.dimension} className="border-t border-line bg-white">
                      <td className="px-4 py-3 font-medium text-brand-900">{row.dimension}</td>
                      <td className="px-4 py-3 text-sub">{row.us}</td>
                      <td className="px-4 py-3 text-sub">{row.them}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[14px] bg-white p-5 ring-1 ring-line">
              <h2 className="font-bold text-brand-900">{copy.fitUsTitle}</h2>
              <ul className="mt-3 space-y-2">
                {entry.fitUs.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm leading-relaxed text-sub">
                    <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-leaf-600" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[14px] bg-white p-5 ring-1 ring-line">
              <h2 className="font-bold text-brand-900">{copy.fitThemTitle}</h2>
              <ul className="mt-3 space-y-2">
                {entry.fitThem.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm leading-relaxed text-sub">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12">
            <h2 className="text-xl font-bold text-brand-900">{copy.faqTitle}</h2>
            <div className="mt-4">
              <FaqAccordion items={entry.faqs} />
            </div>
          </div>
        </div>
      </section>

      <CtaSection locale={locale} />
    </>
  );
}
