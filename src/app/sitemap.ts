import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { programs } from "@/content/programs";
import { getPosts } from "@/lib/posts";
import { getNews } from "@/lib/news";
import { wikiArticles as answers } from "@/content/wiki";
import { universities, unisChecked } from "@/content/universities";
import { libPages } from "@/content/library/pages";
import { cities, citiesChecked, cityPath } from "@/content/cities";

export const dynamic = "force-static";

// Новая страница = новая строка здесь. Правила (стандарт AI-Ready сайта, §2 «Индексация»):
// - только страницы, открытые для индексации: noindex-страниц и политики конфиденциальности здесь нет;
// - lastmod — только настоящая дата изменения (у статей — updated/date из frontmatter). Дату сборки не ставим:
//   сайт пересобирается при каждом push, и «всё обновилось сегодня» приучает Google игнорировать lastmod.
// Статические даты последнего реального обновления разделов (не дата сборки!)
const homeUpdated = "2026-12-25";
const programsUpdated = "2026-11-10";
const contactsUpdated = "2026-11-10";
const libraryUpdated = "2026-12-25";
const libPageUpdated = (path: string) => (path === "/library/apps/" ? "2026-12-25" : "2026-12-02");

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();
  const news = getNews();
  const wikiLatest = answers.map((a) => a.updated).sort().at(-1) ?? citiesChecked;
  return [
    { url: `${site.url}/`, lastModified: homeUpdated, priority: 1 },
    { url: `${site.url}/programs/`, lastModified: programsUpdated, priority: 0.9 },
    ...programs.map((p) => ({ url: `${site.url}/programs/${p.slug}/`, lastModified: programsUpdated, priority: 0.8 })),
    { url: `${site.url}/wiki/`, lastModified: wikiLatest, priority: 0.9 },
    ...answers.map((a) => ({ url: `${site.url}${a.path}`, lastModified: a.updated, priority: 0.8 })),
    { url: `${site.url}/wiki/cities/`, lastModified: citiesChecked, priority: 0.7 },
    ...cities.map((c) => ({ url: `${site.url}${cityPath(c)}`, lastModified: citiesChecked, priority: 0.6 })),
    { url: `${site.url}/universities/`, lastModified: unisChecked, priority: 0.9 },
    ...universities.map((u) => ({ url: `${site.url}/universities/${u.slug}/`, lastModified: unisChecked, priority: 0.7 })),
    ...(site.features.library
      ? [
          { url: `${site.url}/library/`, lastModified: libraryUpdated, priority: 0.7 },
          { url: `${site.url}/library/radicals/`, lastModified: libraryUpdated, priority: 0.7 },
          ...libPages.map((p) => ({ url: `${site.url}${p.path}`, lastModified: libPageUpdated(p.path), priority: 0.7 })),
        ]
      : []),
    ...(site.features.news && news.length ? [{ url: `${site.url}/news/`, lastModified: news[0].date, priority: 0.7 }] : []),
    ...news.map((n) => ({ url: `${site.url}/news/${n.slug}/`, lastModified: n.date, priority: 0.5 })),
    { url: `${site.url}/contacts/`, lastModified: contactsUpdated, priority: 0.6 },
    ...(site.features.blog && posts.length ? [{ url: `${site.url}/blog/`, lastModified: posts.map((p) => p.updated ?? p.date).sort().at(-1), priority: 0.7 }] : []),
    ...(site.features.blog ? posts : []).map((p) => ({ url: `${site.url}/blog/${p.slug}/`, lastModified: p.updated ?? p.date, priority: 0.7 })),
  ];
}
