import type { MetadataRoute } from "next";
import { CASES, SERVICES, SOLUTIONS } from "@/lib/data";
import { LOCALES, localizePath } from "@/lib/i18n/config";
import { REPORTS, reportHref } from "@/lib/research/reports";
import { compareEntries } from "@/lib/content/compare/zh";

const BASE = "https://www.dadafuture.com";
const LAST_MODIFIED = "2026-12-01";

const NEWS_LANGUAGES: Record<string, string> = {
  "zh-CN": `${BASE}/news/overseas-ai-marketing-solution.html`,
  "zh-HK": `${BASE}/news/overseas-ai-marketing-solution-hk.html`,
  en: `${BASE}/news/overseas-ai-marketing-solution-en.html`,
  "x-default": `${BASE}/news/overseas-ai-marketing-solution.html`,
};

type Entry = {
  path: string;
  priority: number;
  changeFrequency: "weekly" | "monthly";
};

function withLanguages(entry: Entry): MetadataRoute.Sitemap[number] {
  const languages: Record<string, string> = {};
  for (const locale of LOCALES) {
    languages[locale === "zh" ? "zh-CN" : locale] = `${BASE}${localizePath(entry.path, locale)}`;
  }
  languages["x-default"] = `${BASE}${entry.path}`;

  return {
    url: `${BASE}${entry.path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
    alternates: { languages },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: Entry[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/solutions", priority: 0.9, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" },
    { path: "/pricing", priority: 0.9, changeFrequency: "monthly" },
    { path: "/why", priority: 0.8, changeFrequency: "monthly" },
    { path: "/compare", priority: 0.8, changeFrequency: "monthly" },
    ...compareEntries.map((e) => ({
      path: `/compare/${e.slug}`,
      priority: 0.7,
      changeFrequency: "monthly" as const,
    })),
    { path: "/cases", priority: 0.9, changeFrequency: "weekly" },
    ...CASES.filter((c) => c.story).map((c) => ({
      path: `/cases/${c.id}`,
      priority: 0.7,
      changeFrequency: "monthly" as const,
    })),
    { path: "/about", priority: 0.8, changeFrequency: "monthly" },
    { path: "/training", priority: 0.8, changeFrequency: "monthly" },
    { path: "/news", priority: 0.6, changeFrequency: "weekly" },
    { path: "/contact", priority: 0.9, changeFrequency: "monthly" },
    { path: "/privacy", priority: 0.3, changeFrequency: "monthly" },
    { path: "/terms", priority: 0.3, changeFrequency: "monthly" },
    ...SERVICES.map((s) => ({
      path: `/services/${s.slug}`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
    ...SOLUTIONS.map((s) => ({
      path: `/solutions/${s.slug}`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
  ];

  return [
    ...entries.flatMap((entry) => [
      withLanguages(entry),
      ...LOCALES.filter((locale) => locale !== "zh").map((locale) => ({
        ...withLanguages(entry),
        url: `${BASE}${localizePath(entry.path, locale)}`,
      })),
    ]),
    {
      url: `${BASE}/research`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...REPORTS.map((r) => ({
      url: `${BASE}${reportHref(r.slug)}`,
      lastModified: r.publishedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...["", "-hk", "-en"].map((suffix) => ({
      url: `${BASE}/news/overseas-ai-marketing-solution${suffix}.html`,
      lastModified: "2026-11-27",
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: { languages: NEWS_LANGUAGES },
    })),
  ];
}
