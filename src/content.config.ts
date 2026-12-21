import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
    }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      kind: z.enum(['personal', 'work', 'school']),
      org: z.string().optional(),
      summary: z.string(),
      highlight: z.string().optional(),
      tags: z.array(z.string()).default([]),
      liveUrl: z.string().url().optional(),
      repoUrl: z.string().url().optional(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      order: z.number().default(100),
    }),
});

const photos = defineCollection({
  loader: glob({ base: './src/content/photos', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      image: image(),
      alt: z.string(),
      date: z.coerce.date().optional(),
      camera: z.string().optional(),
      film: z.string().optional(),
      location: z.string().optional(),
      featured: z.boolean().default(false),
    }),
});

const albums = defineCollection({
  loader: glob({ base: './src/content/albums', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().optional(),
      date: z.coerce.date().optional(),
      cover: image(),
      coverAlt: z.string(),
      camera: z.string().optional(),
      film: z.string().optional(),
      location: z.string().optional(),
      photos: z
        .array(
          z.object({
            image: image(),
            alt: z.string(),
            caption: z.string().optional(),
          }),
        )
        .default([]),
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog, projects, photos, albums };
