"use client";
import { useEffect, useState } from "react";

// Фильтр Библиотеки по уровню HSK: все карточки уже в HTML, фильтр только прячет лишние (без JavaScript видно всё).
export function LibFilter({ levels }: { levels: number[] }) {
  const [lv, setLv] = useState(0);
  const [shown, setShown] = useState<number | null>(null);
  useEffect(() => {
    let n = 0;
    document.querySelectorAll<HTMLElement>("[data-lib-group]").forEach((group) => {
      let visible = 0;
      group.querySelectorAll<HTMLElement>("[data-lv]").forEach((el) => {
        const ok = !lv || el.dataset.lv!.split(" ").includes(String(lv));
        el.hidden = !ok;
        if (ok) visible++;
      });
      group.hidden = visible === 0;
      n += visible;
    });
    setShown(lv ? n : null);
  }, [lv]);
  return (
    <div className="mt-10">
      <div role="group" aria-label="Уровень HSK" className="flex flex-wrap justify-center gap-2">
        {[0, ...levels].map((l) => (
          <button
            key={l}
            type="button"
            aria-pressed={lv === l}
            onClick={() => setLv(l)}
            className={`inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 font-mono text-sm transition-colors ${lv === l ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-secondary"}`}
          >
            {l ? `HSK ${l}` : "Все уровни"}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 min-h-4 text-center font-mono text-xs uppercase text-muted-foreground">{shown !== null && `Найдено: ${shown}`}</p>
    </div>
  );
}
