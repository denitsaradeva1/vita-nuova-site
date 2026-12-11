// ─────────────────────────────────────────────────────────────
// New-build catalogue ("Ново строителство"). Buildings are added in the
// Sanity admin panel (type "Каталог"); without Sanity, the sample
// buildings below are shown. Each gets a page at /catalog/<slug>.
// ─────────────────────────────────────────────────────────────
import { tr, locale, type Lang, type Tr } from "../i18n";
import { SANITY_ID, sanityQuery, sanityImage } from "./sanity";
import type { City } from "./properties";

export type Stage = "planned" | "construction" | "act14" | "act15" | "act16";
export type UnitType = "studio" | "one" | "two" | "three" | "maisonette" | "penthouse" | "shop" | "parking";
export type UnitStatus = "available" | "reserved" | "sold";

export interface Unit {
  name: string;
  type: UnitType;
  floor?: number;
  area: number;
  price?: number; // EUR; missing = on request
  status: UnitStatus;
}

export interface Building {
  slug: string;
  title: Tr;
  description: Tr;
  stage: Stage;
  completion?: string;
  developer?: string;
  priceFromM2?: number;
  featured: boolean;
  floors?: number;
  unitsTotal?: number;
  apartmentTypes: UnitType[];
  features: Tr[];
  units: Unit[];
  city: City;
  neighborhood: Tr;
  lat: number;
  lng: number;
  images: string[];
  brochure?: string;
  createdAt: string;
}

export const stageLabel: Record<Stage, Tr> = {
  planned: tr("Off-plan", "В проект"),
  construction: tr("Under construction", "В строеж"),
  act14: tr("Act 14 (shell complete)", "Акт 14 (груб строеж)"),
  act15: tr("Act 15", "Акт 15"),
  act16: tr("Completed (Act 16)", "Завършена (Акт 16)"),
};

export const unitTypeLabel: Record<UnitType, Tr> = {
  studio: tr("Studio", "Студио"),
  one: tr("1-bedroom", "Двустаен"),
  two: tr("2-bedroom", "Тристаен"),
  three: tr("3-bedroom", "Четиристаен"),
  maisonette: tr("Maisonette", "Мезонет"),
  penthouse: tr("Penthouse", "Пентхаус"),
  shop: tr("Shop / office", "Магазин / офис"),
  parking: tr("Garage / parking", "Гараж / паркомясто"),
};

export const unitStatusLabel: Record<UnitStatus, Tr> = {
  available: tr("Available", "Свободен"),
  reserved: tr("Reserved", "Резервиран"),
  sold: tr("Sold", "Продаден"),
};

const img = (seed: string, n = 4) =>
  Array.from({ length: n }, (_, i) => `https://picsum.photos/seed/${seed}-${i}/1200/800`);

const sampleBuildings: Building[] = [
  {
    slug: "residence-lozenets-park",
    title: tr("Lozenets Park Residence", "Резиденция „Лозенец Парк“"),
    description: tr(
      "Sample building. A boutique residential building with 24 apartments on a quiet street next to South Park. Brick walls, underground parking, a landscaped courtyard and an energy class A rating.",
      "Примерна сграда. Бутикова жилищна сграда с 24 апартамента на тиха улица до Южния парк. Тухлени стени, подземен паркинг, озеленен двор и енергиен клас А."
    ),
    stage: "act14",
    completion: "Q4 2027",
    developer: "Sample Developer Ltd.",
    priceFromM2: 2350,
    featured: true,
    floors: 7,
    unitsTotal: 24,
    apartmentTypes: ["one", "two", "penthouse", "parking"],
    features: [
      tr("Underground parking", "Подземен паркинг"),
      tr("Energy class A", "Енергиен клас А"),
      tr("Video intercom", "Видеодомофон"),
      tr("Landscaped courtyard", "Озеленен двор"),
    ],
    units: [
      { name: "A3", type: "one", floor: 1, area: 68, price: 159000, status: "sold" },
      { name: "A7", type: "two", floor: 2, area: 104, price: 244000, status: "available" },
      { name: "A12", type: "two", floor: 4, area: 109, price: 258000, status: "reserved" },
      { name: "A15", type: "one", floor: 5, area: 71, price: 172000, status: "available" },
      { name: "A24", type: "penthouse", floor: 7, area: 168, status: "available" },
    ],
    city: "Sofia",
    neighborhood: tr("Lozenets", "Лозенец"),
    lat: 42.6738,
    lng: 23.3247,
    images: img("vn-build-lozenets"),
    createdAt: "2026-11-20",
  },
  {
    slug: "vitosha-gardens-complex",
    title: tr("Vitosha Gardens", "Комплекс „Витоша Гардънс“"),
    description: tr(
      "Sample building. A gated complex of three buildings at the foot of Vitosha, with a children's playground, gym and 24/7 security.",
      "Примерна сграда. Затворен комплекс от три сгради в подножието на Витоша, с детска площадка, фитнес и денонощна охрана."
    ),
    stage: "planned",
    completion: "2028",
    priceFromM2: 1890,
    featured: false,
    floors: 6,
    unitsTotal: 96,
    apartmentTypes: ["studio", "one", "two", "three"],
    features: [tr("Gated complex", "Затворен комплекс"), tr("24/7 security", "Денонощна охрана"), tr("Gym", "Фитнес")],
    units: [],
    city: "Sofia",
    neighborhood: tr("Manastirski Livadi", "Манастирски ливади"),
    lat: 42.6625,
    lng: 23.2905,
    images: img("vn-build-vitosha"),
    createdAt: "2026-11-05",
  },
];

