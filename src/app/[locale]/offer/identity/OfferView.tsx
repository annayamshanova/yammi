"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { locales, localeLabels, type Locale } from "@/i18n/config";
import {
  baseIds,
  copy,
  coreIds,
  exclusive,
  extraIds,
  formatPrice,
  fromPriceIds,
  prices,
  requiredIds,
  telegramUser,
} from "./content";

type Item = {
  id: string;
  title: string;
  desc: string;
  price: number;
  required: boolean;
  from: boolean;
};

const pad = (n: number) => String(n).padStart(2, "0");

export function OfferView({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const ui = t.ui;
  const fmt = (n: number) => formatPrice(locale, n);

  const [selected, setSelected] = useState<Set<string>>(() => new Set(baseIds));

  const brand = t.brand;

  const make = (id: string, text: { title: string; desc: string }): Item => ({
    id,
    ...text,
    price: prices[id],
    required: requiredIds.has(id),
    from: fromPriceIds.has(id),
  });

  const core: Item[] = coreIds.map((id) =>
    make(
      id,
      id === "social" ? brand.social : id === "presentation" ? brand.presentation : t.core[id]
    )
  );
  const extras: Item[] = extraIds.map((id) => make(id, id === "card" ? brand.card : t.common[id]));
  const all = [...core, ...extras];

  function toggleId(id: string) {
    if (requiredIds.has(id)) return;
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
        if (exclusive[id]) next.delete(exclusive[id]);
      }
      return next;
    });
  }

  const chosen = all.filter((i) => i.required || selected.has(i.id));
  const total = chosen.reduce((sum, i) => sum + i.price, 0);
  const hasFrom = chosen.some((i) => i.from);
  const half = Math.round(total / 2);
  const priceLabel = (n: number, from: boolean) => (from ? `${ui.calc.from} ${fmt(n)}` : fmt(n));
  const websiteOn = selected.has("website");

  // Opens a Telegram chat with Ania with the selection prefilled.
  const telegramChat = `https://t.me/${telegramUser}`;
  const telegramLink = (() => {
    const lines = [
      ui.mail.hello,
      "",
      ui.mail.intro,
      ...chosen.map((i) => `— ${i.title}: ${priceLabel(i.price, i.from)}`),
      "",
      `${ui.mail.total}: ${priceLabel(total, hasFrom)}`,
    ];
    return `${telegramChat}?text=${encodeURIComponent(lines.join("\n"))}`;
  })();

  // Mobile: sticky total bar while the calculator is on screen but its
  // summary card is not.
  const calcRef = useRef<HTMLElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const [calcInView, setCalcInView] = useState(false);
  const [summaryInView, setSummaryInView] = useState(false);
  useEffect(() => {
    const watch = (el: Element | null, set: (v: boolean) => void) => {
      if (!el) return () => {};
      const io = new IntersectionObserver(([e]) => set(e.isIntersecting), { threshold: 0 });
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
          <Link href={`/${locale}`} className="font-mono text-sm font-medium tracking-[0.2em]">
            YAMMI<span className="text-accent">.</span>
          </Link>
          <div className="flex min-w-0 items-center gap-5">
            <p className="hidden truncate font-mono text-[11px] tracking-[0.2em] text-ink-soft uppercase md:block">
              {ui.header}
            </p>
            <nav aria-label="Language" className="flex items-center gap-1 font-mono text-[11px] tracking-widest">
              {locales.map((l, i) => (
                <span key={l} className="flex items-center">
                  <Link
                    href={`/${l}/offer/identity`}
                    aria-current={l === locale ? "page" : undefined}
                    className={l === locale ? "" : "opacity-40 transition-opacity hover:opacity-80"}
                  >
                    {localeLabels[l]}
                  </Link>
                  {i < locales.length - 1 && <span className="mx-1.5 opacity-25">/</span>}
                </span>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* cover */}
      <section className="tech-grid relative border-b border-line">
        <Corners />
        <div className="mx-auto flex min-h-[78svh] max-w-6xl flex-col px-5 pb-10 pt-12 sm:px-8 sm:pt-16">
          <Label>{ui.header}</Label>
          <div className="my-auto py-12">
            <h1 className="text-[clamp(3.25rem,13vw,9rem)] leading-[0.95] font-semibold tracking-[-0.04em]">
              {ui.hero}
              <span className="text-accent">.</span>
            </h1>
            <div className="mt-8 h-px w-10 bg-accent" />
            <p className="mt-6 max-w-xl text-lg text-ink-soft sm:text-xl">{brand.subtitle}</p>
          </div>
          <div className="flex items-end justify-between gap-4 font-mono text-[11px] tracking-[0.2em] text-ink-soft uppercase">
            <span>{ui.author}</span>
            <span>2026</span>
          </div>
        </div>
      </section>

      {/* 01 · task */}
      <Section num="01" label={ui.task} title={brand.taskTitle}>
        <div className="grid gap-10 md:grid-cols-2 md:gap-12">
          <Col tag={ui.nowTag} title={brand.now.title} text={brand.now.text} />
          <Col tag={ui.needTag} title={brand.need.title} text={brand.need.text} />
        </div>
      </Section>

      {/* 02 · what is identity */}
      <Section num="02" label={ui.identity.label} title={ui.identity.title}>
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr] md:gap-16">
          <div className="max-w-xl border-t border-line pt-6 text-lg leading-relaxed text-ink-soft">
            <p>{ui.identity.p1}</p>
            <div className="my-8 h-px w-10 bg-accent" />
            <p>
              {ui.identity.p2} {brand.goal}
            </p>
          </div>
          <div className="border-t border-line pt-6">
            <Tag>{ui.identity.seenTag}</Tag>
            <List items={brand.touchpoints} className="mt-4 text-lg" />
          </div>
        </div>
      </Section>

      {/* main idea (dark) */}
      <section className="dark-grid relative bg-ink text-paper">
        <Corners dark />
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-36">
          <Label dark>{ui.idea.label}</Label>
          <p className="mt-10 text-[clamp(2.5rem,9vw,6.5rem)] leading-[1] font-semibold tracking-[-0.035em]">
            {ui.idea.title}
            <span className="text-accent">.</span>
          </p>
          <div className="mt-8 h-px w-10 bg-accent" />
          <p className="mt-6 max-w-xl text-lg text-paper/70">{ui.idea.text}</p>
        </div>
      </section>

      {/* 03 · scope + website */}
      <Section num="03" label={ui.scope.label} title={ui.scope.title}>
        <div className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {core.map((item, i) => (
            <div key={item.id} className="border-t border-line py-6">
              <p className="font-mono text-xs text-accent">{pad(i + 1)}</p>
              <h3 className="mt-2 text-xl font-medium">{item.title}</h3>
              <p className="mt-2 text-ink-soft">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-8 border border-ink bg-paper p-6 sm:p-10 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <Tag>{ui.website.tag}</Tag>
            <h3 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{ui.website.title}</h3>
            <p className="mt-4 max-w-xl text-ink-soft">{ui.website.text}</p>
            <List items={ui.website.points} className="mt-5" />
          </div>
          <div className="md:text-right">
            <p className="text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
              {priceLabel(prices.website, true)}
            </p>
            <button
              type="button"
              onClick={() => {
                if (!websiteOn) toggleId("website");
                document.getElementById("price")?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`mt-5 inline-flex w-full items-center justify-between gap-4 px-5 py-4 transition-colors md:w-auto ${
                websiteOn ? "border border-ink text-ink" : "bg-ink text-paper hover:bg-accent"
              }`}
            >
              <span>{websiteOn ? ui.website.added : ui.website.add}</span>
              <span aria-hidden>↓</span>
            </button>
          </div>
        </div>
      </Section>

      {/* 04 · stages */}
      <Section num="04" label={ui.stages.label} title={ui.stages.title}>
        <div className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {ui.stages.items.map(([title, text], i) => (
            <div key={title} className="border-t border-line py-6">
              <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
                {ui.stages.week} {i + 1}
              </p>
              <h3 className="mt-2 text-xl font-medium">{title}</h3>
              <p className="mt-2 text-ink-soft">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 05 · calculator */}
      <section ref={calcRef} id="price" className="tech-grid relative scroll-mt-16 border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <Label num="05">{ui.calc.label}</Label>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">{ui.calc.title}</h2>
          <p className="mt-4 max-w-xl text-ink-soft">{ui.calc.intro}</p>

          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-14">
            <div>
              <Group
                title={ui.calc.base}
                items={core}
                selected={selected}
                onToggle={toggleId}
                startIndex={1}
                requiredLabel={ui.calc.required}
                priceLabel={priceLabel}
              />
              <Group
                title={ui.calc.extra}
                items={extras}
                selected={selected}
                onToggle={toggleId}
                startIndex={core.length + 1}
                requiredLabel={ui.calc.required}
                priceLabel={priceLabel}
                className="mt-12"
              />
            </div>

            <div ref={summaryRef} className="lg:sticky lg:top-24 lg:self-start">
              <div className="border border-ink bg-paper p-6 sm:p-8">
                <p className="font-mono text-xs tracking-[0.2em] text-ink-soft uppercase">
                  {ui.calc.total(chosen.length)}
                </p>
                <Total value={total} label={priceLabel(total, hasFrom)} className="mt-3 text-5xl sm:text-6xl" />
                <div className="mt-6 h-px w-10 bg-accent" />
                <Tag className="mt-6">{ui.calc.payTag}</Tag>
                <dl className="mt-3 space-y-1 text-ink-soft">
                  <div className="flex justify-between gap-4">
                    <dt>{ui.calc.pay1}</dt>
                    <dd className="font-mono whitespace-nowrap text-ink">{priceLabel(half, hasFrom)}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt>{ui.calc.pay2}</dt>
                    <dd className="font-mono whitespace-nowrap text-ink">{priceLabel(total - half, hasFrom)}</dd>
                  </div>
                </dl>
                <a
                  href={telegramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 flex items-center justify-between bg-ink px-5 py-4 text-paper transition-colors hover:bg-accent"
                >
                  <span>{ui.calc.send}</span>
                  <span aria-hidden>→</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSelected(new Set(baseIds))}
                  className="mt-3 w-full py-2 font-mono text-xs tracking-[0.15em] text-ink-soft uppercase transition-colors hover:text-accent"
                >
                  {ui.calc.reset}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06 · terms */}
      <Section num="06" label={ui.terms.label} title={ui.terms.title}>
        <div className="grid gap-10 md:grid-cols-3">
          {ui.terms.cols.map(([tag, list]) => (
            <div key={tag} className="border-t border-line pt-6">
              <Tag>{tag}</Tag>
              <List items={list} className="mt-4" />
            </div>
          ))}
        </div>
      </Section>

      {/* next steps (dark) */}
      <section className="dark-grid relative bg-ink text-paper">
        <Corners dark />
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <Label dark>{ui.steps.label}</Label>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">{ui.steps.title}</h2>
          <div className="mt-14 grid gap-x-10 md:grid-cols-3">
            {ui.steps.items.map((text, i) => (
              <div key={text} className="border-t border-paper/20 py-6">
                <p className="font-mono text-xs text-accent">{pad(i + 1)}</p>
                <p className="mt-3 text-lg text-paper/80">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 flex flex-col gap-4 font-mono text-sm tracking-[0.12em] uppercase sm:flex-row sm:items-center sm:gap-8">
            <Link href={`/${locale}`} className="text-paper hover:text-accent">
              [ yammi.me ]
            </Link>
            <a
              href={telegramChat}
              target="_blank"
              rel="noopener noreferrer"
              className="text-paper/60 transition-colors hover:text-accent"
            >
              Telegram · @{telegramUser} →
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
              <div className="min-w-0">
                <p className="font-mono text-[10px] tracking-[0.2em] text-ink-soft uppercase">
                  {ui.calc.total(chosen.length)}
                </p>
                <Total value={total} label={priceLabel(total, hasFrom)} className="text-3xl" />
              </div>
              <button
                type="button"
                onClick={() => summaryRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })}
                className="shrink-0 bg-ink px-4 py-3 text-sm text-paper"
              >
                {ui.calc.toPay}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ——— pieces ——— */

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

function List({ items, className = "" }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={`space-y-2 text-ink-soft ${className}`}>
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <span className="text-accent">·</span>
          {t}
        </li>
      ))}
    </ul>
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

function Section({
  num,
  label,
  title,
  children,
}: {
  num: string;
  label: string;
  title: string;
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
        {body}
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
  requiredLabel,
  priceLabel,
  className = "",
}: {
  title: string;
  items: Item[];
  selected: Set<string>;
  onToggle: (id: string) => void;
  startIndex: number;
  requiredLabel: string;
  priceLabel: (n: number, from: boolean) => string;
  className?: string;
}) {
  return (
    <fieldset className={className}>
      <legend className="font-mono text-xs tracking-[0.2em] text-accent uppercase">[ {title} ]</legend>
      <div className="mt-4 border-b border-line">
        {items.map((item, i) => {
          const on = item.required || selected.has(item.id);
          return (
            <label
              key={item.id}
              className={`group flex items-start gap-4 border-t border-line py-5 transition-colors sm:gap-5 ${
                item.required ? "cursor-default" : "cursor-pointer hover:bg-paper-2/60"
              }`}
            >
              <input
                type="checkbox"
                className="peer sr-only"
                checked={on}
                disabled={item.required}
                onChange={() => onToggle(item.id)}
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
                      {requiredLabel}
                    </span>
                  )}
                </span>
                <span className="mt-1 block text-sm text-ink-soft">{item.desc}</span>
              </span>
              <span
                className={`shrink-0 pt-0.5 text-right text-lg whitespace-nowrap tabular-nums transition-colors ${
                  on ? "text-ink" : "text-ink-soft/60"
                }`}
              >
                {priceLabel(item.price, item.from)}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

function Total({ value, label, className = "" }: { value: number; label: string; className?: string }) {
  return (
    <p className={`font-semibold tracking-[-0.04em] tabular-nums ${className}`} aria-live="polite">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={`${value}-${label}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.2 }}
          className="inline-block whitespace-nowrap"
        >
          {label}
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
