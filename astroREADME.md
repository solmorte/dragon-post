# Static article pages with Astro

Astro's static output is the default here: at build time it runs each route's `getStaticPaths()`, renders the returned pages to HTML, and writes them under `dist/`. A route named `src/pages/articles/[slug].astro` becomes a URL such as `/articles/a-story/`.

## Option 1: use the existing aggregate JSON

The project has an issue/article metadata shape in `src/data/content.json`. A dynamic route can turn each published article record into a page:

```astro
---
import content from "../../data/content.json";
import Base from "../../layouts/Base.astro";

export function getStaticPaths() {
  return Object.values(content.articles)
    .filter((article) => article.published)
    .map((article) => ({
      params: { slug: article.slug },
      props: { article },
    }));
}

const { article } = Astro.props;
---

<Base title={article.title}>
  <main>
    <article>
      <small>{article.category}</small>
      <h1>{article.title}</h1>
      <p>{article.subtitle}</p>
      <p>By {article.authors.join(", ")}</p>
    </article>
  </main>
</Base>
```

Create `src/pages/articles/[slug].astro` with this code, then run `npm run build`. Every record passing the `published` filter gets a static page at `/articles/<slug>/`. To make a JSON-driven article body, add a `body` string to each JSON record and render it as text. Astro does **not** automatically read the Markdown file named by the current `source` field; that field is only a string until your code loads it.

This is a good fit when one JSON file is your source of truth. For article prose with formatting, Markdown content collections are easier to maintain than storing Markdown strings inside JSON.

## Option 2: Markdown articles with frontmatter

Create an article file for each story, for example `src/content/articles/a-story.md`:

```md
---
title: "A story from campus"
slug: "a-story"
subtitle: "A short deck for the story"
authors:
  - Jane Doe
category: "News"
published: true
publishDate: "2026-12-17"
---

Write the article here using **Markdown**.

## A section heading

Markdown paragraphs, links, lists, and images become HTML at build time.
```

Define a collection in `src/content.config.ts` to load and validate those files:

```ts
import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const articles = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/articles" }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    subtitle: z.string().optional(),
    authors: z.array(z.string()),
    category: z.string(),
    published: z.boolean().default(false),
    publishDate: z.coerce.date(),
  }),
});

export const collections = { articles };
```

Then create `src/pages/articles/[slug].astro`:

```astro
---
import { getCollection, render } from "astro:content";
import Base from "../../layouts/Base.astro";

export async function getStaticPaths() {
  const articles = await getCollection(
    "articles",
    ({ data }) => data.published,
  );

  return articles.map((article) => ({
    params: { slug: article.data.slug },
    props: { article },
  }));
}

const { article } = Astro.props;
const { Content } = await render(article);
---

<Base title={article.data.title}>
  <main>
    <article>
      <small>{article.data.category}</small>
      <h1>{article.data.title}</h1>
      {article.data.subtitle && <p>{article.data.subtitle}</p>}
      <p>By {article.data.authors.join(", ")}</p>
      <Content />
    </article>
  </main>
</Base>
```

The content collection validates frontmatter during development/build, and `getStaticPaths()` emits one page per published article. Adding a Markdown file adds a route; setting `published: false` keeps it out of the generated site. Keep `slug` values unique.

## Generating an article index

Load the same published collection in `src/pages/articles/index.astro`, then link each item to its matching route:

```astro
---
import { getCollection } from "astro:content";

const articles = await getCollection(
  "articles",
  ({ data }) => data.published,
);
---

<ul>
  {articles.map((article) => (
    <li>
      <a href={`/articles/${article.data.slug}/`}>{article.data.title}</a>
    </li>
  ))}
</ul>
```

For JSON records, use the same `getStaticPaths()` pattern with the imported data shown above. If you have one JSON file per article instead of the current aggregate object, Astro's content collection loaders can load JSON entries too; use a normal data template for their fields, and reserve `<Content />` for Markdown entries.

## Suggested migration

1. Replace the sample values in `src/data/content.json` with real issue/article metadata.
2. Pick one source of truth: the aggregate JSON for structured, short content, or one Markdown file per article for article prose.
3. If using Markdown, move metadata into each file's frontmatter and put the body below it; add the collection config and route above.
4. Build and verify URLs in `dist/articles/`. Only records marked published should be emitted.

The existing JSON contains placeholders such as `"timestamp"` and `"path-to-file.md"`; replace these with real values or migrate the prose into Markdown before using the examples.
