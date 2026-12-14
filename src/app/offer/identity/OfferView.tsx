"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  commonExtras,
  contactEmail,
  coreItems,
  currency,
  niches,
  type Item,
  type NicheId,
} from "./content";

const fmt = (n: number) => `${currency}${n}`;
const pad = (n: number) => String(n).padStart(2, "0");

const baseSelection = () =>
  new Set(coreItems(niches[0]).filter((i) => i.base).map((i) => i.id));

export function OfferView() {
  const [nicheId, setNicheId] = useState<NicheId>("wedding");
  const [selected, setSelected] = useState<Set<string>>(baseSelection);

  const niche = niches.find((n) => n.id === nicheId) ?? niches[0];
  const core = useMemo(() => coreItems(niche), [niche]);
  const extras = useMemo(() => [...niche.extras, ...commonExtras], [niche]);
  const all = useMemo(() => [...core, ...extras], [core, extras]);

  // Allow sending a link with a niche preselected: /offer/identity?niche=beauty
  useEffect(() => {
    document.documentElement.lang = "ru";
    const fromUrl = new URLSearchParams(window.location.search).get("niche");
    if (fromUrl && niches.some((n) => n.id === fromUrl)) {
      // Read after hydration so the static HTML matches; runs once.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setNicheId(fromUrl as NicheId);
    }
  }, []);

  function chooseNiche(id: NicheId) {
    setNicheId(id);
    const url = new URL(window.location.href);
    url.searchParams.set("niche", id);
    window.history.replaceState(null, "", url);
  }

  function toggle(item: Item) {
    if (item.required) return;
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(item.id)) {
        next.delete(item.id);
      } else {
        next.add(item.id);
        // The extended brandbook replaces the mini-guide, and vice versa.
        if (item.id === "brandbook") next.delete("guide");
        if (item.id === "guide") next.delete("brandbook");
      }
      return next;
    });
  }

  const chosen = all.filter((i) => i.required || selected.has(i.id));
  const total = chosen.reduce((sum, i) => sum + i.price, 0);
  const half = Math.round(total / 2);

  const mailto = useMemo(() => {
    const lines = [
      "Здравствуйте, Аня!",
      "",
      `Ниша: ${niche.label}`,
      "Хочу обсудить айдентику в таком составе:",
      ...chosen.map((i) => `— ${i.title}: ${fmt(i.price)}`),
      "",
      `Итого: ${fmt(total)}`,
    ];
    return `mailto:${contactEmail}?subject=${encodeURIComponent(
      "Айдентика: заявка"
    )}&body=${encodeURIComponent(lines.join("\n"))}`;
  }, [chosen, niche.label, total]);

  // Mobile: sticky total bar while the calculator is on screen but its
  // summary card is not.
  const calcRef = useRef<HTMLElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const [calcInView, setCalcInView] = useState(false);
  const [summaryInView, setSummaryInView] = useState(false);
  useEffect(() => {
    const watch = (el: Element | null, set: (v: boolean) => void) => {
      if (!el) return () => {};
      const io = new IntersectionObserver(([e]) => set(e.isIntersecting), {
        threshold: 0,
      });
      io.observe(el);
      return () => io.disconnect();
    };
    const a = watch(calcRef.current, setCalcInView);
    const b = watch(summaryRef.current, setSummaryInView);
    return () => {
      a();
      b();
    };
  }, []);
  const showBar = calcInView && !summaryInView;

  return (
    <div className="min-h-dvh bg-paper text-ink">
      {/* top bar */}
      <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link href="/" className="font-mono text-sm font-medium tracking-[0.2em]">
            YAMMI<span className="text-accent">.</span>
          </Link>
          <p className="truncate font-mono text-[11px] tracking-[0.2em] text-ink-soft uppercase">
            Предложение по айдентике
          </p>
        </div>
      </header>

      {/* 00 · cover */}
      <section className="tech-grid relative border-b border-line">
        <Corners />
        <div className="mx-auto flex min-h-[78svh] max-w-6xl flex-col px-5 pb-10 pt-12 sm:px-8 sm:pt-16">
          <Label>Предложение по айдентике</Label>
          <div className="my-auto py-12">
            <h1 className="text-[clamp(3.25rem,13vw,9rem)] leading-[0.95] font-semibold tracking-[-0.04em]">
              Айдентика<span className="text-accent">.</span>
            </h1>
            <div className="mt-8 h-px w-10 bg-accent" />
            <Swap k={niche.id}>
              <p className="mt-6 max-w-xl text-lg text-ink-soft sm:text-xl">
                {niche.subtitle}
              </p>
            </Swap>

            <div className="mt-10">
              <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
                [ выберите нишу ]
              </p>
              <div
                role="radiogroup"
                aria-label="Ниша"
                className="-mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
              >
                {niches.map((n) => {
                  const active = n.id === niche.id;
                  return (
                    <button
                      key={n.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => chooseNiche(n.id)}
                      className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                        active
                          ? "border-ink bg-ink text-paper"
                          : "border-line bg-paper/70 hover:border-ink"
                      }`}
                    >
                      {n.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="flex items-end justify-between gap-4 font-mono text-[11px] tracking-[0.2em] text-ink-soft uppercase">
            <span>Ania Yamshanova · UX/UI designer</span>
            <span>2026</span>
          </div>
        </div>
      </section>

      {/* 01 · task */}
      <Section num="01" label="Задача" title={niche.task.title} swapKey={niche.id}>
        <div className="grid gap-10 md:grid-cols-2 md:gap-12">
          <Col tag="сейчас" title={niche.task.now.title} text={niche.task.now.text} />
          <Col tag="нужно" title={niche.task.need.title} text={niche.task.need.text} />
        </div>
      </Section>

      {/* 02 · what is identity */}
      <Section num="02" label="Что такое айдентика" title="Не только логотип, а единый язык бренда" swapKey={niche.id}>
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr] md:gap-16">
          <div className="max-w-xl text-lg leading-relaxed text-ink-soft">
            <p>
              Логотип — это подпись. Айдентика — система правил: цвета, шрифты,
              знак и шаблоны, по которым любая новая сторис или презентация
              сразу выглядит как ваш бренд.
            </p>
            <div className="my-8 h-px w-10 bg-accent" />
            <p>В вашем случае её задача — {lowerFirst(niche.goal)}</p>
          </div>
          <div className="border-t border-line pt-6">
            <Tag>где её увидят</Tag>
            <ul className="mt-4 space-y-2 text-lg text-ink-soft">
              {niche.touchpoints.map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="text-accent">·</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* main idea (dark) */}
      <section className="dark-grid relative bg-ink text-paper">
        <Corners dark />
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-36">
          <Label dark>Главная идея</Label>
          <p className="mt-10 text-[clamp(2.5rem,9vw,6.5rem)] leading-[1] font-semibold tracking-[-0.035em]">
            Меньше, но безупречно<span className="text-accent">.</span>
          </p>
          <div className="mt-8 h-px w-10 bg-accent" />
          <p className="mt-6 max-w-xl text-lg text-paper/70">
            Не нужно делать всё сразу. Начнём с основы, которую легко
            масштабировать, когда бизнес начнёт расти.
          </p>
        </div>
      </section>

      {/* 03 · scope */}
      <Section num="03" label="Состав работ" title="Что входит в базу" swapKey={niche.id}>
        <div className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {core.map((item, i) => (
            <div key={item.id} className="border-t border-line py-6">
              <p className="font-mono text-xs text-accent">{pad(i + 1)}</p>
              <h3 className="mt-2 text-xl font-medium">{item.title}</h3>
              <p className="mt-2 text-ink-soft">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 04 · stages */}
      <Section num="04" label="Этапы и сроки" title="3–4 недели от брифа до исходников">
        <div className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Бриф", "Созвон, сводка ответов, два направления мудборда."],
            ["Логотип", "Знак и монограмма, два раунда правок."],
            ["Система", "Палитра, шрифты и шаблоны для соцсетей."],
            ["Финал", "Презентация, гайд и передача исходников."],
          ].map(([title, text], i) => (
            <div key={title} className="border-t border-line py-6">
              <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
                Неделя {i + 1}
              </p>
              <h3 className="mt-2 text-xl font-medium">{title}</h3>
              <p className="mt-2 text-ink-soft">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 05 · calculator */}
      <section ref={calcRef} id="price" className="tech-grid relative border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <Label num="05">Стоимость</Label>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
            Соберите свой состав
          </h2>
          <p className="mt-4 max-w-xl text-ink-soft">
            Отмечены базовые позиции. Уберите лишнее или добавьте то, что нужно
            именно вам — сумма пересчитается сразу.
          </p>

          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-14">
            <div>
              <Group title="База" items={core} selected={selected} onToggle={toggle} startIndex={1} />
              <Group
                title="Дополнительно"
                items={extras}
                selected={selected}
                onToggle={toggle}
                startIndex={core.length + 1}
                className="mt-12"
              />
            </div>

            <div ref={summaryRef} className="lg:sticky lg:top-24 lg:self-start">
              <div className="border border-ink bg-paper p-6 sm:p-8">
                <p className="font-mono text-xs tracking-[0.2em] text-ink-soft uppercase">
                  Итого · {chosen.length} поз.
                </p>
                <Total value={total} className="mt-3 text-6xl sm:text-7xl" />
                <div className="mt-6 h-px w-10 bg-accent" />
                <Tag className="mt-6">оплата</Tag>
                <dl className="mt-3 space-y-1 text-ink-soft">
                  <div className="flex justify-between gap-4">
                    <dt>50% до старта работ</dt>
                    <dd className="font-mono text-ink">{fmt(half)}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt>50% перед передачей исходников</dt>
                    <dd className="font-mono text-ink">{fmt(total - half)}</dd>
                  </div>
                </dl>
                <a
                  href={mailto}
                  className="mt-8 flex items-center justify-between bg-ink px-5 py-4 text-paper transition-colors hover:bg-accent"
                >
                  <span>Отправить выбор</span>
                  <span aria-hidden>→</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSelected(baseSelection())}
                  className="mt-3 w-full py-2 font-mono text-xs tracking-[0.15em] text-ink-soft uppercase transition-colors hover:text-accent"
                >
                  Вернуть базовый состав
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06 · terms */}
      <Section num="06" label="Условия" title="Как мы работаем">
        <div className="grid gap-10 md:grid-cols-3">
          {(
            [
              ["входит", ["2 раунда правок на каждом этапе", "Исходники в Figma", "Все файлы после финальной оплаты"]],
              ["не входит", ["Сайт и его вёрстка", "Печать и производство", "Тексты и копирайтинг", "Ведение аккаунта", "Новые носители — отдельно"]],
              ["с вашей стороны", ["Ответы на бриф", "Тексты, фото и видео для макетов", "Обратная связь в течение 2 дней"]],
            ] as const
          ).map(([tag, list]) => (
            <div key={tag} className="border-t border-line pt-6">
              <Tag>{tag}</Tag>
              <ul className="mt-4 space-y-2 text-ink-soft">
                {list.map((t) => (
                  <li key={t} className="flex gap-3">
                    <span className="text-accent">·</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* next steps (dark) */}
      <section className="dark-grid relative bg-ink text-paper">
        <Corners dark />
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <Label dark>Следующие шаги</Label>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
            Начнём с брифа
          </h2>
          <div className="mt-14 grid gap-x-10 md:grid-cols-3">
            {[
              "Созвон-интервью на час о вас, клиентах и вкусе.",
              "Сводка ответов и подтверждение объёма работ.",
              "Предоплата 50% и старт первого этапа.",
            ].map((t, i) => (
              <div key={t} className="border-t border-paper/20 py-6">
                <p className="font-mono text-xs text-accent">{pad(i + 1)}</p>
                <p className="mt-3 text-lg text-paper/80">{t}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 flex flex-col gap-4 font-mono text-sm tracking-[0.12em] uppercase sm:flex-row sm:items-center sm:gap-8">
            <Link href="/" className="text-paper hover:text-accent">[ yammi.me ]</Link>
            <a
              href={mailto}
              className="break-all text-paper/60 transition-colors hover:text-accent"
            >
              {contactEmail} →
            </a>
          </div>
        </div>
      </section>

      {/* mobile sticky total */}
      <AnimatePresence>
        {showBar && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 bottom-0 z-50 border-t border-ink bg-paper/95 backdrop-blur lg:hidden"
            style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-ink-soft uppercase">
                  Итого · {chosen.length} поз.
                </p>
                <Total value={total} className="text-3xl" />
              </div>
              <button
                type="button"
                onClick={() =>
                  summaryRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
                }
                className="bg-ink px-4 py-3 text-sm text-paper"
              >
                К оплате →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ——— pieces ——— */

function lowerFirst(s: string) {
  return s.charAt(0).toLowerCase() + s.slice(1);
}

function Label({ children, num, dark }: { children: ReactNode; num?: string; dark?: boolean }) {
  return (
    <p className={`font-mono text-xs tracking-[0.3em] uppercase sm:text-sm ${dark ? "text-paper/60" : "text-ink-soft"}`}>
      {num && <>{num} · </>}
      {children}
      <span className="cursor-blink text-accent">_</span>
    </p>
  );
}

function Tag({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`font-mono text-xs tracking-[0.2em] text-accent uppercase sm:text-sm ${className}`}>
      [ {children} ]
    </p>
  );
}

function Col({ tag, title, text }: { tag: string; title: string; text: string }) {
  return (
    <div className="border-t border-line pt-6">
      <Tag>{tag}</Tag>
      <h3 className="mt-3 text-2xl font-medium">{title}</h3>
      <p className="mt-3 max-w-md text-lg text-ink-soft">{text}</p>
    </div>
  );
}

function Swap({ k, children }: { k: string; children: ReactNode }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={k}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.25 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

function Section({
  num,
  label,
  title,
  swapKey,
  children,
}: {
  num: string;
  label: string;
  title: string;
  swapKey?: string;
  children: ReactNode;
}) {
  const body = (
    <>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">{title}</h2>
      <div className="mt-12 sm:mt-16">{children}</div>
    </>
  );
  return (
    <section className="tech-grid relative border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Label num={num}>{label}</Label>
        {swapKey ? <Swap k={swapKey}>{body}</Swap> : body}
      </div>
    </section>
  );
}

function Group({
  title,
  items,
  selected,
  onToggle,
  startIndex,
  className = "",
}: {
  title: string;
  items: Item[];
  selected: Set<string>;
  onToggle: (i: Item) => void;
  startIndex: number;
  className?: string;
}) {
  return (
    <fieldset className={className}>
      <legend className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
        [ {title} ]
      </legend>
      <div className="mt-4 border-b border-line">
        {items.map((item, i) => {
          const on = item.required || selected.has(item.id);
          return (
            <label
              key={item.id}
              className={`group flex cursor-pointer items-start gap-4 border-t border-line py-5 transition-colors sm:gap-5 ${
                item.required ? "cursor-default" : "hover:bg-paper-2/60"
              }`}
            >
              <input
                type="checkbox"
                className="peer sr-only"
                checked={on}
                disabled={item.required}
                onChange={() => onToggle(item)}
              />
              <span
                aria-hidden
                className={`mt-1 flex size-5 shrink-0 items-center justify-center border transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent ${
                  on ? "border-ink bg-ink text-paper" : "border-ink/40 bg-paper group-hover:border-ink"
                }`}
              >
                {on && (
                  <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M2 6.5 5 9l5-6" />
                  </svg>
                )}
              </span>
              <span className="hidden w-6 shrink-0 pt-1 font-mono text-xs text-accent sm:block">
                {pad(startIndex + i)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className={`text-lg font-medium transition-colors ${on ? "text-ink" : "text-ink-soft"}`}>
                    {item.title}
                  </span>
                  {item.required && (
                    <span className="font-mono text-[10px] tracking-[0.15em] text-ink-soft uppercase">
                      обязательно
                    </span>
                  )}
                </span>
                <span className="mt-1 block text-sm text-ink-soft">{item.desc}</span>
              </span>
              <span
                className={`shrink-0 pt-0.5 text-lg tabular-nums transition-colors ${
                  on ? "text-ink" : "text-ink-soft/60"
                }`}
              >
                {fmt(item.price)}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

function Total({ value, className = "" }: { value: number; className?: string }) {
  return (
    <p className={`font-semibold tracking-[-0.04em] tabular-nums ${className}`} aria-live="polite">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.2 }}
          className="inline-block"
        >
          {fmt(value)}
        </motion.span>
      </AnimatePresence>
    </p>
  );
}

function Corners({ dark }: { dark?: boolean }) {
  const c = dark ? "border-paper/30" : "border-ink/30";
  return (
    <div aria-hidden className="pointer-events-none absolute inset-3 hidden sm:block">
      <span className={`absolute top-0 left-0 size-5 border-t border-l ${c}`} />
      <span className={`absolute top-0 right-0 size-5 border-t border-r ${c}`} />
      <span className={`absolute bottom-0 left-0 size-5 border-b border-l ${c}`} />
      <span className={`absolute right-0 bottom-0 size-5 border-r border-b ${c}`} />
    </div>
  );
}
