import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://kosnil.github.io",
  integrations: [sitemap()]
});
