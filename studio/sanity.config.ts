import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./schemaTypes";

export default defineConfig({
  name: "default",
  title: "Vita Nuova — Admin",
  projectId: "29bl53g3",
  dataset: "production",
  plugins: [structureTool()],
  schema: { types: schemaTypes },
});
