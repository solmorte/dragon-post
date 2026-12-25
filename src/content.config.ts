import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const articles = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/articles" }),
    schema: z.object({
        issue: z.string(),
        title: z.string(),
        slug: z.string(),
        subtitle: z.string(),
        authors: z.array(z.string()),
        category: z.string(),
        published: z.boolean().default(false),
        publishDate: z.coerce.date()
    }),
});

export const collections = { articles };