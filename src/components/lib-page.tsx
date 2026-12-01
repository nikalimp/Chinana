import Link from "next/link";
import { site } from "@/content/site";
import { levelLabel, type Group, type LibPage, type Media, type Term } from "@/content/library/types";
import { Container, GridLines, Section, SectionHead } from "@/components/container";
import { Button } from "@/components/ui/button";
import { FaqList } from "@/components/faq";
import { CtaFinal } from "@/components/cta";
import { JsonLd } from "@/components/json-ld";
import { LibFilter } from "@/components/lib-filter";
import { faqSchema, graph, orgId } from "@/lib/schema";

const CJK = /([\p{Script=Han}，。？！：]+)/u;

// Иероглифы внутри русского текста — шрифтом Библиотеки и с lang для экранных читалок
function Zh({ text }: { text: string }) {
  return text.split(CJK).map((s, i) => (i % 2 ? <span key={i} lang="zh-Hans" className="font-zh-lib">{s}</span> : s));
}

function MediaCard({ m }: { m: Media }) {
  return (
    <li data-lv={m.lv.join(" ")} className="flex flex-col bg-card px-[22px] pb-6 pt-[22px] [&[hidden]]:hidden">
      <p className="font-mono text-xs uppercase text-muted-foreground">{levelLabel(m.lv)}</p>
      {m.zh && <p lang="zh-Hans" className="mt-2 font-zh-lib text-[26px] leading-tight text-primary">{m.zh}</p>}
      <h3 className="mt-2 text-[20px] font-semibold leading-snug">{m.title}</h3>
      <p className="mt-1 text-[13px] text-muted-foreground"><Zh text={m.meta} /></p>
      <p className="mt-3 text-[15px]"><Zh text={m.text} /></p>
      {(m.pros || m.cons) && (
        <dl className="mt-3 space-y-1.5 text-[14px]">
          {m.pros && <div><dt className="inline font-semibold">Плюс: </dt><dd className="inline text-muted-foreground">{m.pros}</dd></div>}
          {m.cons && <div><dt className="inline font-semibold">Минус: </dt><dd className="inline text-muted-foreground">{m.cons}</dd></div>}
        </dl>
      )}
      {m.words && (
        <ul className="mt-auto space-y-1 pt-4 text-[14px]">
          {m.words.map(([zh, py, ru]) => (
            <li key={zh} className="border-t border-grid-line pt-1">
              <span lang="zh-Hans" className="font-zh-lib text-[16px]">{zh}</span> <span className="text-[13px] text-brand">{py}</span> <span className="text-muted-foreground">{ru}</span>
            </li>
          ))}
        </ul>
      )}
      {m.href && <a href={m.href} target="_blank" rel="noopener" className="mt-auto pt-4 font-semibold text-brand hover:underline">Открыть<span className="sr-only"> {m.title} в новой вкладке</span> ↗</a>}
    </li>
  );
}

function TermCard({ t }: { t: Term }) {
  return (
    <li className="flex flex-col bg-card px-[22px] pb-5 pt-5">
      <p lang="zh-Hans" className={`font-zh-lib leading-none text-primary ${t.zh.length > 2 ? "text-[30px]" : "text-[44px]"}`}>{t.zh}</p>
      <p className="mt-2.5 text-[14px] text-brand">{t.py}</p>
      <h3 className="mt-0.5 text-[16px] font-semibold leading-snug">{t.ru}</h3>
      {t.note && <p className="mt-2 text-[14px] text-muted-foreground">{t.note}</p>}
      {t.ex && (
        <p className="mt-auto pt-3 text-[14px] text-muted-foreground">
          <span lang="zh-Hans" className="font-zh-lib text-[18px] text-foreground">{t.ex[0]}</span> <span className="text-[13px] text-brand">{t.ex[1]}</span><br />{t.ex[2]}
        </p>
      )}
    </li>
  );
}

const cell = "border border-border px-2 py-2 align-top sm:px-3 sm:py-2.5";

