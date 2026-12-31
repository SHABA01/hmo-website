// Content collections. News posts are Markdown files in src/content/news/ (see _HOW-TO.md there).
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const news = defineCollection({
  // Files starting with "_" (the how-to and the template) are ignored.
  loader: glob({ pattern: '[!_]*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(['Company news', 'Global health']),
    excerpt: z.string(),
    image: z.string().optional(), // card photo: a file name in src/assets/photos (no extension)
    hero: z.string().optional(), // wide photo at the top of the post
    heroAlt: z.string().optional(),
    gallery: z.array(z.object({ image: z.string(), alt: z.string() })).optional(),
    source: z.object({ label: z.string(), url: z.string().url() }).optional(), // Global health posts
    draft: z.boolean().default(false), // true = not published
  }),
});

export const collections = { news };
