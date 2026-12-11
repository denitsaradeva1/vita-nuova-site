import { defineArrayMember, defineField, defineType } from "sanity";

// Keep these lists in sync with src/data/buildings.ts (and CITIES with src/data/properties.ts)
const CITIES = [
  { title: "София", value: "Sofia" },
  { title: "Пловдив", value: "Plovdiv" },
  { title: "Варна", value: "Varna" },
  { title: "Банско", value: "Bansko" },
  { title: "Бургас", value: "Burgas" },
];

const STAGES = [
  { title: "В проект (зелено)", value: "planned" },
  { title: "В строеж", value: "construction" },
  { title: "Акт 14 (груб строеж)", value: "act14" },
  { title: "Акт 15", value: "act15" },
  { title: "Акт 16 (завършена)", value: "act16" },
];

const UNIT_TYPES = [
  { title: "Студио", value: "studio" },
  { title: "Двустаен", value: "one" },
  { title: "Тристаен", value: "two" },
  { title: "Четиристаен", value: "three" },
  { title: "Мезонет", value: "maisonette" },
  { title: "Пентхаус", value: "penthouse" },
  { title: "Магазин / офис", value: "shop" },
  { title: "Гараж / паркомясто", value: "parking" },
];

const UNIT_STATUS = [
  { title: "Свободен", value: "available" },
  { title: "Резервиран", value: "reserved" },
  { title: "Продаден", value: "sold" },
];

export const building = defineType({
  name: "building",
  title: "Каталог / Catalogue",
  type: "document",
  groups: [
    { name: "main", title: "Основно", default: true },
    { name: "details", title: "Детайли" },
    { name: "units", title: "Апартаменти" },
    { name: "location", title: "Локация" },
    { name: "photos", title: "Снимки и брошура" },
  ],
  fields: [
    defineField({ name: "title", title: "Име на сградата / комплекса", type: "localeString", group: "main", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Адрес на страницата (URL)",
      description: "Натиснете „Generate“, за да се създаде от английското име.",
      type: "slug",
      group: "main",
      options: { source: "title.en", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "stage",
      title: "Етап на строителство",
      type: "string",
      group: "main",
      options: { list: STAGES, layout: "radio" },
      initialValue: "construction",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "completion",
      title: "Срок за завършване",
      description: "Напр. „Q4 2027“ или „12.2027“. Оставете празно, ако сградата е завършена.",
      type: "string",
      group: "main",
    }),
    defineField({ name: "developer", title: "Строител / инвеститор", type: "string", group: "main" }),
    defineField({
      name: "priceFromM2",
      title: "Цена от (EUR на м²)",
      description: "Най-ниската цена на квадратен метър. Може да остане празно.",
      type: "number",
      group: "main",
      validation: (r) => r.positive(),
    }),
    defineField({ name: "featured", title: "Препоръчана (показва се първа в каталога)", type: "boolean", group: "main", initialValue: false }),
    defineField({ name: "description", title: "Описание", type: "localeText", group: "main", validation: (r) => r.required() }),

    defineField({ name: "floors", title: "Брой етажи", type: "number", group: "details" }),
    defineField({ name: "unitsTotal", title: "Общ брой апартаменти", type: "number", group: "details" }),
    defineField({
      name: "apartmentTypes",
      title: "Видове жилища в сградата",
      description: "Ако попълните таблицата с апартаменти, видовете се добавят автоматично.",
      type: "array",
      group: "details",
      of: [{ type: "string" }],
      options: { list: UNIT_TYPES, layout: "grid" },
    }),
    defineField({
      name: "features",
      title: "Особености",
      description: "Напр. Подземен паркинг / Underground parking",
      type: "array",
      group: "details",
      of: [{ type: "localeString" }],
    }),

    defineField({
      name: "units",
      title: "Апартаменти",
      description: "По желание: списък с жилищата и дали са свободни. Показва се като таблица на страницата на сградата.",
      type: "array",
      group: "units",
      of: [
        defineArrayMember({
          type: "object",
          name: "unit",
          fields: [
            defineField({ name: "name", title: "Номер", description: "Напр. А12", type: "string", validation: (r) => r.required() }),
            defineField({ name: "type", title: "Вид", type: "string", options: { list: UNIT_TYPES }, validation: (r) => r.required() }),
            defineField({ name: "floor", title: "Етаж", type: "number" }),
            defineField({ name: "area", title: "Площ (м²)", type: "number", validation: (r) => r.required().positive() }),
            defineField({ name: "price", title: "Цена (EUR)", description: "Празно = „по запитване“.", type: "number" }),
            defineField({
              name: "status",
              title: "Статус",
              type: "string",
              options: { list: UNIT_STATUS, layout: "radio", direction: "horizontal" },
              initialValue: "available",
              validation: (r) => r.required(),
            }),
          ],
          preview: {
            select: { name: "name", type: "type", area: "area", price: "price", status: "status" },
            prepare: ({ name, type, area, price, status }) => ({
              title: `${name} · ${UNIT_TYPES.find((t) => t.value === type)?.title ?? ""}`,
              subtitle: [area ? `${area} м²` : "", price ? `€${price.toLocaleString("bg-BG")}` : "", UNIT_STATUS.find((s) => s.value === status)?.title]
                .filter(Boolean)
                .join(" · "),
            }),
          },
        }),
      ],
    }),

    defineField({
      name: "city",
      title: "Град",
      type: "string",
      group: "location",
      options: { list: CITIES },
      initialValue: "Sofia",
      validation: (r) => r.required(),
    }),
    defineField({ name: "neighborhood", title: "Квартал", type: "localeString", group: "location", validation: (r) => r.required() }),
    defineField({
      name: "lat",
      title: "Географска ширина (lat)",
      description: "В Google Maps: десен клик върху мястото → първото число, напр. 42.6757",
      type: "number",
      group: "location",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "lng",
      title: "Географска дължина (lng)",
      description: "Второто число, напр. 23.3222",
      type: "number",
      group: "location",
      validation: (r) => r.required(),
    }),

    defineField({
      name: "images",
      title: "Снимки / визуализации",
      description: "Първата снимка е корицата. Плъзнете, за да смените реда.",
      type: "array",
      group: "photos",
      of: [{ type: "image", options: { hotspot: true } }],
      options: { layout: "grid" },
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: "brochure",
      title: "Брошура / разпределения (PDF)",
      description: "По желание. Показва се бутон „Изтеглете брошурата“.",
      type: "file",
      group: "photos",
      options: { accept: "application/pdf" },
    }),
  ],
  orderings: [{ title: "Най-нови", name: "newest", by: [{ field: "_createdAt", direction: "desc" }] }],
  preview: {
    select: { title: "title.bg", city: "city", stage: "stage", media: "images.0" },
    prepare: ({ title, city, stage, media }) => ({
      title,
      subtitle: [CITIES.find((c) => c.value === city)?.title, STAGES.find((s) => s.value === stage)?.title].filter(Boolean).join(" · "),
      media,
    }),
  },
});
