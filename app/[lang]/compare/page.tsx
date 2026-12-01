import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CtaSection from "@/components/CtaSection";
import PageHero from "@/components/PageHero";
import { currentLocale } from "@/lib/content";
import { pageMetadata } from "@/lib/content/metadata";
import { getCompare } from "@/lib/content/compare";
import { localizePath } from "@/lib/i18n/config";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await currentLocale();
  const { copy } = getCompare(locale);
  return pageMetadata({
    locale,
    path: "/compare",
    title: copy.meta.title,
    description: copy.meta.description,
  });
}

export default async function CompareIndexPage() {
  const locale = await currentLocale();
  const { copy, entries } = getCompare(locale);
  const href = (path: string) => localizePath(path, locale);

  return (
    <>
      <PageHero
        title={copy.hero.title}
        subtitle={copy.hero.subtitle}
        description={copy.hero.description}
      />

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-8xl px-5 sm:px-8 lg:px-10">
          <h2 className="text-2xl font-bold text-brand-900 md:text-3xl">{copy.listTitle}</h2>
          <p className="mt-2 text-sm leading-relaxed text-sub">{copy.listDesc}</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {entries.map((e) => (
              <Link
                key={e.slug}
                href={href(`/compare/${e.slug}`)}
                className="group flex flex-col rounded-[14px] bg-white p-6 ring-1 ring-line transition hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,128,144,0.12)]"
              >
                <h3 className="text-lg font-bold leading-snug text-brand-900 group-hover:text-brand-700">
                  {e.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-sub">{e.short}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-amber-700">
                  {copy.tableHead === "Dimension" ? "Read comparison" : "查看对比"}
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection locale={locale} />
    </>
  );
}
