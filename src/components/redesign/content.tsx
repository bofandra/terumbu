import { cache } from "react";
import { and, eq, desc } from "drizzle-orm";
import { db } from "@/db/client";
import { websiteContent } from "@/db/schema";
import { publicLocaleHref } from "@/lib/public-locale-routing";
import type { SupportedLocale } from "@/lib/user-preferences";

export const pages = [
  "Homepage",
  "expeditions",
  "expedition-detail",
  "campaigns",
  "campaign-detail",
  "ImpactMap",
] as const;
export type PageName = (typeof pages)[number];
const readCopy = cache(async (page: PageName) => {
  const [row] = await db
    .select()
    .from(websiteContent)
    .where(and(eq(websiteContent.page, page), eq(websiteContent.published, true)))
    .orderBy(desc(websiteContent.revision))
    .limit(1);
  if (!row) throw new Error("Missing published website content for " + page);
  return row.content;
});
export async function pageText(page: PageName, locale: SupportedLocale) {
  const data = await readCopy(page);
  const t = (key: string) => data[key]?.[locale] || data[key]?.id || "";
  return {
    t,
    locale,
    href: (path: string) => publicLocaleHref(path, locale),
    text: (key: string) =>
      t(key)
        .split(/<\/?em>/)
        .map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part)),
  };
}
export async function websiteSeo(page: PageName, locale: SupportedLocale) {
  const { t } = await pageText(page, locale);
  return { title: t("seoTitle").split(" | ")[0], description: t("seoDescription") };
}
export type PageText = Awaited<ReturnType<typeof pageText>>;
