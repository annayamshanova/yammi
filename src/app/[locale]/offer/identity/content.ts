// Content and prices for the hidden identity offer page (/[locale]/offer/identity).
// Prices are shared across languages; texts live in `copy` per locale.

import type { Locale } from "@/i18n/config";

export const contactEmail = "anna.yamshanova@outlook.de";

/* ——— prices (EUR) ——— */

export const coreIds = ["brief", "logo", "palette", "social", "presentation", "guide"] as const;
export type CoreId = (typeof coreIds)[number];

/** Add-ons, in display order. `card` is described in `brand`. */
export const extraIds = ["website", "card", "posts", "motion", "brandbook"] as const;

export const prices: Record<string, number> = {
  brief: 150,
  logo: 300,
  palette: 50,
  social: 250,
  presentation: 150,
  guide: 50,
  website: 800,
  posts: 80,
  motion: 120,
  brandbook: 150,
  card: 60,
};

/** Items whose price is a starting price ("from €800"). */
export const fromPriceIds = new Set(["website"]);
export const requiredIds = new Set(["brief"]);
export const baseIds = new Set<string>(coreIds);
/** Picking one of these unchecks the other. */
export const exclusive: Record<string, string> = { brandbook: "guide", guide: "brandbook" };

export function formatPrice(locale: Locale, n: number) {
  const sep = locale === "en" ? "," : locale === "de" ? "." : " ";
  const num = String(n).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  return locale === "en" ? `€${num}` : `${num} €`;
}

/* ——— copy ——— */

type Text = { title: string; desc: string };

type BrandCopy = {
  subtitle: string;
  taskTitle: string;
  now: { title: string; text: string };
  need: { title: string; text: string };
  touchpoints: string[];
  goal: string;
  social: Text;
  presentation: Text;
  card: Text;
};

export type Copy = {
  ui: {
    meta: { title: string; description: string };
    header: string;
    hero: string;
    author: string;
    task: string;
    nowTag: string;
    needTag: string;
    identity: { label: string; title: string; p1: string; p2: string; seenTag: string };
    idea: { label: string; title: string; text: string };
    scope: { label: string; title: string };
    website: { tag: string; title: string; text: string; points: string[]; add: string; added: string };
    stages: { label: string; title: string; week: string; items: [string, string][] };
    calc: {
      label: string;
      title: string;
      intro: string;
      base: string;
      extra: string;
      required: string;
      from: string;
      total: (n: number) => string;
      payTag: string;
      pay1: string;
      pay2: string;
      send: string;
      reset: string;
      toPay: string;
    };
    terms: { label: string; title: string; cols: [string, string[]][] };
    steps: { label: string; title: string; items: string[] };
    mail: { subject: string; hello: string; intro: string; total: string };
  };
  core: Record<Exclude<CoreId, "social" | "presentation">, Text>;
  common: Record<"website" | "posts" | "motion" | "brandbook", Text>;
  brand: BrandCopy;
};

