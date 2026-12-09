import { defineField, defineType } from "sanity";

export const article = defineType({
  name: "article",
  title: "Новина / News",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Заглавие", type: "localeString", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Адрес на страницата (URL)",
      description: "Натиснете „Generate“, за да се създаде от английското заглавие.",
      type: "slug",
      options: { source: "title.en", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "date",
      title: "Дата",
      type: "date",
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (r) => r.required(),
    }),
    defineField({
      name: "category",
      title: "Категория",
      type: "string",
      options: {
        list: [
          { title: "Пазар", value: "market" },
          { title: "Финансиране", value: "financing" },
          { title: "Съвети", value: "advice" },
          { title: "Агенция", value: "agency" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "market",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "image",
      title: "Снимка",
      type: "image",
      options: { hotspot: true },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Кратко резюме",
      description: "1–2 изречения, показват се в списъка с новини.",
      type: "localeText",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "body",
      title: "Текст на статията",
      description: "Оставете празен ред между абзаците.",
      type: "localeText",
      validation: (r) => r.required(),
    }),
  ],
  orderings: [{ title: "Най-нови", name: "newest", by: [{ field: "date", direction: "desc" }] }],
  preview: {
    select: { title: "title.bg", date: "date", media: "image" },
    prepare: ({ title, date, media }) => ({ title, subtitle: date, media }),
  },
});
