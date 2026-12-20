import { defineConfig } from "astro/config";

// Your site lives at https://ya0-sun.github.io (a GitHub user site), so no base path is needed.
export default defineConfig({
  site: "https://ya0-sun.github.io",
  base: process.env.BASE_PATH || "/",
  trailingSlash: "always",
});
