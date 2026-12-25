// Все страницы Библиотеки, которые рисует общий шаблон (src/app/library/[...slug]). «Ключи иероглифов» — отдельная страница.
import type { LibPage } from "./types";
import { textbooks } from "./textbooks";
import { movies } from "./movies";
import { podcasts } from "./podcasts";
import { books } from "./books";
import { music } from "./music";
import { apps } from "./apps";
import { pinyin } from "./pinyin";
import { hskHub, hskLevels } from "./hsk";
import { measureWords } from "./measure-words";
import { phrases } from "./phrases";
import { chengyu } from "./chengyu";

export const libPages: LibPage[] = [pinyin, hskHub, ...hskLevels, measureWords, phrases, chengyu, textbooks, books, movies, podcasts, music, apps];
export const libSlug = (p: LibPage) => p.path.split("/").filter(Boolean).slice(1);
