import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const notes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    // The paper (or book, talk, post) the note is about, if any.
    source: z
      .object({
        title: z.string(),
        authors: z.string().optional(),
        year: z.number().optional(),
        url: z.url().optional(),
      })
      .optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      image: image(),
      imageAlt: z.string(),
      tags: z.array(z.string()).default([]),
      links: z
        .object({
          code: z.url().optional(),
          paper: z.url().optional(),
          reference: z.url().optional(),
        })
        .default({}),
      // Lower numbers come first. Featured projects also show on the home page.
      order: z.number().default(100),
      featured: z.boolean().default(false),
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

export const collections = { notes, projects, outside };