const ru_uk: Copy = {
  ui: {
    meta: {
      title: "Пропозиція з айдентики",
      description: "Склад робіт, етапи та калькулятор вартості айдентики.",
    },
    header: "Пропозиція з айдентики",
    hero: "Айдентика",
    author: "Ania Yamshanova · UX/UI designer",
    task: "Задача",
    nowTag: "зараз",
    needTag: "потрібно",
    identity: {
      label: "Що таке айдентика",
      title: "Не лише логотип, а єдина мова бренду",
      p1: "Логотип — це підпис. Айдентика — система правил: кольори, шрифти, знак і шаблони, за якими будь-яка нова сторіс чи презентація одразу виглядає як ваш бренд.",
      p2: "У вашому випадку її задача —",
      seenTag: "де її побачать",
    },
    idea: {
      label: "Головна ідея",
      title: "Менше, але бездоганно",
      text: "Не потрібно робити все одразу. Почнемо з основи, яку легко масштабувати, коли бізнес почне рости.",
    },
    scope: { label: "Склад робіт", title: "Що входить у базу" },
    website: {
      tag: "також роблю",
      title: "Сайт або лендинг",
      text: "Збираю сайт на вашій новій айдентиці за допомогою вайбкодингу — розробки разом з AI. Швидше за класичну розробку і без шаблонного конструктора.",
      points: ["Дизайн і код від однієї людини", "Адаптив під телефон", "Публікація на вашому домені"],
      add: "Додати до розрахунку",
      added: "Додано до розрахунку ✓",
    },
    stages: {
      label: "Етапи і терміни",
      title: "3–4 тижні від брифу до вихідників",
      week: "Тиждень",
      items: [
        ["Бриф", "Дзвінок, зведення відповідей, два напрями мудборду."],
        ["Логотип", "Знак і монограма, два раунди правок."],
        ["Система", "Палітра, шрифти та шаблони для соцмереж."],
        ["Фінал", "Презентація, гайд і передача вихідників."],
      ],
    },
    calc: {
      label: "Вартість",
      title: "Зберіть свій склад",
      intro: "Базові позиції вже відмічені. Приберіть зайве або додайте те, що потрібно саме вам — сума перерахується одразу.",
      base: "База",
      extra: "Додатково",
      required: "обовʼязково",
      from: "від",
      total: (n) => `Разом · ${n} поз.`,
      payTag: "оплата",
      pay1: "50% до старту робіт",
      pay2: "50% перед передачею вихідників",
      send: "Надіслати вибір",
      reset: "Повернути базовий склад",
      toPay: "До оплати →",
    },
    terms: {
      label: "Умови",
      title: "Як ми працюємо",
      cols: [
        ["входить", ["2 раунди правок на кожному етапі", "Вихідники у Figma", "Усі файли після фінальної оплати"]],
        ["не входить", ["Друк і виробництво", "Тексти й копірайтинг", "Ведення акаунта", "Нові носії — окремо"]],
        ["з вашого боку", ["Відповіді на бриф", "Тексти, фото й відео для макетів", "Зворотний звʼязок протягом 2 днів"]],
      ],
    },
    steps: {
      label: "Наступні кроки",
      title: "Почнемо з брифу",
      items: [
        "Дзвінок-інтервʼю на годину про вас, клієнтів і смак.",
        "Зведення відповідей і підтвердження обсягу робіт.",
        "Передоплата 50% і старт першого етапу.",
      ],
    },
    mail: {
      subject: "Айдентика: заявка",
      hello: "Привіт, Аню!",
      intro: "Хочу обговорити такий склад робіт:",
      total: "Разом",
    },
  },
  core: {
    brief: { title: "Бриф і мудборд", desc: "Інтервʼю про бізнес і два візуальні напрями на вибір." },
    logo: { title: "Логотип і монограма", desc: "Основний знак і монограма для аватарки, світла й темна версії." },
    palette: { title: "Палітра і шрифти", desc: "3–4 кольори та 2 шрифти, зручні для роботи в Canva." },
    guide: { title: "Міні-гайд", desc: "3–5 сторінок правил, щоб стиль залишався цілісним." },
  },
  common: {
    website: { title: "Сайт або лендинг (вайбкодинг)", desc: "Сайт на новій айдентиці з адаптивом і публікацією. Точна ціна — після брифу." },
    posts: { title: "Додаткові шаблони постів", desc: "Ще 5 шаблонів для постів і сторіс у Canva." },
    motion: { title: "Анімація логотипа", desc: "Коротка анімація знака для сторіс, рілс і заставок." },
    brandbook: { title: "Розширений брендбук", desc: "12–15 сторінок замість міні-гайду: правила, приклади, помилки." },
  },
  brand: {
    subtitle: "Візуальна система для вашого бренду",
    taskTitle: "Бренд, який впізнають",
    now: { title: "Є лише імʼя", text: "Бізнес працює, але єдиного стилю поки немає — кожен пост і документ виглядають по-різному." },
    need: { title: "Впізнаваний бренд", text: "Візуальна система, яку впізнають з першого погляду і яка не сперечається з контентом." },
    touchpoints: ["Профіль в Instagram", "Презентація для клієнтів", "Документи й комерційні пропозиції", "Візитка й друковані матеріали"],
    goal: "щоб клієнти відчували ваш рівень у кожному контакті з брендом.",
    social: { title: "Набір для Instagram", desc: "Аватарка, обкладинки актуального, елементи для сторіс і постів." },
    presentation: { title: "Презентація для клієнтів", desc: "PDF на 4–6 сторінок: про вас, послуги, процес роботи." },
    card: { title: "Візитка", desc: "Двостороння візитка з QR-кодом, готова до друку." },
  },
};

