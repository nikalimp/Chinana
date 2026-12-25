// Библиотека — коллекции для изучения китайского (решения Ника 2026-11-18 и 2026-11-30).
// Файл читает шапка сайта: иероглифы отсюда идут в общий шрифт, остальные файлы папки — в шрифт Библиотеки (scripts/cjk-font.py).
import { radicals } from "./radicals";
import { hskTotal } from "./hsk";
import { measureWordCount } from "./measure-words";
import { phraseCount } from "./phrases";
import { chengyuCount } from "./chengyu";
import { textbooks } from "./textbooks";
import { movies } from "./movies";
import { podcasts } from "./podcasts";
import { books } from "./books";
import { music } from "./music";
import { apps } from "./apps";
import type { LibPage } from "./types";

export type Collection = { slug: string; href: string; title: string; zh: string; text: string; count: string };

const media = (p: LibPage) => p.groups.reduce((s, g) => s + (g.media?.length ?? 0), 0);
const c = (slug: string, title: string, zh: string, count: string, text: string): Collection => ({ slug, href: `/library/${slug}/`, title, zh, text, count });

export const libraryGroups: { id: string; title: string; accent: string; text: string; items: Collection[] }[] = [
  {
    id: "reference", title: "Справочники:", accent: "звуки, знаки, слова", text: "Открывайте, когда нужно найти слово, проверить тон или подготовить фразу.",
    items: [
      c("radicals", "Ключи иероглифов", "部首", `${radicals.length} ключей`, "Из них собираются иероглифы: значение, пиньинь, число черт и примеры знаков."),
      c("pinyin", "Пиньинь и тоны", "拼音", "таблица чтения", "Как читать каждый слог, чем отличаются тоны и в каких звуках ошибаются русскоговорящие."),
      c("hsk-words", "Словарь HSK 1⁠–⁠3", "词汇", `${hskTotal} слов`, "Слова трёх уровней по новому HSK 3.0: пиньинь, перевод и примеры предложений."),
      c("measure-words", "Счётные слова", "量词", `${measureWordCount} слов`, "Чем считают книги, билеты, чашки и людей. К каждому слову — пример."),
      c("phrases", "Разговорник студента", "会话", `${phraseCount} фраз`, "Фразы первых недель: кампус, полиция, банк, кафе, доставка и врач."),
      c("chengyu", "Чэнъюи", "成语", `${chengyuCount} идиом`, "Идиомы из четырёх иероглифов: значение и дословный перевод."),
    ],
  },
  {
    id: "media", title: "Подборки:", accent: "читать, смотреть, слушать", text: "Выбирайте по уровню: на каждой странице есть фильтр HSK.",
    items: [
      c("textbooks", "Учебники", "教材", `${media(textbooks)} учебников`, "По каким книгам учатся в Китае и России: уровень, плюсы, минусы, кому подойдёт."),
      c("books", "Книги", "阅读", `${media(books)} книг и серий`, "Адаптированные истории от 150 иероглифов и оригиналы для продвинутых."),
      c("movies", "Фильмы и сериалы", "影视", `${media(movies)} названия`, "От мультфильмов для HSK 2 до исторических драм. К каждому — слова по теме."),
      c("podcasts", "Подкасты", "播客", `${media(podcasts)} подкастов`, "Учебные на медленном китайском и живые передачи носителей."),
      c("music", "Песни", "音乐", `${media(music)} песен`, "Песни с чёткой дикцией и ключевыми словами по уровням."),
      c("apps", "Приложения", "技术", `${media(apps)} приложений`, "Словари, карточки, чтение и живая среда на телефоне по уровням HSK."),
    ],
  },
];

export const libraryCollections: Collection[] = libraryGroups.flatMap((g) => g.items);
