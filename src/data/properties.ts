// ─────────────────────────────────────────────────────────────
// Sample listings. Later this file is replaced by data fetched
// from Sanity — the Property shape below becomes the Sanity schema.
// Text fields have both languages: tr("English", "Български").
// ─────────────────────────────────────────────────────────────
import { tr, locale, ui, type Lang, type Tr } from "../i18n";
import { SANITY_ID, sanityQuery, sanityImage } from "./sanity";

export type DealType = "sale" | "rent";
export type PropertyType = "apartment" | "house" | "office" | "land";
export type Status = "active" | "sold" | "rented";

export interface Property {
  slug: string;
  title: Tr;
  description: Tr;
  deal: DealType;
  type: PropertyType;
  price: number; // EUR (per month for rentals)
  area: number; // m²
  rooms: number; // 0 for land
  bathrooms?: number;
  floor?: [number, number]; // [floor, total floors]
  yearBuilt?: number;
  city: City;
  neighborhood: Tr;
  lat: number;
  lng: number;
  features: Tr[];
  images: string[];
  featured: boolean;
  status: Status;
  createdAt: string; // ISO date
}

export const cityLabel = {
  Sofia: tr("Sofia", "София"),
  Plovdiv: tr("Plovdiv", "Пловдив"),
  Varna: tr("Varna", "Варна"),
  Bansko: tr("Bansko", "Банско"),
  Burgas: tr("Burgas", "Бургас"),
} satisfies Record<string, Tr>;
export type City = keyof typeof cityLabel;

// Placeholder photos — replace with real property photos
const img = (seed: string, n = 4) =>
  Array.from({ length: n }, (_, i) => `https://picsum.photos/seed/${seed}-${i}/1200/800`);

