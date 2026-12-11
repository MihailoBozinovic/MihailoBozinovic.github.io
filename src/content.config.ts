import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * One Markdown file per project and language: src/content/projects/<sr|en>/<slug>.md
 * Front matter feeds the gallery; a body (optional) becomes the case-study page.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    name: z.string(),
    order: z.number(),
    line: z.string(),
    /** who the work was done for; leave out for your own products (shown as "own product") */
    client: z.string().optional(),
    figures: z.array(z.object({ value: z.string(), unit: z.string() })),
    stack: z.array(z.string()),
    url: z.string().url().optional(),
    video: z.string().optional(),
  }),
});

export const collections = { projects };
