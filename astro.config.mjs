import { defineConfig } from "astro/config";

// Served from the custom domain www.qianxiao.space (set in GitHub Pages settings).
// BASE_PATH is only needed when serving from a sub-path such as username.github.io/repo.
export default defineConfig({
  site: process.env.SITE_URL || "https://www.qianxiao.space",
  base: process.env.BASE_PATH || "/",
});