// ── Buildings from the Sanity admin panel (see sanity.ts) ────
const BUILDING_QUERY = `*[_type == "building" && defined(slug.current) && !(_id in path("drafts.**"))] | order(_createdAt desc) {
  "slug": slug.current, title, description, stage, completion, developer, priceFromM2, featured,
  floors, unitsTotal, apartmentTypes, features, units[]{name, type, floor, area, price, status},
  city, neighborhood, lat, lng, "images": images[].asset->url, "brochure": brochure.asset->url,
  "createdAt": _createdAt
}`;

async function loadFromSanity(): Promise<Building[]> {
  const result = await sanityQuery<any[]>(BUILDING_QUERY);
  return result.map((d) => ({
    slug: d.slug,
    title: d.title,
    description: d.description,
    stage: d.stage ?? "construction",
    completion: d.completion ?? undefined,
    developer: d.developer ?? undefined,
    priceFromM2: d.priceFromM2 ?? undefined,
    featured: !!d.featured,
    floors: d.floors ?? undefined,
    unitsTotal: d.unitsTotal ?? undefined,
    apartmentTypes: d.apartmentTypes ?? [],
    features: d.features ?? [],
    units: (d.units ?? []).map((u: any) => ({ ...u, price: u.price ?? undefined, floor: u.floor ?? undefined, status: u.status ?? "available" })),
    city: d.city,
    neighborhood: d.neighborhood,
    lat: d.lat,
    lng: d.lng,
    images: (d.images ?? []).map((u: string) => sanityImage(u)),
    brochure: d.brochure ?? undefined,
    createdAt: d.createdAt.slice(0, 10),
  }));
}

const loaded: Building[] = SANITY_ID ? await loadFromSanity() : sampleBuildings;

/** Featured first, then newest */
export const buildings = [...loaded].sort((a, b) => {
  if (a.featured !== b.featured) return a.featured ? -1 : 1;
  return b.createdAt.localeCompare(a.createdAt);
});

// ── Helpers ──────────────────────────────────────────────────

/** Types chosen in the panel plus the types of the listed units, in a fixed order */
export function typesOf(b: Building): UnitType[] {
  const set = new Set<UnitType>([...b.apartmentTypes, ...b.units.map((u) => u.type)]);
  return (Object.keys(unitTypeLabel) as UnitType[]).filter((t) => set.has(t));
}

export const availableCount = (b: Building) => b.units.filter((u) => u.status === "available").length;

/** Lowest price among available units, if any have a price */
export function lowestPrice(b: Building) {
  const prices = b.units.filter((u) => u.status === "available" && u.price).map((u) => u.price!);
  return prices.length ? Math.min(...prices) : undefined;
}

export const euro = (n: number, lang: Lang) =>
  new Intl.NumberFormat(locale[lang], { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);

export const buildingCities = [...new Set(buildings.map((b) => b.city))].sort();
