// Content and prices for the hidden identity offer page (/offer/identity).
// Edit prices here — the calculator reads everything from this file.

export type NicheId = "wedding" | "beauty" | "food" | "expert" | "shop";

export type Item = {
  id: string;
  title: string;
  desc: string;
  price: number;
  /** Always included, cannot be unchecked. */
  required?: boolean;
  /** Checked when the page opens / when the niche changes. */
  base?: boolean;
};

export type Niche = {
  id: NicheId;
  label: string;
  subtitle: string;
  task: {
    title: string;
    now: { title: string; text: string };
    need: { title: string; text: string };
  };
  touchpoints: string[];
  goal: string;
  /** Niche-specific wording for the "presentation" deliverable. */
  presentation: { title: string; desc: string };
  /** Niche-specific wording for the social kit. */
  social: { title: string; desc: string };
  extras: Item[];
};

export const currency = "$";

export const niches: Niche[] = [
  {
    id: "wedding",
    label: "Свадьбы",
    subtitle: "Визуальная система для wedding-контента",
    task: {
      title: "Бренд для свадеб",
      now: {
        title: "Есть только имя",
        text: "Аккаунт в Instagram новый, визуального стиля пока нет.",
      },
      need: {
        title: "Узнаваемый личный бренд",
        text: "Визуальная система, которую узнают с первого взгляда и которая не спорит с контентом.",
      },
    },
    touchpoints: [
      "Профиль в Instagram",
      "Презентация для пар",
      "Отдача готового материала",
      "Карточка на свадьбе",
    ],
    goal: "Чтобы пара и организатор чувствовали уровень свадьбы в каждом контакте с вашим брендом.",
    presentation: { title: "Презентация для пар", desc: "PDF на 4–6 страниц: о вас, пакеты, процесс работы." },
    social: { title: "Набор для Instagram", desc: "Аватарка, обложки актуального, элементы для сторис и постов." },
    extras: [
      { id: "card", title: "Карточка на свадьбе", desc: "Визитка или QR-карточка для гостей и организаторов.", price: 60 },
      { id: "delivery", title: "Оформление отдачи материала", desc: "Обложка галереи, письмо-отдача, превью для пары.", price: 120 },
    ],
  },
  {
    id: "beauty",
    label: "Бьюти",
    subtitle: "Визуальная система для мастера или бьюти-студии",
    task: {
      title: "Бренд для бьюти-мастера",
      now: {
        title: "Есть руки и клиенты",
        text: "Запись идёт по сарафану, а профиль выглядит как у сотни других мастеров.",
      },
      need: {
        title: "Стиль, за который платят больше",
        text: "Визуальная система, которая поднимает средний чек и оставляет работы в центре внимания.",
      },
    },
    touchpoints: [
      "Профиль в Instagram",
      "Прайс-лист",
      "Сторис и онлайн-запись",
      "Визитка и вывеска в студии",
    ],
    goal: "Чтобы клиент ещё до записи понимал уровень сервиса и не торговался о цене.",
    presentation: { title: "Прайс и презентация услуг", desc: "Прайс-лист и PDF на 4–6 страниц об услугах и уходе." },
    social: { title: "Набор для Instagram", desc: "Аватарка, обложки актуального, шаблоны «до/после» и отзывов." },
    extras: [
      { id: "card", title: "Визитка и карта лояльности", desc: "Двусторонняя визитка и карточка для повторных визитов.", price: 70 },
      { id: "sign", title: "Вывеска или табличка", desc: "Макет вывески у входа или таблички на рабочем месте.", price: 90 },
    ],
  },
  {
    id: "food",
    label: "Кафе и кондитеры",
    subtitle: "Визуальная система для кафе, кондитерской или домашней кухни",
    task: {
      title: "Бренд, который хочется попробовать",
      now: {
        title: "Вкусно, но незаметно",
        text: "Продукт хороший, а меню, упаковка и соцсети выглядят случайно.",
      },
      need: {
        title: "Единый вкус во всём",
        text: "Один стиль от меню до коробки, который узнают на витрине и в ленте.",
      },
    },
    touchpoints: [
      "Меню в зале и для доставки",
      "Упаковка и стикеры",
      "Instagram и агрегаторы",
      "Вывеска и витрина",
    ],
    goal: "Чтобы гость узнавал вас по коробке раньше, чем прочитает название.",
    presentation: { title: "Меню", desc: "Меню на 2–4 страницы для зала и доставки, плюс шаблон для обновлений." },
    social: { title: "Набор для Instagram", desc: "Аватарка, обложки актуального, шаблоны для новинок и акций." },
    extras: [
      { id: "stickers", title: "Стикеры и бирки", desc: "Наклейки на упаковку, бирки с составом и датой.", price: 80 },
      { id: "box", title: "Дизайн коробки или пакета", desc: "Макет одной упаковки под печать с вашим подрядчиком.", price: 150 },
    ],
  },
  {
    id: "expert",
    label: "Эксперты и коучи",
    subtitle: "Визуальная система для личного бренда эксперта",
    task: {
      title: "Бренд эксперта",
      now: {
        title: "Есть экспертиза",
        text: "Знаний много, но визуально блог не отличить от десятков похожих.",
      },
      need: {
        title: "Личный бренд, которому доверяют",
        text: "Система, которая говорит о вашем уровне раньше, чем вы начали говорить.",
      },
    },
    touchpoints: [
      "Instagram и карусели",
      "Презентации для вебинаров",
      "Обложки курсов и гайдов",
      "Telegram-канал и рассылки",
    ],
    goal: "Чтобы клиент доверял вам ещё до первой консультации.",
    presentation: { title: "Шаблон презентации", desc: "Мастер-шаблон на 6–8 слайдов для вебинаров и консультаций." },
    social: { title: "Набор для Instagram", desc: "Аватарка, обложки актуального, шаблоны каруселей и цитат." },
    extras: [
      { id: "carousels", title: "Шаблоны каруселей", desc: "5 дополнительных шаблонов для экспертных постов.", price: 80 },
      { id: "cover", title: "Обложка курса или гайда", desc: "Обложка лид-магнита и шаблон внутренних страниц.", price: 100 },
    ],
  },
  {
    id: "shop",
    label: "Магазины и handmade",
    subtitle: "Визуальная система для онлайн-магазина или handmade-бренда",
    task: {
      title: "Бренд для магазина",
      now: {
        title: "Есть товар",
        text: "Продажи идут, но витрина и упаковка собраны из разных стилей.",
      },
      need: {
        title: "Бренд, который запоминают",
        text: "Единый стиль карточек, упаковки и соцсетей, к которому возвращаются за вторым заказом.",
      },
    },
    touchpoints: [
      "Карточки товаров",
      "Упаковка и вкладыши",
      "Instagram и маркетплейсы",
      "Открытка-благодарность",
    ],
    goal: "Чтобы покупатель вернулся за вторым заказом, потому что запомнил вас.",
    presentation: { title: "Шаблон карточки товара", desc: "Шаблон карточки для сайта и маркетплейса в 2 форматах." },
    social: { title: "Набор для Instagram", desc: "Аватарка, обложки актуального, шаблоны для новинок и отзывов." },
    extras: [
      { id: "insert", title: "Стикеры и вкладыш в посылку", desc: "Наклейка на упаковку и открытка-благодарность.", price: 80 },
      { id: "marketplace", title: "Шаблоны для маркетплейса", desc: "5 инфографик-шаблонов под Etsy, Ozon или WB.", price: 120 },
    ],
  },
];

