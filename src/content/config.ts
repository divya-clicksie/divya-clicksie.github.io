import { defineCollection, z } from 'astro:content';

const guides = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    datePublished: z.string().date(),
    dateModified: z.string().date(),
    author: z.string().default('Nubo Team'),
    heroImage: z.string().optional(),
    ogImage: z.string().optional(),
    excerpt: z.string().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    datePublished: z.string().date(),
    dateModified: z.string().date(),
    author: z.string().default('Nubo Team'),
    category: z.enum(['sleep', 'feeding', 'tracking', 'caregiver', 'privacy', 'product', 'gifts']),
    primaryKeyword: z.string(),
    adviceOnly: z.boolean().optional(),
    hideNextStep: z.boolean().optional(),
    heroImage: z.string().optional(),
    ogImage: z.string().optional(),
    excerpt: z.string().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { guides, blog };
