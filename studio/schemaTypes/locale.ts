import { defineType } from "sanity";

// A text in both languages: Bulgarian first, English second
export const localeString = defineType({
  name: "localeString",
  title: "Text (BG / EN)",
  type: "object",
  fields: [
    { name: "bg", title: "Български", type: "string", validation: (r) => r.required() },
    { name: "en", title: "English", type: "string", validation: (r) => r.required() },
  ],
  options: { columns: 2 },
});

export const localeText = defineType({
  name: "localeText",
  title: "Long text (BG / EN)",
  type: "object",
  fields: [
    { name: "bg", title: "Български", type: "text", rows: 6, validation: (r) => r.required() },
    { name: "en", title: "English", type: "text", rows: 6, validation: (r) => r.required() },
  ],
});
