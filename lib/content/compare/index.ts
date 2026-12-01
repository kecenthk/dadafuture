import type { Locale } from "@/lib/i18n/config";
import type { CompareEntry } from "./zh";
import { compareCopy as zhCopy, compareEntries as zhEntries } from "./zh";
import { compareCopy as hkCopy, compareEntries as hkEntries } from "./hk";
import { compareCopy as enCopy, compareEntries as enEntries } from "./en";

export type CompareCopy = typeof zhCopy;
export type { CompareEntry };

const map: Record<Locale, { copy: CompareCopy; entries: CompareEntry[] }> = {
  zh: { copy: zhCopy, entries: zhEntries },
  "zh-HK": { copy: hkCopy, entries: hkEntries },
  en: { copy: enCopy, entries: enEntries },
};

export function getCompare(locale: Locale) {
  return map[locale] ?? map.zh;
}
