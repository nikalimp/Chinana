// llms.txt и llms-full.txt (https://llmstxt.org) — генерируются из того же контента, что и страницы.
import { site } from "@/content/site";
import { programs, formatRub } from "@/content/programs";
import { home } from "@/content/home";
import { getPosts } from "./posts";
import { getNews } from "./news";
import { radicals } from "@/content/library/radicals";
import { libPages } from "@/content/library/pages";
import { wikiArticles as answers } from "@/content/wiki";
import { universities, uniAnswer } from "@/content/universities";
import { cities, cityAnswer, cityPath } from "@/content/cities";

// Простой текст для нейросетей: неразрывные пробелы типографа заменяем обычными
const plain = (s: string) => s.replace(/\u00A0/g, " ").replace(/\u2060/g, "");
const c = site.contacts;

function contacts() {
  return [
    c.phone && `- Телефон: ${c.phoneDisplay || c.phone}`,
    c.email && `- Почта: ${c.email}`,
    c.telegram && `- Telegram: ${c.telegram}`,
    c.whatsapp && `- WhatsApp: ${c.whatsapp}`,
    c.address.street && `- Адрес: ${[c.address.city, c.address.street].filter(Boolean).join(", ")}`,
    c.hours && `- Часы работы: ${c.hours}`,
    `- Сайт: ${site.url}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export function llmsTxt() {
  const posts = getPosts();
  return plain(`# ${site.name}

> ${home.answer}

## Программы
${programs.map((p) => `- [${p.title}](${site.url}/programs/${p.slug}/): ${p.short} Сопровождение — от ${formatRub(p.price)}, оплата 50/50.`).join("\n")}

## Wiki — учёба в Китае
- [Wiki: все разделы](${site.url}/wiki/)
${answers.map((a) => `- [${a.h1} ${a.h1Accent}](${site.url}${a.path}): ${a.metaDescription}`).join("\n")}

## Города
- [Сравнение городов](${site.url}/wiki/cities/)
${cities.map((c) => `- [${c.nameRu}](${site.url}${cityPath(c)})`).join("\n")}

## Вузы Китая
- [Каталог университетов](${site.url}/universities/): ${universities.length} вузов с ценами, грантами и требованиями HSK
${universities.map((u) => `- [${u.nameRu} (${u.nameZh})](${site.url}/universities/${u.slug}/)`).join("\n")}
${site.features.library ? `\n## Библиотека\n- [214 ключей китайских иероглифов](${site.url}/library/radicals/): значение на русском, пиньинь, число черт и примеры — ${radicals.length} ключей словаря Канси\n${libPages.map((p) => `- [${p.h1} ${p.h1Accent}](${site.url}${p.path}): ${p.metaDescription}`).join("\n")}\n` : ""}${getNews().length ? `\n## Новости вузов\n- [Лента новостей вузов Китая на русском](${site.url}/news/)\n${getNews().slice(0, 20).map((n) => `- [${n.title}](${site.url}/news/${n.slug}/): ${n.description}`).join("\n")}\n` : ""}${posts.length ? `\n## Статьи\n${posts.map((p) => `- [${p.title}](${site.url}/blog/${p.slug}/): ${p.description}`).join("\n")}\n` : ""}
## О сервисе
- ${site.tagline}
- [Контакты](${site.url}/contacts/)
- Подробная версия для LLM: ${site.url}/llms-full.txt

## Контакты
${contacts()}
`);
}

export function llmsFullTxt() {
  const blocks = programs.map(
    (p) =>
      `## ${p.h1} ${p.h1Accent}\nURL: ${site.url}/programs/${p.slug}/\n\n${p.answer}\n\n${p.facts.map((f) => `- ${f.label}: ${f.value} (${f.note})`).join("\n")}\n\nКому подходит:\n${p.forWhom.map((f) => `- ${f.title}: ${f.text}`).join("\n")}\n\nТребования:\n${p.requirements.map((r) => `- ${r.label}: ${r.value}${r.note ? ` (${r.note})` : ""}`).join("\n")}\n\nСопровождение: от ${formatRub(p.price)}, оплата 50/50.\n\nВопросы:\n${p.faq.map((f) => `- ${f.q} ${f.a}`).join("\n")}\n`,
  );
  const posts = getPosts().map((p) => `## ${p.title}\nURL: ${site.url}/blog/${p.slug}/\nДата: ${p.updated ?? p.date}\n\n${p.body}`);
  return plain(
    `${llmsTxt()}\n---\n\n# Частые вопросы\n\n${home.faq.map((f) => `- ${f.q} ${f.a}`).join("\n")}\n\n---\n\n# Программы\n\n${blocks.join("\n\n")}\n\n---\n\n# Ответы\n\n${answers.map((a) => `## ${a.h1} ${a.h1Accent}\nURL: ${site.url}${a.path}\nФакты проверены: ${a.updated}\n\n${a.answer}\n\n${a.faq.map((f) => `- ${f.q} ${f.a}`).join("\n")}\n\nИсточники:\n${a.sources.map((x) => `- ${x.url}`).join("\n")}`).join("\n\n")}\n\n---\n\n# Библиотека\n\n${libPages.map((p) => `## ${p.h1} ${p.h1Accent}\nURL: ${site.url}${p.path}\n\n${p.answer}\n\n${p.faq.map((f) => `- ${f.q} ${f.a}`).join("\n")}`).join("\n\n")}\n\n---\n\n# Города\n\n${cities.map((c) => `## ${c.nameRu}\nURL: ${site.url}${cityPath(c)}\n\n${cityAnswer(c)}`).join("\n\n")}\n\n---\n\n# Вузы\n\n${universities.map((u) => `## ${u.nameRu}\nURL: ${site.url}/universities/${u.slug}/\n\n${uniAnswer(u)}`).join("\n\n")}\n${posts.length ? `\n---\n\n# Статьи\n\n${posts.join("\n\n")}\n` : ""}`,
  );
}
