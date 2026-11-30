import type React from "react";
import Link from "next/link";
import { Check, X, ArrowRight } from "lucide-react";
import { home } from "@/content/home";
import { Container, Section, SectionHead } from "@/components/container";
import { Button } from "@/components/ui/button";
import { PostList } from "@/components/post-card";
import { HomeNewsFeed } from "@/components/home-news-feed";
import { formatDate, getPosts } from "@/lib/posts";
import { getNews, topicLabel } from "@/lib/news";
import { universities } from "@/content/universities";

// Секции главной v0.6: цели, мифы, путь к HSK. Без фото — иероглифы и иконки.

export function WhyChinese() {
  return (
    <Section id="why">
      <Container>
        <SectionHead title={home.whyHead.title} accent={home.whyHead.accent} text={home.whyHead.text} />
        <div className="cards grid-cols-1 md:grid-cols-2">
          {home.why.map((w) => (
            <article key={w.value} className="relative flex min-h-[260px] flex-col overflow-hidden bg-card px-[26px] pb-6 pt-[26px]">
              <span aria-hidden="true" lang="zh-Hans" data-zh={w.zh} className="zh-deco pointer-events-none absolute -bottom-6 -right-3 font-zh text-[150px] font-black leading-none text-primary opacity-[0.07]" />
              <b className="block text-[clamp(44px,5vw,64px)] font-bold leading-none text-primary">{w.value}</b>
              <p className="mt-3 max-w-[22em] text-lg font-semibold leading-snug">{w.label}</p>
              <p className="mt-3 max-w-[30em] text-[15px] text-muted-foreground">{w.text}</p>
              <a href={w.url} rel="noopener" target="_blank" className="relative mt-auto pt-5 font-mono text-[11px] uppercase text-muted-foreground hover:text-primary">Источник: {w.source} ↗</a>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function Goals() {
  return (
    <Section id="goals">
      <Container>
        <SectionHead eyebrow={home.goalsHead.eyebrow} title={home.goalsHead.title} accent={home.goalsHead.accent} text={home.goalsHead.text} />
        <div className="cards grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {home.goals.map((g) => (
            <Link key={g.title} href={g.href} className="group relative flex min-h-[220px] flex-col overflow-hidden bg-card px-[22px] pb-6 pt-[26px]">
              <span aria-hidden="true" lang="zh-Hans" data-zh={g.zh} className="zh-deco pointer-events-none absolute -bottom-4 -right-2 font-zh text-[120px] font-black leading-none text-primary opacity-[0.08] transition-opacity group-hover:opacity-[0.14]" />
              <span aria-hidden="true" lang="zh-Hans" className="font-zh text-[28px] font-black leading-none text-primary">{g.zh}</span>
              <h3 className="mt-5 text-[22px] font-medium uppercase leading-tight">{g.title}</h3>
              <p className="mt-2 text-[15px] text-muted-foreground">{g.text}</p>
              <span className="mt-auto pt-5 font-semibold text-brand group-hover:underline">Подробнее →</span>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}

// Миф крупно; по наведению, фокусу или нажатию слова мифа разлетаются и тают, проступает реальность.
// Смещения слов детерминированные (по индексу) — разметка одинаковая на сервере и в браузере.
const drift = (i: number) => ({ "--dx": `${((i * 37) % 9) * 6 - 24}px`, "--dy": `${-14 - ((i * 53) % 7) * 6}px`, "--rot": `${((i * 29) % 11) - 5}deg`, "--delay": `${(i % 5) * 35}ms` }) as React.CSSProperties;

export function Myths() {
  return (
    <Section id="myths">
      <Container>
        <SectionHead title={home.mythsHead.title} accent={home.mythsHead.accent} text={home.mythsHead.text} />
        <div className="cards grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {home.myths.map((m) => (
            <article key={m.myth} tabIndex={0} className="myth group relative grid min-h-[300px] overflow-hidden bg-card outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary">
              <span aria-hidden="true" lang="zh-Hans" data-zh={m.zh} className="zh-deco myth-zh pointer-events-none absolute -bottom-4 -right-2 font-zh text-[120px] font-black leading-none text-primary opacity-[0.08]" />
              <div className="myth-front col-start-1 row-start-1 flex flex-col px-[22px] pb-6 pt-[26px]">
                <p className="flex items-center gap-2 font-mono text-xs uppercase text-muted-foreground"><X aria-hidden="true" className="size-4 text-primary" />Миф</p>
                <p className="mt-auto text-[clamp(24px,2.2vw,30px)] font-medium uppercase leading-[1.1]">
                  {m.myth.split(" ").map((w, i) => <span key={i} className="myth-word" style={drift(i)}>{w}</span>).flatMap((el, i) => (i ? [" ", el] : [el]))}
                </p>
              </div>
              <div className="myth-back col-start-1 row-start-1 flex flex-col px-[22px] pb-6 pt-[26px]">
                <p className="flex items-center gap-2 font-mono text-xs uppercase text-muted-foreground"><Check aria-hidden="true" className="size-4 text-primary" />Реальность</p>
                <p className="mt-3 text-[17px] leading-snug">{m.fact}</p>
                <Link href={m.href} className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand hover:underline">{m.link}<ArrowRight aria-hidden="true" className="size-3.5" /></Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function HskPath() {
  return (
    <Section id="hsk">
      <Container>
        <SectionHead title={home.hskHead.title} accent={home.hskHead.accent} text={home.hskHead.text} />
        <div className="cards grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {home.hsk.map((h) => (
            <div key={h.level + h.time} className="flex min-h-[220px] flex-col bg-card px-[22px] pb-6 pt-[26px]">
              <b className="block text-[clamp(34px,3.6vw,46px)] font-bold leading-none text-primary">{h.level}</b>
              <span className="mt-3 inline-flex self-start rounded-full bg-accent px-3 py-1 font-mono text-xs font-medium text-accent-foreground">{h.time}</span>
              <p className="mt-3 text-[15px] text-muted-foreground">{h.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          {home.hskNote} <Link href="/wiki/language-courses/" className="text-brand underline underline-offset-2">Открыть статью →</Link>
        </p>
      </Container>
    </Section>
  );
}

// Новости вузов на главной — сразу после первого экрана: 3 свежие, кнопка «Показать ещё» открывает по 5.
const uniName = (slug: string) => universities.find((u) => u.slug === slug)?.nameRu ?? slug;

export function HomeNews() {
  const news = getNews();
  if (!news.length) return null;
  const items = news.map((n) => ({
    slug: n.slug,
    title: n.title,
    description: n.description,
    date: n.date,
    dateLabel: formatDate(n.date),
    topicLabel: topicLabel[n.topic],
    uniNames: n.universities.map(uniName).join(", "),
  }));
  return (
    <Section id="news">
      <Container>
        <SectionHead title={home.newsHead.title} accent={home.newsHead.accent} text={home.newsHead.text} />
        <div className="w-cols-8">
          <HomeNewsFeed items={items} />
        </div>
      </Container>
    </Section>
  );
}

// Блог «Китай изнутри» — последние статьи контент-завода. Нет статей — блока нет.
export function HomeBlog() {
  const posts = getPosts().slice(0, 2);
  if (!posts.length) return null;
  return (
    <Section id="blog">
      <Container>
        <SectionHead title={home.blogHead.title} accent={home.blogHead.accent} text={home.blogHead.text} />
        <PostList posts={posts} />
        <div className="mt-6 flex justify-center"><Button asChild variant="outline"><Link href="/blog/">Все статьи →</Link></Button></div>
      </Container>
    </Section>
  );
}
