import { defineField, defineType } from "sanity";

// Keep these in sync with cityLabel in src/data/properties.ts
const CITIES = [
  { title: "София", value: "Sofia" },
  { title: "Пловдив", value: "Plovdiv" },
  { title: "Варна", value: "Varna" },
  { title: "Банско", value: "Bansko" },
  { title: "Бургас", value: "Burgas" },
];

export const property = defineType({
  name: "property",
  title: "Имот / Property",
  type: "document",
  groups: [
    { name: "main", title: "Основно", default: true },
    { name: "details", title: "Детайли" },
    { name: "location", title: "Локация" },
    { name: "photos", title: "Снимки" },
  ],
  fields: [
    defineField({ name: "title", title: "Заглавие", type: "localeString", group: "main", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Адрес на страницата (URL)",
      description: "Натиснете „Generate“, за да се създаде от английското заглавие.",
      type: "slug",
      group: "main",
      options: { source: "title.en", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "status",
      title: "Статус",
      type: "string",
      group: "main",
      options: {
        list: [
          { title: "Активен", value: "active" },
          { title: "Продаден", value: "sold" },
          { title: "Отдаден под наем", value: "rented" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "active",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "deal",
      title: "Сделка",
      type: "string",
      group: "main",
      options: { list: [{ title: "Продажба", value: "sale" }, { title: "Наем", value: "rent" }], layout: "radio", direction: "horizontal" },
      initialValue: "sale",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "type",
      title: "Вид имот",
      type: "string",
      group: "main",
      options: {
        list: [
          { title: "Апартамент", value: "apartment" },
          { title: "Къща", value: "house" },
          { title: "Офис", value: "office" },
          { title: "Парцел", value: "land" },
        ],
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "price",
      title: "Цена (EUR)",
      description: "При наем – цена на месец.",
      type: "number",
      group: "main",
      validation: (r) => r.required().positive(),
    }),
    defineField({ name: "featured", title: "Препоръчан (показва се на началната страница)", type: "boolean", group: "main", initialValue: false }),
    defineField({ name: "description", title: "Описание", type: "localeText", group: "main", validation: (r) => r.required() }),

    defineField({ name: "area", title: "Площ (м²)", type: "number", group: "details", validation: (r) => r.required().positive() }),
    defineField({ name: "rooms", title: "Брой стаи", description: "0 за парцел.", type: "number", group: "details", initialValue: 2, validation: (r) => r.required().min(0) }),
    defineField({ name: "bathrooms", title: "Бани", type: "number", group: "details" }),
    defineField({ name: "floor", title: "Етаж", type: "number", group: "details" }),
    defineField({ name: "totalFloors", title: "Общо етажи в сградата", type: "number", group: "details" }),
    defineField({ name: "yearBuilt", title: "Година на строеж", type: "number", group: "details" }),
    defineField({
      name: "features",
      title: "Особености",
      description: "Напр. Паркомясто / Parking space",
      type: "array",
      group: "details",
      of: [{ type: "localeString" }],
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
      description: "В Google Maps: десен клик върху имота → първото число, напр. 42.6757",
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
      title: "Снимки",
      description: "Първата снимка е корицата. Плъзнете, за да смените реда.",
      type: "array",
      group: "photos",
      of: [{ type: "image", options: { hotspot: true } }],
      options: { layout: "grid" },
      validation: (r) => r.required().min(1),
    }),
  ],
  orderings: [{ title: "Най-нови", name: "newest", by: [{ field: "_createdAt", direction: "desc" }] }],
  preview: {
    select: { title: "title.bg", city: "city", price: "price", status: "status", media: "images.0" },
    prepare: ({ title, city, price, status, media }) => ({
      title,
      subtitle: [city, price ? `€${price.toLocaleString("bg-BG")}` : "", status !== "active" ? `(${status === "sold" ? "продаден" : "отдаден"})` : ""]
        .filter(Boolean)
        .join(" · "),
      media,
    }),
  },
});
