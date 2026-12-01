// Библиотека: общий тип страницы-коллекции. Новая коллекция = файл с LibPage + строка в pages.ts и index.ts.
import type { Faq } from "@/content/programs";

export type Word = [zh: string, py: string, ru: string];

// Учебник, фильм, подкаст, книга, песня
export type Media = {
  zh?: string; // название иероглифами
  title: string; // название по-русски или латиницей
  meta: string; // автор, год, формат
  lv: number[]; // уровни HSK для фильтра
  text: string;
  pros?: string;
  cons?: string;
  words?: Word[]; // слова по теме
  href?: string;
};

// Справочная карточка: счётное слово, идиома, фраза
export type Term = { zh: string; py: string; ru: string; note?: string; ex?: Word };

export type Table = { caption?: string; head: string[]; rows: string[][] };

export type Group = {
  id: string;
  title: string;
  accent?: string;
  text?: string;
  media?: Media[];
  terms?: Term[];
  words?: Word[];
  table?: Table;
};

export type LibPage = {
  path: string;
  zh: string;
  eyebrow: string; // «部首 bùshǒu»
  h1: string;
  h1Accent: string;
  metaTitle: string;
  metaDescription: string;
  answer: string; // прямой ответ на главный вопрос страницы
  intro?: string;
  filter?: boolean; // фильтр по уровню HSK
  groups: Group[];
  howto: { title: string; accent: string; paragraphs: string[] };
  faq: Faq[];
  sources?: { title: string; url: string }[];
  related: { href: string; label: string }[];
};

// Уровень для подписи: [3, 4] → «HSK 3⁠–⁠4»
export const levelLabel = (lv: number[]) => (lv.length > 1 ? `HSK ${lv[0]}⁠–⁠${lv.at(-1)}` : `HSK ${lv[0]}`);