const sampleProperties: Property[] = [
  {
    slug: "2-bedroom-apartment-lozenets-sofia",
    title: tr("Bright 2-bedroom apartment with Vitosha view", "Светъл тристаен апартамент с гледка към Витоша"),
    description: tr(
      "A fully renovated three-room apartment in a quiet street in Lozenets, five minutes' walk from South Park. Open-plan living room and kitchen, two bedrooms, a large south-facing terrace with a view of Vitosha mountain, and an underground parking space included in the price.",
      "Изцяло ремонтиран тристаен апартамент на тиха улица в Лозенец, на пет минути пеша от Южния парк. Обединен хол с кухня, две спални, голяма южна тераса с гледка към Витоша и подземно паркомясто, включено в цената."
    ),
    deal: "sale",
    type: "apartment",
    price: 289000,
    area: 104,
    rooms: 3,
    bathrooms: 2,
    floor: [5, 7],
    yearBuilt: 2019,
    city: "Sofia",
    neighborhood: tr("Lozenets", "Лозенец"),
    lat: 42.6757,
    lng: 23.3222,
    features: [
      tr("Parking space", "Паркомясто"),
      tr("Terrace", "Тераса"),
      tr("Elevator", "Асансьор"),
      tr("Air conditioning", "Климатик"),
      tr("Furnished kitchen", "Обзаведена кухня"),
    ],
    images: img("lozenets"),
    featured: true,
    status: "active",
    createdAt: "2026-11-10",
  },
  {
    slug: "studio-for-rent-center-sofia",
    title: tr("Modern studio near NDK", "Модерно студио до НДК"),
    description: tr(
      "Stylish, fully furnished studio steps away from the National Palace of Culture and Vitosha Boulevard. Ideal for a young professional. Utilities are not included; one month deposit.",
      "Стилно, напълно обзаведено студио на крачка от НДК и бул. „Витоша“. Подходящо за млад професионалист. Сметките не са включени; депозит в размер на един наем."
    ),
    deal: "rent",
    type: "apartment",
    price: 650,
    area: 42,
    rooms: 1,
    bathrooms: 1,
    floor: [3, 6],
    yearBuilt: 2008,
    city: "Sofia",
    neighborhood: tr("Center", "Център"),
    lat: 42.6849,
    lng: 23.3189,
    features: [
      tr("Furnished", "Обзаведено"),
      tr("Elevator", "Асансьор"),
      tr("Air conditioning", "Климатик"),
      tr("Near metro", "Близо до метро"),
    ],
    images: img("ndk"),
    featured: true,
    status: "active",
    createdAt: "2026-11-14",
  },
  {
    slug: "house-with-garden-boyana-sofia",
    title: tr("Family house with garden in Boyana", "Семейна къща с двор в Бояна"),
    description: tr(
      "Detached two-storey house on a 700 m² landscaped plot at the foot of Vitosha. Four bedrooms, fireplace, double garage and a covered barbecue area. Excellent schools nearby.",
      "Самостоятелна двуетажна къща върху 700 м² озеленен парцел в подножието на Витоша. Четири спални, камина, двоен гараж и покрито барбекю. В близост до отлични училища."
    ),
    deal: "sale",
    type: "house",
    price: 640000,
    area: 260,
    rooms: 5,
    bathrooms: 3,
    yearBuilt: 2014,
    city: "Sofia",
    neighborhood: tr("Boyana", "Бояна"),
    lat: 42.6467,
    lng: 23.2683,
    features: [
      tr("Garden", "Двор"),
      tr("Garage", "Гараж"),
      tr("Fireplace", "Камина"),
      tr("Mountain view", "Гледка към планината"),
      tr("Underfloor heating", "Подово отопление"),
    ],
    images: img("boyana"),
    featured: true,
    status: "active",
    createdAt: "2026-11-02",
  },
  {
    slug: "apartment-kapana-plovdiv",
    title: tr("Character apartment in Kapana", "Апартамент с характер в Капана"),
    description: tr(
      "Charming one-bedroom apartment in Plovdiv's creative district, Kapana. High ceilings, original wooden floors, and cafés and galleries right outside the door.",
      "Очарователен двустаен апартамент в творческия квартал на Пловдив – Капана. Високи тавани, оригинални дървени подове, а кафенета и галерии има точно пред вратата."
    ),
    deal: "sale",
    type: "apartment",
    price: 118000,
    area: 68,
    rooms: 2,
    bathrooms: 1,
    floor: [2, 3],
    yearBuilt: 1936,
    city: "Plovdiv",
    neighborhood: tr("Kapana", "Капана"),
    lat: 42.1491,
    lng: 24.7495,
    features: [tr("Renovated", "Ремонтиран"), tr("High ceilings", "Високи тавани"), tr("Historic building", "Историческа сграда")],
    images: img("kapana"),
    featured: false,
    status: "active",
    createdAt: "2026-10-28",
  },
  {
    slug: "sea-view-apartment-varna",
    title: tr("Sea-view apartment near the Sea Garden", "Апартамент с морска гледка до Морската градина"),
    description: tr(
      "Two-bedroom apartment with panoramic sea views, a few minutes from Varna's Sea Garden and the beach. Gated building with security and a shared pool.",
      "Тристаен апартамент с панорамна гледка към морето, на няколко минути от Морската градина и плажа във Варна. Затворен комплекс с охрана и общ басейн."
    ),
    deal: "sale",
    type: "apartment",
    price: 196000,
    area: 92,
    rooms: 3,
    bathrooms: 2,
    floor: [8, 10],
    yearBuilt: 2021,
    city: "Varna",
    neighborhood: tr("Briz", "Бриз"),
    lat: 43.2155,
    lng: 27.9416,
    features: [
      tr("Sea view", "Гледка към морето"),
      tr("Pool", "Басейн"),
      tr("Gated complex", "Затворен комплекс"),
      tr("Parking space", "Паркомясто"),
    ],
    images: img("varna"),
    featured: true,
    status: "active",
    createdAt: "2026-11-06",
  },
  {
    slug: "office-space-business-park-sofia",
    title: tr("Office space in Business Park Sofia", "Офис в Бизнес Парк София"),
    description: tr(
      "Open-plan office of 180 m² with two meeting rooms and a kitchenette, in a class-A building in Mladost. Reception, 24/7 security and parking available.",
      "Офис с отворен план от 180 м² с две заседателни зали и кухненски бокс, в сграда клас А в Младост. Рецепция, денонощна охрана и паркинг."
    ),
    deal: "rent",
    type: "office",
    price: 2700,
    area: 180,
    rooms: 4,
    bathrooms: 2,
    floor: [6, 9],
    yearBuilt: 2017,
    city: "Sofia",
    neighborhood: tr("Mladost", "Младост"),
    lat: 42.6252,
    lng: 23.3733,
    features: [
      tr("24/7 security", "Денонощна охрана"),
      tr("Parking", "Паркинг"),
      tr("Reception", "Рецепция"),
      tr("Air conditioning", "Климатик"),
    ],
    images: img("office"),
    featured: false,
    status: "active",
    createdAt: "2026-10-20",
  },
  {
    slug: "chalet-apartment-bansko",
    title: tr("Ski apartment close to the gondola", "Ски апартамент до кабинковия лифт"),
    description: tr(
      "Cosy one-bedroom apartment in a complex with spa and indoor pool, a short walk from the Bansko gondola. Great as a holiday home or rental investment.",
      "Уютен двустаен апартамент в комплекс със СПА и закрит басейн, на кратка разходка от кабинковия лифт в Банско. Чудесен като ваканционен дом или инвестиция за отдаване под наем."
    ),
    deal: "sale",
    type: "apartment",
    price: 64000,
    area: 58,
    rooms: 2,
    bathrooms: 1,
    floor: [1, 4],
    yearBuilt: 2008,
    city: "Bansko",
    neighborhood: tr("Gondola area", "Района на кабинката"),
    lat: 41.8275,
    lng: 23.4877,
    features: [tr("Spa", "СПА"), tr("Indoor pool", "Закрит басейн"), tr("Ski storage", "Ски гардероб"), tr("Furnished", "Обзаведен")],
    images: img("bansko"),
    featured: false,
    status: "sold",
    createdAt: "2026-09-15",
  },
  {
    slug: "regulated-plot-burgas",
    title: tr("Regulated building plot near Burgas", "Урегулиран парцел край Бургас"),
    description: tr(
      "1,200 m² regulated plot with water and electricity at the boundary, 10 minutes from Burgas city center. Suitable for a family house.",
      "Урегулиран парцел от 1200 м² с вода и ток до границата, на 10 минути от центъра на Бургас. Подходящ за еднофамилна къща."
    ),
    deal: "sale",
    type: "land",
    price: 72000,
    area: 1200,
    rooms: 0,
    city: "Burgas",
    neighborhood: tr("Vetren", "Ветрен"),
    lat: 42.5615,
    lng: 27.4237,
    features: [tr("Regulated", "Урегулиран"), tr("Water", "Вода"), tr("Electricity", "Ток"), tr("Road access", "Път до имота")],
    images: img("burgas", 3),
    featured: false,
    status: "active",
    createdAt: "2026-10-05",
  },
];

