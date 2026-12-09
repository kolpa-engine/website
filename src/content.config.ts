import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) => z.object({
    title: z.string().trim().min(1), description: z.string().trim().min(1), date: z.coerce.date(),
    updated: z.coerce.date().optional(), author: z.string().default('Gabriel Aplok'),
    category: z.string().default('Devlog'), draft: z.boolean().default(false),
    banner: image().optional(), bannerAlt: z.string().optional(),
  }).refine(data => !data.updated || data.updated >= data.date, { message: "updated must not be before date." }).refine(data => !data.banner || !!data.bannerAlt, { message: 'A banner requires bannerAlt.' }),
});
export const collections = { blog };
