import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // The one-liner shown before the row is expanded. The rest goes in the Markdown body.
      summary: z.string(),
      image: image().optional(),
      imageAlt: z.string().default(''),
      links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
      // Current projects sit at the top; everything else is under "Earlier projects".
      current: z.boolean().default(false),
      // Lower numbers come first.
      order: z.number().default(100),
      draft: z.boolean().default(false),
    }),
});

const outside = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/outside' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      image: image(),
      imageAlt: z.string(),
      caption: z.string().optional(),
      order: z.number().default(100),
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects, outside };