/** Core deliverables. Prices match the base offer ($1000 in total). */
export function coreItems(n: Niche): Item[] {
  return [
    { id: "brief", title: "Бриф и мудборд", desc: "Интервью о бизнесе и два визуальных направления на выбор.", price: 150, required: true, base: true },
    { id: "logo", title: "Логотип и монограмма", desc: "Основной знак и монограмма для аватарки, светлая и тёмная версии.", price: 300, base: true },
    { id: "palette", title: "Палитра и шрифты", desc: "3–4 цвета и 2 шрифта, удобные для работы в Canva.", price: 50, base: true },
    { id: "social", title: n.social.title, desc: n.social.desc, price: 250, base: true },
    { id: "presentation", title: n.presentation.title, desc: n.presentation.desc, price: 150, base: true },
    { id: "guide", title: "Мини-гайд", desc: "3–5 страниц правил, чтобы стиль оставался цельным.", price: 50, base: true },
  ];
}

/** Add-ons available in every niche. */
export const commonExtras: Item[] = [
  { id: "posts", title: "Дополнительные шаблоны постов", desc: "Ещё 5 шаблонов для постов и сторис в Canva.", price: 80 },
  { id: "motion", title: "Анимация логотипа", desc: "Короткая анимация знака для сторис, рилс и заставок.", price: 120 },
  { id: "brandbook", title: "Расширенный брендбук", desc: "12–15 страниц вместо мини-гайда: правила, примеры, ошибки.", price: 150 },
];

export const contactEmail = "anna.yamshanova@outlook.de";
