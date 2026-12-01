import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Newspaper } from "lucide-react";
import CtaSection from "@/components/CtaSection";
import PageHero from "@/components/PageHero";
import { currentLocale } from "@/lib/content";
import { getData } from "@/lib/content/data";
import { getPages } from "@/lib/content/pages";
import { pageMetadata } from "@/lib/content/metadata";
import { localizePath } from "@/lib/i18n/config";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await currentLocale();
  const copy = (await getPages()).news;
  return pageMetadata({
    locale,
    path: "/news",
    title: copy.meta.title,
    description: copy.meta.description,
  });
}

const SITE = "https://www.dadafuture.com";

export default async function NewsPage() {
  const locale = await currentLocale();
  const data = await getData();
  const copy = (await getPages()).news;
  const readMore = locale === "en" ? "Read more" : locale === "zh-HK" ? "閱讀全文" : "阅读全文";

  const newsJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: copy.hero.title,
    url: `${SITE}${localizePath("/news", locale)}`,
    author: { "@type": "Organization", name: "搭搭未来编辑部", url: SITE },
    publisher: { "@type": "Organization", name: "搭搭未来 DADAFUTURE", url: SITE },
    dateModified: "2026-11-27",
    blogPost: data.NEWS.map((n) => {
      const postUrl =
        "href" in n ? `${SITE}${n.href}` : `${SITE}${localizePath("/news", locale)}`;
      return {
        "@type": "BlogPosting",
        headline: n.title,
        description: n.desc,
        datePublished: n.date,
        url: postUrl,
        mainEntityOfPage: postUrl,
        author: { "@type": "Organization", name: "搭搭未来编辑部", url: SITE },
        publisher: { "@type": "Organization", name: "搭搭未来 DADAFUTURE", url: SITE },
      };
    }),
  };

  return (
    <>
      <PageHero title={copy.hero.title} subtitle={copy.hero.subtitle} description={copy.hero.description} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(newsJsonLd) }} />
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1040px] px-5 sm:px-8 lg:px-10">
          <p className="mb-4 text-xs text-sub">
            {locale === "en"
              ? "By DADAFUTURE Editorial Team · Updated 2026-11-27"
              : locale === "zh-HK"
                ? "作者：搭搭未來編輯部 · 更新於 2026-11-27"
                : "作者：搭搭未来编辑部 · 更新于 2026-11-27"}
          </p>
          <div className="space-y-4">
            {data.NEWS.map((n) => {
              const href = "href" in n ? n.href : undefined;
              const cardClass =
                "flex items-start gap-4 rounded-[14px] bg-white p-6 ring-1 ring-line transition hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,128,144,0.10)]";
              const content = (
                <>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-brand-900 text-amber-400">
                    <Newspaper className="h-5 w-5" />
                  </span>
                  <div className="flex-1">
                    <p className="text-xs font-medium text-amber-700">{n.date}</p>
                    <h2 className="mt-1 font-bold text-brand-900">{n.title}</h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-sub">{n.desc}</p>
                    {href ? (
                      <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-amber-700">
                        {readMore} <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    ) : null}
                  </div>
                </>
              );
              return href ? (
                <a key={n.title} href={href} className={cardClass}>
                  {content}
                </a>
              ) : (
                <article key={n.title} className={cardClass}>
                  {content}
                </article>
              );
            })}
          </div>
          <div className="mt-8 rounded-[14px] bg-brand-50 p-6 text-center ring-1 ring-line">
            <p className="text-sm text-sub">{copy.more}</p>
            <Link
              href={localizePath("/contact?type=resource", locale)}
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-amber-700 hover:underline"
            >
              {copy.resourceCta} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
      <CtaSection locale={locale} />
    </>
  );
}
