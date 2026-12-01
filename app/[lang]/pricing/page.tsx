import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import CtaSection from "@/components/CtaSection";
import FaqAccordion from "@/components/FaqAccordion";
import PageHero from "@/components/PageHero";
import { currentLocale } from "@/lib/content";
import { getData } from "@/lib/content/data";
import { getPages } from "@/lib/content/pages";
import { pageMetadata } from "@/lib/content/metadata";
import { localizePath } from "@/lib/i18n/config";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await currentLocale();
  const copy = (await getPages()).pricing;
  return pageMetadata({
    locale,
    path: "/pricing",
    title: copy.meta.title,
    description: copy.meta.description,
  });
}

export default async function PricingPage() {
  const locale = await currentLocale();
  const data = await getData();
  const copy = (await getPages()).pricing;
  const href = (path: string) => localizePath(path, locale);

  const keywords =
    locale === "en"
      ? ["pric", "cost", "fee", "charge", "guarantee", "engagement", "how long"]
      : ["钱", "收费", "价格", "效果", "合作方式", "多久"];
  const matched = data.FAQS.filter((f) =>
    keywords.some((k) => f.q.toLowerCase().includes(k.toLowerCase())),
  );
  const faqs = (matched.length ? matched : data.FAQS).slice(0, 6);

  return (
    <>
      <PageHero title={copy.hero.title} subtitle={copy.hero.subtitle} description={copy.hero.description} />

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-8xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-widest text-amber-700">{copy.plans.eyebrow}</p>
            <h2 className="mt-2 text-2xl font-bold text-brand-900 md:text-3xl">{copy.plans.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-sub">{copy.plans.note}</p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {data.PLANS.map((p) => (
              <div
                key={p.key}
                className={`relative rounded-[14px] bg-white p-6 ring-1 ${
                  p.hot ? "ring-2 ring-amber-500" : "ring-line"
                }`}
              >
                {p.hot && (
                  <span className="absolute -top-3 left-6 rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-brand-900">
                    {copy.plans.hot}
                  </span>
                )}
                <h3 className="font-bold text-brand-900">{p.name}</h3>
                <p className="mt-1 text-xs text-sub">{p.tagline}</p>
                <p className="mt-4 text-2xl font-black text-amber-700">
                  ¥{p.price}
                  <span className="ml-1 text-xs font-medium text-sub">{p.unit}</span>
                </p>
                <ul className="mt-4 space-y-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm leading-relaxed text-sub">
                      <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-leaf-600" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href={href("/contact")}
                  className="mt-6 flex items-center justify-center gap-2 rounded-[10px] bg-brand-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-800"
                >
                  {copy.plans.cta} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-8xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-widest text-amber-700">{copy.lSeries.eyebrow}</p>
            <h2 className="mt-2 text-2xl font-bold text-brand-900 md:text-3xl">{copy.lSeries.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-sub">{copy.lSeries.note}</p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {data.L_SERIES.map((l) => (
              <div key={l.code} className="rounded-[14px] border-t-4 border-amber-600 bg-white p-6 ring-1 ring-line">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-brand-900 px-3 py-1 text-xs font-black text-amber-400">{l.code}</span>
                  <span className="text-xs text-sub">{l.duration}</span>
                </div>
                <h3 className="mt-3 font-bold text-brand-900">{l.name}</h3>
                <p className="mt-1 text-xl font-black text-amber-700">{l.price}</p>
                <p className="mt-2 text-sm leading-relaxed text-sub">{l.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-8xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-widest text-amber-700">{copy.coop.eyebrow}</p>
            <h2 className="mt-2 text-2xl font-bold text-brand-900 md:text-3xl">{copy.coop.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-sub">{copy.coop.note}</p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {data.COOP_MODELS.map((m) => (
              <div key={m.name} className="rounded-[14px] bg-white p-6 ring-1 ring-line">
                <h3 className="font-bold text-brand-900">{m.name}</h3>
                <p className="mt-2 text-lg font-black text-amber-700">
                  {m.price}
                  <span className="ml-1 text-xs font-medium text-sub">{m.unit}</span>
                </p>
                <p className="mt-1 text-xs text-sub">{m.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-sub">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-8xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-widest text-amber-700">{copy.guarantee.eyebrow}</p>
            <h2 className="mt-2 text-2xl font-bold text-brand-900 md:text-3xl">{copy.guarantee.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-sub">{copy.guarantee.note}</p>
          </div>
          <div className="mt-8 overflow-hidden rounded-[14px] bg-white ring-1 ring-line">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead>
                  <tr className="bg-brand-900 text-white">
                    {data.GUARANTEE.headers.map((h) => (
                      <th key={h} className="px-4 py-3 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.GUARANTEE.rows.map((row) => (
                    <tr key={row[0]} className="border-t border-line">
                      {row.map((cell, i) => (
                        <td key={i} className={`px-4 py-3 ${i === 0 ? "font-medium text-brand-900" : "text-sub"}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="border-t border-line px-4 py-3 text-xs leading-relaxed text-sub">{data.GUARANTEE.note}</p>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {data.COOP_GUARANTEES.map((g) => (
              <div key={g} className="flex items-start gap-2 rounded-[10px] bg-white px-4 py-3 text-sm text-ink ring-1 ring-line">
                <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-leaf-600" />
                {g}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-8xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-3">
            <div>
              <h2 className="text-2xl font-bold text-brand-900 md:text-3xl">{copy.faq.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-sub">{copy.faq.desc}</p>
            </div>
            <div className="lg:col-span-2">
              <FaqAccordion items={faqs} />
            </div>
          </div>
        </div>
      </section>

      <CtaSection locale={locale} />
    </>
  );
}
