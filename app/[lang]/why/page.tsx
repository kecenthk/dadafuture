import type { Metadata } from "next";
import { BadgeCheck } from "lucide-react";
import CtaSection from "@/components/CtaSection";
import FaqAccordion from "@/components/FaqAccordion";
import PageHero from "@/components/PageHero";
import { currentLocale } from "@/lib/content";
import { getData } from "@/lib/content/data";
import { getPages } from "@/lib/content/pages";
import { pageMetadata } from "@/lib/content/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await currentLocale();
  const copy = (await getPages()).why;
  return pageMetadata({
    locale,
    path: "/why",
    title: copy.meta.title,
    description: copy.meta.description,
  });
}

export default async function WhyPage() {
  const locale = await currentLocale();
  const data = await getData();
  const copy = (await getPages()).why;

  const faqs = data.FAQS.slice(0, 6);

  return (
    <>
      <PageHero title={copy.hero.title} subtitle={copy.hero.subtitle} description={copy.hero.description} />

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-8xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold text-brand-900 md:text-3xl">{copy.stats.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-sub">{copy.stats.desc}</p>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {data.CORE_STATS.map((s) => (
              <div key={s.label} className="rounded-[14px] bg-white p-5 ring-1 ring-line">
                <p className="text-3xl font-black text-brand-900">
                  {s.value}
                  <span className="text-amber-600">{s.suffix}</span>
                </p>
                <p className="mt-1 text-xs text-sub">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-8xl px-5 sm:px-8 lg:px-10">
          <h2 className="text-2xl font-bold text-brand-900 md:text-3xl">{copy.blocksTitle}</h2>
          <div className="mt-10 space-y-6">
            {copy.blocks.map((b) => (
              <article key={b.no} className="rounded-[14px] bg-white p-6 ring-1 ring-line md:p-8">
                <div className="flex items-start gap-4">
                  <span className="shrink-0 text-sm font-black text-amber-600">{b.no}</span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-bold text-brand-900">{b.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-sub md:text-base">{b.desc}</p>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {b.points.map((p) => (
                        <li key={p} className="flex items-start gap-2 text-sm leading-relaxed text-sub">
                          <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-leaf-600" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-8xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {data.FOUR_STAGES.map((s, i) => (
              <div key={s.stage} className="rounded-[14px] bg-brand-900 p-6">
                <p className="text-sm font-bold text-amber-400">
                  0{i + 1} · {s.stage}
                </p>
                <p className="mt-2 font-bold text-white">{s.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-brand-100">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20 lg:py-24">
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
