"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export type HomeNewsItem = {
  slug: string;
  title: string;
  description: string;
  date: string;
  dateLabel: string;
  topicLabel: string;
  uniNames: string;
};

const INITIAL = 3;
const STEP = 5;

// Лента новостей вузов на главной: 3 свежие публикации сразу, кнопка «Показать ещё» открывает по 5 за клик.
export function HomeNewsFeed({ items }: { items: HomeNewsItem[] }) {
  const [shown, setShown] = useState(INITIAL);
  const visible = items.slice(0, shown);
  const hasMore = shown < items.length;

  return (
    <>
      <ul className="cards grid-cols-1">
        {visible.map((n) => (
          <li key={n.slug} className="bg-card">
            <Link href={`/news/${n.slug}/`} prefetch={false} className="group block px-[22px] pb-6 pt-5 transition-colors hover:bg-card-hover">
              <p className="font-mono text-xs uppercase text-muted-foreground">
                <time dateTime={n.date}>{n.dateLabel}</time>, {n.topicLabel}
                {n.uniNames && <>, {n.uniNames}</>}
              </p>
              <h3 className="mt-2 text-[20px] font-semibold leading-snug group-hover:text-primary">{n.title}</h3>
              <p className="mt-2 text-[15px] text-muted-foreground">{n.description}</p>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {hasMore && (
          <Button type="button" variant="outline" onClick={() => setShown((n) => Math.min(n + STEP, items.length))}>
            Показать ещё
          </Button>
        )}
        <Button asChild variant="outline">
          <Link href="/news/">Все новости →</Link>
        </Button>
      </div>
    </>
  );
}
