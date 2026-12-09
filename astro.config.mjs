// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

/**
 * In `npm run dev`, listings and news are fetched from Sanity when the data
 * files first load and then kept in memory. This makes every page refresh
 * reload them (and the pages that use them), so changes published in the
 * admin panel show up without restarting. Has no effect on the real build.
 */
function freshSanityInDev() {
  /** @type {import("astro").AstroIntegration} */
  const integration = {
    name: "fresh-sanity-in-dev",
    hooks: {
      "astro:server:setup": ({ server }) => {
        const isDataFile = (/** @type {string | null} */ f) => !!f && /[\\/]src[\\/]data[\\/][^\\/]+\.ts$/.test(f);
        server.middlewares.use((req, _res, next) => {
          if (req.headers.accept?.includes("text/html")) {
            const seen = new Set();
            const invalidate = (/** @type {any} */ mod) => {
              if (!mod || seen.has(mod)) return;
              seen.add(mod);
              server.moduleGraph.invalidateModule(mod);
              mod.importers.forEach(invalidate);
            };
            for (const mod of server.moduleGraph.idToModuleMap.values()) {
              if (isDataFile(mod.file)) invalidate(mod);
            }
          }
          next();
        });
      },
    },
  };
  return integration;
}

export default defineConfig({
  site: "https://vitanuova.bg",
  integrations: [freshSanityInDev()],
  // The old Financing page now lives under Services
  redirects: {
    "/financing": "/services",
    "/en/financing": "/en/services",
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
