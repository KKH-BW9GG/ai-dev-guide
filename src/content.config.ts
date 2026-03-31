import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const guides = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/guides" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    lang: z.enum(["ja", "en"]),
    tags: z.array(z.string()).default([]),
    order: z.number().default(99),
    publishedAt: z.string(),
  }),
});

export const collections = { guides };