// ── Listings from the Sanity admin panel (see sanity.ts) ─────
const PROPERTY_QUERY = `*[_type == "property" && defined(slug.current) && !(_id in path("drafts.**"))] | order(_createdAt desc) {
  "slug": slug.current, title, description, deal, type, price, area, rooms, bathrooms,
  floor, totalFloors, yearBuilt, city, neighborhood, lat, lng, features,
  "images": images[].asset->url, featured, status, "createdAt": _createdAt
}`;

async function loadFromSanity(): Promise<Property[]> {
  const result = await sanityQuery<any[]>(PROPERTY_QUERY);
  return result.map((d) => ({
    slug: d.slug,
    title: d.title,
    description: d.description,
    deal: d.deal,
    type: d.type,
    price: d.price,
    area: d.area,
    rooms: d.rooms ?? 0,
    bathrooms: d.bathrooms ?? undefined,
    floor: d.floor != null && d.totalFloors != null ? [d.floor, d.totalFloors] : undefined,
    yearBuilt: d.yearBuilt ?? undefined,
    city: d.city,
    neighborhood: d.neighborhood,
    lat: d.lat,
    lng: d.lng,
    features: d.features ?? [],
    images: (d.images ?? []).map((u: string) => sanityImage(u)),
    featured: !!d.featured,
    status: d.status ?? "active",
    createdAt: d.createdAt.slice(0, 10),
  }));
}

export const properties: Property[] = SANITY_ID ? await loadFromSanity() : sampleProperties;

// ── Helpers ──────────────────────────────────────────────────

export const typeLabel: Record<PropertyType, Tr> = {
  apartment: tr("Apartment", "Апартамент"),
  house: tr("House", "Къща"),
  office: tr("Office", "Офис"),
  land: tr("Land", "Парцел"),
};

export const dealLabel: Record<DealType, Tr> = {
  sale: tr("For sale", "Продажба"),
  rent: tr("For rent", "Под наем"),
};

export const statusLabel: Record<Status, Tr> = {
  active: tr("Active", "Активна"),
  sold: tr("Sold", "Продаден"),
  rented: tr("Rented", "Отдаден"),
};

const eur = (lang: Lang) =>
  new Intl.NumberFormat(locale[lang], { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

export function formatPrice(p: Pick<Property, "price" | "deal">, lang: Lang) {
  const s = eur(lang).format(p.price);
  return p.deal === "rent" ? `${s} ${ui[lang]["price.month"]}` : s;
}

export function pricePerM2(p: Property, lang: Lang) {
  return p.deal === "sale" && p.area ? eur(lang).format(Math.round(p.price / p.area)) : null;
}

export const formatNumber = (n: number, lang: Lang) => n.toLocaleString(locale[lang]);

export const cities = [...new Set(properties.map((p) => p.city))].sort();
