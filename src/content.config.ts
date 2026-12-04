import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number(),
    group: z.enum(['Začínáme', 'Provoz', 'Funkce']),
    // The English document of the server repository this guide is based on (path in Laravel-MDM-Server).
    source: z.string().optional(),
  }),
});

export const collections = { guides };
