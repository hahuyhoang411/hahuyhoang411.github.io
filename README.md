# Ha’s desk

Hoang Ha’s [portfolio and blog](https://hahuyhoang411.github.io) run on React, TypeScript and Vite. GitHub Pages serves the static build.

## Local development

Use npm with Node.js 22.18 or later in the 22.x series, or Node.js 24 or later. The build and browser tests need Google Chrome installed locally.

```sh
npm ci
npm run dev
```

## Checks

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm run test:seo
```

For browser tests, run `npm run dev -- --host 127.0.0.1 --port 4174 --strictPort` in one terminal and `npx playwright test` in another. Set `PLAYWRIGHT_BASE_URL` to use an existing server.

The build captures each public route in Chrome and writes its HTML, the sitemap and a separate noindex `404.html` to `dist/`. Capture accepts requests only to its local server. The SEO checks verify redirects, metadata and pages with JavaScript disabled. They save screenshots in `/tmp/seo-prerender-evidence/`.

`npm run preview` serves the build locally. `npm run deploy` rebuilds and publishes it to GitHub Pages.

## Where to make changes

- [Apps](src/data/apps.ts) defines launcher entries, routes and metadata. [Site routes](scripts/site-routes.mjs) adds blog posts and the `/about/` alias for prerendering. The alias points to `/` and stays out of the sitemap.
- [DesktopShell](src/components/desktop/DesktopShell.tsx) coordinates navigation, focus and panels. [WindowFrame](src/components/desktop/WindowFrame.tsx) handles dragging and resizing. [The window model](src/components/desktop/model.ts) holds the state rules.
- [Projects](src/data/projects.ts) supplies the introduction and project details. [Research](src/data/research.ts) holds publications and conference entries.
- [Blog posts](src/data/blog-posts/) use Markdown. [The parser](src/utils/post.ts) reads one field per line, a YYYY-MM-DD date and an inline list of tags. [The article renderer](src/components/blog/BlogPostContent.tsx) loads when a reader opens a post.
- [Cover photos](thumbnail.md) lists image sources and credits.

## Vietnam stickers

Edit crop bounds and masks in the [sticker manifest](src/components/desktop/stickers.json). Run `node scripts/build-vietnam-stickers.mjs` to rebuild the 42 derived PNGs in `public/assets/vietnam-stickers/`. The builder leaves the seven landmark files from `42.png` through `48.png` intact.

Keep `public/assets/vietnam-sketchboard.png` and `public/assets/vietnam-stickers-extra.png` unchanged. They are the source artwork.
