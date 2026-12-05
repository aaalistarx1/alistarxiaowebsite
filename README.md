# qianxiao.space

Astro rebuild of the Framer portfolio. Homepage first; project pages next.

- `npm install`, then `npm run dev` to work locally, `npm run build` to build.
- Homepage text, projects and skills live in `src/data/home.js`.
- Pushing to `main` deploys to GitHub Pages (`.github/workflows/deploy.yml`). In the repo's Settings → Pages, set Source to "GitHub Actions".
- `public/CNAME` points the site at qianxiao.space. Only switch the domain's DNS once every page is rebuilt.
