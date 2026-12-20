import type { Metadata } from "next";
import "@fontsource/onest/400.css";
import "@fontsource/onest/500.css";
import "@fontsource/onest/600.css";
import "@fontsource/onest/700.css";
import "@fontsource/pt-serif/400-italic.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./font-fallbacks.css"; // запасные шрифты с метриками Onest и PT Serif — против сдвига вёрстки (scripts/font-fallbacks.py)
import "./zh-font.css"; // подмножество Noto Serif SC 900 — только иероглифы сайта (scripts/cjk-font.py)
import "./globals.css";
import { site } from "@/content/site";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CookieBanner } from "@/components/cookie-banner";
import { ScrollTop } from "@/components/scroll-top";
import { LeadDialog } from "@/components/lead-dialog";
import { programs } from "@/content/programs";
import { JsonLd } from "@/components/json-ld";
import { graph, orgSchema, personSchema, websiteSchema } from "@/lib/schema";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s — ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: site.locale, siteName: site.name, title: site.title, description: site.description, url: site.url, images: ["/og.png"] },
  robots: { index: true, follow: true },
  verification: { yandex: site.yandexVerification },
};

// Команды Метрики сразу попадают в очередь. Сетевой скрипт грузится после первого действия посетителя или через 6,5 с после загрузки (не блокирует мобильный PageSpeed).
const metrikaScript = (id: number) => `
  (function () {
    const ym = window.ym = window.ym || function () {
      (ym.a = ym.a || []).push(arguments);
    };
    ym.l = Date.now();
    ym(${id}, "init", {
      ssr: true, webvisor: true, clickmap: true, referrer: document.referrer,
      url: location.href, accurateTrackBounce: true, trackLinks: true
    });
    const src = "https://mc.yandex.ru/metrika/tag.js?id=${id}";
    let loaded = false;
    function load() {
      if (loaded) return;
      loaded = true;
      if (Array.from(document.scripts).some((script) => script.src === src)) return;
      const script = document.createElement("script");
      script.async = true;
      script.src = src;
      document.head.appendChild(script);
    }
    function afterLoad() {
      setTimeout(load, 6500);
    }
    if (document.readyState === "complete") afterLoad();
    else window.addEventListener("load", afterLoad, { once: true });
    ["scroll", "pointerdown", "keydown", "touchstart"].forEach(function (ev) {
      window.addEventListener(ev, load, { once: true, passive: true });
    });
  })();
`;

const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark')}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={site.lang} suppressHydrationWarning>
      <head>
        {site.darkTheme && <script dangerouslySetInnerHTML={{ __html: themeScript }} />}
        {site.metrikaId > 0 && <script dangerouslySetInnerHTML={{ __html: metrikaScript(site.metrikaId) }} />}
        <JsonLd data={graph(websiteSchema, orgSchema, personSchema)} />
      </head>
      <body className="flex min-h-screen flex-col">
        {site.metrikaId > 0 && (
          <noscript><div><img src={`https://mc.yandex.ru/watch/${site.metrikaId}`} style={{ position: "absolute", left: "-9999px" }} alt="" /></div></noscript>
        )}
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2">К содержанию</a>
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <CookieBanner />
        <ScrollTop />
        {site.features.leadForm && <LeadDialog programs={programs.map((p) => ({ slug: p.slug, title: p.title }))} telegram={site.cta.href} metrikaId={site.metrikaId} />}
      </body>
    </html>
  );
}
