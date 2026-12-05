import { defineConfig } from "astro/config";

// BASE_PATH is "/alistarxiaowebsite" while the site lives at aaalistarx1.github.io/alistarxiaowebsite.
// Once qianxiao.space points at GitHub Pages, drop it from the workflow and the site serves from "/".
export default defineConfig({
  site: process.env.SITE_URL || "https://aaalistarx1.github.io",
  base: process.env.BASE_PATH || "/",
});
