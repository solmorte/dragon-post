# Dragon Post

The website for the Dragon Post student newspaper at DC International School. The site is built with Astro and is intended to publish articles, issues, and section pages as static HTML.

Live demo: <https://dragonpost.surge.sh>

## Get started

Requires Node.js `>=22.23.4`.

```sh
npm install
npm run dev
```

Astro prints the local development URL (usually `http://localhost:4321`). To make and preview a production build:

```sh
npm run build
npm run preview
```

The static site is generated in `dist/`.

## Project layout

```text
public/                  Files copied to the site unchanged (icons, fonts)
src/
  components/             Reusable page sections
  content/articles/       Markdown articles (add article files here)
  data/content.json       Structured issue/article metadata
  layouts/                Shared HTML page layouts
  pages/                  Routes; file paths become URLs
  scripts/                Browser-side JavaScript
  styles/                 Global stylesheets
```

Astro builds routes from `src/pages/`; the root `index.html` is not an entry point. Keep pages, layouts, components, styles, scripts, and content under `src/`. Public files are served from the site root: for example, `public/ether/ui/ether.min.css` is `/ether/ui/ether.min.css`.

For a step-by-step guide to generating one static page per article from JSON or Markdown, see [astroREADME.md](./astroREADME.md).

## Planned direction

- Homepage featuring the latest issue, archive, announcements, and popular stories
- Dedicated News, Sports, Opinion, and other section pages
- An editing workflow for drafting and publishing articles and issues
- Static hosting, with a future publishing workflow that rebuilds after approved content changes

The sample issue and article metadata in `src/data/content.json` is a schema sketch; replace its placeholder values before using it as production content.