const en: Copy = {
  ui: {
    meta: {
      title: "Brand identity proposal",
      description: "Scope, timeline and price calculator for a brand identity.",
    },
    header: "Brand identity proposal",
    hero: "Identity",
    author: "Ania Yamshanova · UX/UI designer",
    task: "The task",
    nowTag: "now",
    needTag: "needed",
    identity: {
      label: "What identity is",
      title: "Not just a logo — one language for the brand",
      p1: "A logo is a signature. An identity is a system of rules — colours, typefaces, a mark and templates — that makes every new story or presentation instantly look like your brand.",
      p2: "In your case, its job is",
      seenTag: "where people see it",
    },
    idea: {
      label: "Core idea",
      title: "Less, but flawless",
      text: "You don't need everything at once. We start with a foundation that scales easily once the business grows.",
    },
    scope: { label: "Scope", title: "What the base includes" },
    website: {
      tag: "i also build",
      title: "Website or landing page",
      text: "I build your site in the new identity with vibe coding — development together with AI. Faster than classic development, and no template builder look.",
      points: ["Design and code from one person", "Fully responsive", "Published on your domain"],
      add: "Add to estimate",
      added: "Added to estimate ✓",
    },
    stages: {
      label: "Stages & timeline",
      title: "3–4 weeks from brief to source files",
      week: "Week",
      items: [
        ["Brief", "Call, summary of answers, two moodboard directions."],
        ["Logo", "Mark and monogram, two rounds of revisions."],
        ["System", "Palette, typefaces and social media templates."],
        ["Final", "Presentation, guide and handover of source files."],
      ],
    },
    calc: {
      label: "Price",
      title: "Build your package",
      intro: "The base items are already selected. Remove what you don't need or add what you do — the total updates instantly.",
      base: "Base",
      extra: "Add-ons",
      required: "required",
      from: "from",
      total: (n) => `Total · ${n} ${n === 1 ? "item" : "items"}`,
      payTag: "payment",
      pay1: "50% before work starts",
      pay2: "50% before source files handover",
      send: "Send my selection",
      reset: "Reset to base package",
      toPay: "Summary →",
    },
    terms: {
      label: "Terms",
      title: "How we work",
      cols: [
        ["included", ["2 rounds of revisions per stage", "Source files in Figma", "All files after final payment"]],
        ["not included", ["Printing and production", "Copywriting", "Account management", "New formats — quoted separately"]],
        ["from your side", ["Answers to the brief", "Texts, photos and videos for layouts", "Feedback within 2 days"]],
      ],
    },
    steps: {
      label: "Next steps",
      title: "Let's start with the brief",
      items: [
        "A one-hour interview call about you, your clients and your taste.",
        "Summary of answers and confirmation of scope.",
        "50% prepayment and start of the first stage.",
      ],
    },
    mail: {
      subject: "Brand identity: request",
      hello: "Hi Ania,",
      intro: "I'd like to discuss this package:",
      total: "Total",
    },
  },
  core: {
    brief: { title: "Brief & moodboard", desc: "Business interview and two visual directions to choose from." },
    logo: { title: "Logo & monogram", desc: "Primary mark and a monogram for the avatar, light and dark versions." },
    palette: { title: "Palette & typefaces", desc: "3–4 colours and 2 typefaces that are easy to use in Canva." },
    guide: { title: "Mini guide", desc: "3–5 pages of rules that keep the style consistent." },
  },
  common: {
    website: { title: "Website or landing page (vibe coding)", desc: "A responsive site in your new identity, published on your domain. Final price after the brief." },
    posts: { title: "Extra post templates", desc: "5 more templates for posts and stories in Canva." },
    motion: { title: "Logo animation", desc: "A short animation of the mark for stories, reels and intros." },
    brandbook: { title: "Extended brand book", desc: "12–15 pages instead of the mini guide: rules, examples, don'ts." },
  },
  brand: {
    subtitle: "A visual system for your brand",
    taskTitle: "A brand people recognise",
    now: { title: "Only a name so far", text: "The business is running, but there's no consistent style yet — every post and document looks different." },
    need: { title: "A recognisable brand", text: "A visual system people recognise at first glance — one that never competes with the content." },
    touchpoints: ["Instagram profile", "Presentation for clients", "Documents and proposals", "Business card and print"],
    goal: "to make clients feel your level in every touchpoint with the brand.",
    social: { title: "Instagram kit", desc: "Avatar, highlight covers, elements for stories and posts." },
    presentation: { title: "Client presentation", desc: "4–6 page PDF: about you, services, how you work." },
    card: { title: "Business card", desc: "Double-sided business card with a QR code, print-ready." },
  },
};

