import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const seoSchema = z.object({
  seo_title: z.string().optional(),
  meta_description: z.string().optional(),
  og_image: z.string().optional(),
  noindex: z.boolean().default(false),
}).optional();

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
    date: z.coerce.date(),
    category: z.enum(['Artikel', 'Berita']).default('Berita'),
    image: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    seo: seoSchema,
  }),
});

const majors = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/majors' }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string().optional(),
    description: z.string().default(''),
    icon: z.string().optional(),
    image: z.string().optional(),
    order: z.number().default(0),
    features: z.array(z.string()).default([]),
    seo: seoSchema,
  }),
});

const gallery = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/gallery' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
    date: z.coerce.date().optional(),
    image: z.string().optional(),
    order: z.number().default(0),
    seo: seoSchema,
  }),
});

export const collections = { articles, majors, gallery };