function GroupBody({ g }: { g: Group }) {
  return (
    <>
      {g.media && <ul className="cards-open grid-cols-1 md:grid-cols-2 lg:grid-cols-3">{g.media.map((m) => <MediaCard key={m.title} m={m} />)}</ul>}
      {g.terms && <ul className="cards-open grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">{g.terms.map((t) => <TermCard key={t.zh} t={t} />)}</ul>}
      {g.words && (
        <dl className="cards-open grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {g.words.map(([zh, py, ru]) => (
            <div key={zh} className="bg-card px-4 py-3">
              <dt><span lang="zh-Hans" className="font-zh-lib text-[21px] leading-snug text-primary">{zh}</span> <span className="text-[14px] text-brand">{py}</span></dt>
              <dd className="text-[15px]">{ru}</dd>
            </div>
          ))}
        </dl>
      )}
      {g.table && (
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={`${g.title} ${g.accent ?? ""}`}>
          <table className="w-full min-w-[480px] border-collapse text-[15px]">
            <thead><tr>{g.table.head.map((h) => <th key={h} scope="col" className={`${cell} bg-secondary text-left font-mono text-xs font-medium uppercase`}>{h}</th>)}</tr></thead>
            <tbody>
              {g.table.rows.map((r, i) => (
                <tr key={i} className="bg-card">
                  {r.map((c, j) => (j === 0 ? <th key={j} scope="row" className={`${cell} text-left font-medium`}><Zh text={c} /></th> : <td key={j} className={cell}><Zh text={c} /></td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

// Общий шаблон коллекции Библиотеки: прямой ответ, оглавление или фильтр, группы, советы, вопросы, источники.
export function LibraryPage({ p }: { p: LibPage }) {
  const url = `${site.url}${p.path}`;
  const terms = p.groups.flatMap((g) => [...(g.terms ?? []).map((t) => [t.zh, t.py, t.ru]), ...(g.words ?? []).map((w) => [...w])]);
  const media = p.groups.flatMap((g) => g.media ?? []);
  const name = `${p.h1} ${p.h1Accent}`;
  const schema = media.length
    ? { "@type": "ItemList", name, url, numberOfItems: media.length, itemListElement: media.map((m, i) => ({ "@type": "ListItem", position: i + 1, name: m.zh ? `${m.title} (${m.zh})` : m.title })) }
    : terms.length
      ? { "@type": "DefinedTermSet", name, url, inLanguage: "ru", hasDefinedTerm: terms.slice(0, 120).map(([zh, py, ru]) => ({ "@type": "DefinedTerm", name: zh, alternateName: py, description: ru })) }
      : { "@type": "LearningResource", name, url, inLanguage: "ru", description: p.metaDescription, publisher: { "@id": orgId } };
  const levels = [...new Set(media.flatMap((m) => m.lv))].sort();
  const letters = p.groups.filter((g) => g.id.startsWith("l-"));
  const compact = letters.length > 0;
  return (
    <>
      <JsonLd data={graph(schema, faqSchema(p.faq))} />
      <section className="relative overflow-hidden pb-[clamp(48px,6vw,80px)] pt-[clamp(40px,6vw,80px)]">
        <GridLines />
        <div aria-hidden="true" lang="zh-Hans" className="zh-bg left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 text-[clamp(200px,30vw,420px)] text-primary opacity-[0.06]">{p.zh}</div>
        <Container>
          <div className="mb-3.5 text-center text-[13px] text-brand"><Link href="/library/" className="hover:underline">Библиотека</Link> / <Zh text={p.eyebrow} /></div>
          <SectionHead as="h1" title={p.h1} accent={p.h1Accent} className="mb-0" />
          <div className="w-cols-8 mt-6 space-y-4 text-center text-[clamp(17px,1.5vw,19px)] text-muted-foreground">
            <p><Zh text={p.answer} /></p>
            {p.intro && <p><Zh text={p.intro} /></p>}
          </div>
          {p.path === "/library/hsk-words/" && (
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {[1, 2, 3].map((l) => <Button key={l} asChild variant={l === 1 ? "default" : "outline"}><Link href={`/library/hsk-words/hsk-${l}/`}>Слова HSK {l}</Link></Button>)}
            </div>
          )}
          {p.filter ? <LibFilter levels={levels} /> : p.groups.length > 1 && (
            <nav aria-label="На этой странице" className="mt-10 flex flex-wrap justify-center gap-2">
              {p.groups.map((g) => (
                <a key={g.id} href={`#${g.id}`} className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border px-4 text-sm hover:bg-secondary">
                  {compact && g.accent ? "Примеры" : `${g.title}${g.accent ? ` ${g.accent}` : ""}`}
                </a>
              ))}
            </nav>
          )}
        </Container>
      </section>

      {p.groups.map((g) => {
        const letter = g.id.startsWith("l-");
        return (
          <Section key={g.id} id={g.id} data-lib-group={p.filter ? "" : undefined} className={`scroll-mt-16 ${letter ? "py-[clamp(28px,4vw,48px)]" : "py-[clamp(48px,7vw,88px)]"}`}>
            <Container>
              {letter ? <h2 className="mb-5 text-[clamp(24px,3vw,34px)]">{g.title}</h2> : <SectionHead title={g.title} accent={g.accent} text={g.text} className="mb-8" />}
              <GroupBody g={g} />
            </Container>
          </Section>
        );
      })}

      <Section>
        <Container>
          <SectionHead eyebrow="Практика" title={p.howto.title} accent={p.howto.accent} />
          <div className="w-cols-8 space-y-4 text-[17px]">
            {p.howto.paragraphs.map((t) => <p key={t}><Zh text={t} /></p>)}
            {p.sources && (
              <p className="text-sm text-muted-foreground">
                Источники: {p.sources.map((s, i) => <span key={s.url}>{i > 0 && "; "}<a href={s.url} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-primary">{s.title}</a></span>)}.
              </p>
            )}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {p.related.map((r) => <Button key={r.href} asChild variant="outline"><Link href={r.href}>{r.label}</Link></Button>)}
          </div>
        </Container>
      </Section>

      <Section id="faq">
        <Container>
          <SectionHead eyebrow="Частые вопросы" title="Вопросы" accent="и ответы" />
          <FaqList items={p.faq} />
        </Container>
      </Section>

      <CtaFinal />
    </>
  );
}
