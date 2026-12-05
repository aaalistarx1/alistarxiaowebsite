# qianxiao.space

Astro rebuild of the Framer portfolio. Homepage first; project pages next.

- `npm install`, then `npm run dev` to work locally, `npm run build` to build.
- Homepage text, projects and skills live in `src/data/home.js`.
- Pushing to `main` deploys to GitHub Pages (`.github/workflows/deploy.yml`). In the repo's Settings → Pages, set Source to "GitHub Actions".
- Live at https://aaalistarx1.github.io/alistarxiaowebsite/ for now. When every page is rebuilt: remove `BASE_PATH` from the workflow, add qianxiao.space as the custom domain in Settings → Pages, then point the DNS.