const de: Copy = {
  ui: {
    meta: {
      title: "Angebot: Markenidentität",
      description: "Leistungsumfang, Ablauf und Preisrechner für eine Markenidentität.",
    },
    header: "Angebot: Markenidentität",
    hero: "Branding",
    author: "Ania Yamshanova · UX/UI Designerin",
    task: "Aufgabe",
    nowTag: "jetzt",
    needTag: "ziel",
    identity: {
      label: "Was Identität ist",
      title: "Nicht nur ein Logo, sondern eine gemeinsame Markensprache",
      p1: "Ein Logo ist eine Unterschrift. Eine Identität ist ein Regelwerk – Farben, Schriften, Zeichen und Vorlagen –, durch das jede neue Story oder Präsentation sofort nach Ihrer Marke aussieht.",
      p2: "In Ihrem Fall ist ihre Aufgabe,",
      seenTag: "wo man sie sieht",
    },
    idea: {
      label: "Grundidee",
      title: "Weniger, aber makellos",
      text: "Sie brauchen nicht alles auf einmal. Wir starten mit einer Basis, die sich leicht erweitern lässt, sobald das Business wächst.",
    },
    scope: { label: "Leistungen", title: "Was die Basis enthält" },
    website: {
      tag: "außerdem",
      title: "Website oder Landingpage",
      text: "Ich baue Ihre Website in der neuen Identität per Vibe Coding – Entwicklung gemeinsam mit KI. Schneller als klassische Entwicklung und ohne Baukasten-Optik.",
      points: ["Design und Code aus einer Hand", "Vollständig responsiv", "Veröffentlicht auf Ihrer Domain"],
      add: "Zur Kalkulation hinzufügen",
      added: "In der Kalkulation ✓",
    },
    stages: {
      label: "Ablauf & Zeitplan",
      title: "3–4 Wochen vom Briefing bis zu den Quelldateien",
      week: "Woche",
      items: [
        ["Briefing", "Call, Zusammenfassung, zwei Moodboard-Richtungen."],
        ["Logo", "Zeichen und Monogramm, zwei Korrekturschleifen."],
        ["System", "Farbpalette, Schriften und Social-Media-Vorlagen."],
        ["Abschluss", "Präsentation, Guide und Übergabe der Quelldateien."],
      ],
    },
    calc: {
      label: "Preis",
      title: "Stellen Sie Ihr Paket zusammen",
      intro: "Die Basisleistungen sind bereits ausgewählt. Entfernen Sie, was Sie nicht brauchen, oder ergänzen Sie, was fehlt – die Summe aktualisiert sich sofort.",
      base: "Basis",
      extra: "Optional",
      required: "Pflicht",
      from: "ab",
      total: (n) => `Gesamt · ${n} ${n === 1 ? "Position" : "Positionen"}`,
      payTag: "zahlung",
      pay1: "50 % vor Projektstart",
      pay2: "50 % vor Übergabe der Quelldateien",
      send: "Auswahl senden",
      reset: "Basispaket wiederherstellen",
      toPay: "Übersicht →",
    },
    terms: {
      label: "Konditionen",
      title: "So arbeiten wir",
      cols: [
        ["enthalten", ["2 Korrekturschleifen pro Phase", "Quelldateien in Figma", "Alle Dateien nach der Schlusszahlung"]],
        ["nicht enthalten", ["Druck und Produktion", "Texte und Copywriting", "Account-Betreuung", "Neue Formate – separat"]],
        ["von Ihrer Seite", ["Antworten auf das Briefing", "Texte, Fotos und Videos für Layouts", "Feedback innerhalb von 2 Tagen"]],
      ],
    },
    steps: {
      label: "Nächste Schritte",
      title: "Wir starten mit dem Briefing",
      items: [
        "Einstündiges Interview über Sie, Ihre Kund:innen und Ihren Geschmack.",
        "Zusammenfassung und Bestätigung des Umfangs.",
        "50 % Anzahlung und Start der ersten Phase.",
      ],
    },
    mail: {
      subject: "Markenidentität: Anfrage",
      hello: "Hallo Ania,",
      intro: "Ich möchte folgendes Paket besprechen:",
      total: "Gesamt",
    },
  },
  core: {
    brief: { title: "Briefing & Moodboard", desc: "Interview zum Business und zwei visuelle Richtungen zur Auswahl." },
    logo: { title: "Logo & Monogramm", desc: "Hauptzeichen und Monogramm für den Avatar, helle und dunkle Version." },
    palette: { title: "Farben & Schriften", desc: "3–4 Farben und 2 Schriften, die sich leicht in Canva nutzen lassen." },
    guide: { title: "Mini-Guide", desc: "3–5 Seiten Regeln, damit der Stil konsistent bleibt." },
  },
  common: {
    website: { title: "Website oder Landingpage (Vibe Coding)", desc: "Responsive Website in der neuen Identität, auf Ihrer Domain veröffentlicht. Endpreis nach dem Briefing." },
    posts: { title: "Zusätzliche Post-Vorlagen", desc: "5 weitere Vorlagen für Posts und Stories in Canva." },
    motion: { title: "Logo-Animation", desc: "Kurze Animation des Zeichens für Stories, Reels und Intros." },
    brandbook: { title: "Erweitertes Brandbook", desc: "12–15 Seiten statt Mini-Guide: Regeln, Beispiele, No-Gos." },
  },
  brand: {
    subtitle: "Ein visuelles System für Ihre Marke",
    taskTitle: "Eine Marke, die man erkennt",
    now: { title: "Bisher nur ein Name", text: "Das Business läuft, aber es gibt noch keinen einheitlichen Stil – jeder Post und jedes Dokument sieht anders aus." },
    need: { title: "Eine wiedererkennbare Marke", text: "Ein visuelles System, das man auf den ersten Blick erkennt und das nie mit dem Content konkurriert." },
    touchpoints: ["Instagram-Profil", "Präsentation für Kund:innen", "Dokumente und Angebote", "Visitenkarte und Print"],
    goal: "dass Kund:innen Ihr Niveau in jedem Kontakt mit der Marke spüren.",
    social: { title: "Instagram-Kit", desc: "Avatar, Highlight-Cover, Elemente für Stories und Posts." },
    presentation: { title: "Kundenpräsentation", desc: "PDF mit 4–6 Seiten: über Sie, Leistungen, Ablauf." },
    card: { title: "Visitenkarte", desc: "Beidseitige Visitenkarte mit QR-Code, druckfertig." },
  },
};

export const copy: Record<Locale, Copy> = { en, de, uk: ru_uk };
