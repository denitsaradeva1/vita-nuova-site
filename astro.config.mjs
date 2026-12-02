// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Change this to the real domain before going live (used for SEO / sitemap)
  site: "https://youragency.bg",
  vite: {
    plugins: [tailwindcss()],
  },
});
