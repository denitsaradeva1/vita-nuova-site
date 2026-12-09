// ─────────────────────────────────────────────────────────────
// Property news. Sample articles: replace with real ones from the client.
// Each article gets its own page at /news/<slug> (Bulgarian) and /en/news/<slug> (English).
// `body` is a list of paragraphs in each language.
// ─────────────────────────────────────────────────────────────
import { tr, locale, type Lang, type Tr } from "../i18n";
import { SANITY_ID, sanityQuery, sanityImage } from "./sanity";

export type Category = "market" | "financing" | "advice" | "agency";

export interface Article {
  slug: string;
  title: Tr;
  excerpt: Tr;
  date: string; // ISO date
  category: Category;
  image: string;
  body: Record<Lang, string[]>;
}

export const categoryLabel: Record<Category, Tr> = {
  market: tr("Market", "Пазар"),
  financing: tr("Financing", "Финансиране"),
  advice: tr("Advice", "Съвети"),
  agency: tr("Agency", "Агенция"),
};

const sampleArticles: Article[] = [
  {
    slug: "sofia-property-market-overview",
    title: tr(
      "Sofia property market: what buyers should know this season",
      "Пазарът на имоти в София: какво трябва да знаят купувачите този сезон"
    ),
    excerpt: tr(
      "Prices, demand and the neighbourhoods drawing the most interest right now. A short overview from our sales team.",
      "Цени, търсене и кварталите, които привличат най-голям интерес в момента. Кратък преглед от нашия екип по продажби."
    ),
    date: "2026-11-25",
    category: "market",
    image: "https://picsum.photos/seed/vn-news-market/1200/700",
    body: {
      en: [
        "Sample article. Replace this text with the agency's own commentary on the market: recent price movements, which districts are in demand, and what that means for buyers and sellers.",
        "Short, practical articles written by the team build trust and help the site show up in Google searches for Sofia property.",
      ],
      bg: [
        "Примерна статия. Заменете този текст с коментар на агенцията за пазара: последните промени в цените, кои квартали са търсени и какво означава това за купувачите и продавачите.",
        "Кратките практични статии, написани от екипа, създават доверие и помагат сайтът да се показва в Google при търсене на имоти в София.",
      ],
    },
  },
  {
    slug: "how-to-get-a-mortgage-in-bulgaria",
    title: tr("Getting a mortgage in Bulgaria: step by step", "Ипотечен кредит в България: стъпка по стъпка"),
    excerpt: tr(
      "From pre-approval to signing at the notary: the documents you need and how long each stage takes.",
      "От предварителното одобрение до подписването при нотариуса: нужните документи и колко време отнема всеки етап."
    ),
    date: "2026-11-12",
    category: "financing",
    image: "https://picsum.photos/seed/vn-news-mortgage/1200/700",
    body: {
      en: [
        "Sample article. Explain the steps of getting a home loan: checking eligibility, collecting documents, valuation of the property, bank approval and signing the deed.",
        "Link readers to the Services page so they can get in touch for help with their own loan.",
      ],
      bg: [
        "Примерна статия. Обяснете стъпките при теглене на жилищен кредит: проверка на възможностите, събиране на документи, оценка на имота, одобрение от банката и подписване на нотариалния акт.",
        "Насочете читателите към страницата „Услуги“, за да се свържат с нас за помощ с техния кредит.",
      ],
    },
  },
  {
    slug: "preparing-your-home-for-sale",
    title: tr(
      "Five things to do before you put your home on the market",
      "Пет неща, които да направите, преди да обявите жилището си за продажба"
    ),
    excerpt: tr(
      "Small changes that help a property sell faster and closer to the asking price.",
      "Малки промени, които помагат имотът да се продаде по-бързо и по-близо до желаната цена."
    ),
    date: "2026-10-30",
    category: "advice",
    image: "https://picsum.photos/seed/vn-news-sell/1200/700",
    body: {
      en: [
        "Sample article. Give sellers practical tips: decluttering, small repairs, good photos, having documents ready and setting a realistic price.",
      ],
      bg: [
        "Примерна статия. Дайте практични съвети на продавачите: разчистване, дребни ремонти, хубави снимки, готови документи и реалистична цена.",
      ],
    },
  },
];

// ── Articles from the Sanity admin panel (see sanity.ts) ─────
const ARTICLE_QUERY = `*[_type == "article" && defined(slug.current) && !(_id in path("drafts.**"))] {
  "slug": slug.current, title, excerpt, date, category, "image": image.asset->url, body
}`;

/** Text typed in the panel → paragraphs (split on empty lines) */
const paragraphs = (text = "") => text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

async function loadFromSanity(): Promise<Article[]> {
  const result = await sanityQuery<any[]>(ARTICLE_QUERY);
  return result.map((d) => ({
    slug: d.slug,
    title: d.title,
    excerpt: d.excerpt,
    date: d.date,
    category: d.category,
    image: d.image ? sanityImage(d.image, 1200) : "",
    body: { en: paragraphs(d.body?.en), bg: paragraphs(d.body?.bg) },
  }));
}

export const articles: Article[] = SANITY_ID ? await loadFromSanity() : sampleArticles;

export const sortedArticles = [...articles].sort((a, b) => b.date.localeCompare(a.date));

export const formatDate = (iso: string, lang: Lang) =>
  new Date(iso).toLocaleDateString(locale[lang], { day: "numeric", month: "long", year: "numeric" });
