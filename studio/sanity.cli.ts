import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: "29bl53g3",
    dataset: "production",
  },
  // The panel will be online at https://vita-nuova.sanity.studio after `npm run deploy`
  studioHost: "vita-nuova",
});
