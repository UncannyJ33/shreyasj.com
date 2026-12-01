import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      date: z.coerce.date(),
      tags: z.array(z.string()),
      tech: z.array(z.string()),
      featured: z.boolean(),
      cover: image(),
      github: z.url().optional(),
      demo: z.url().optional(),
      order: z.number().optional(),
    }),
});

export const collections = { projects };
