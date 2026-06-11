import { defineCollection, z } from 'astro:content';

const trips = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.string(),
    location: z.string(),
    country: z.string().optional(),
    duration: z.string(),
    category: z.enum(['beach', 'city', 'nature', 'international', 'road-trip', 'cruise']),
    coverImage: z.string().optional(),
    excerpt: z.string(),
    highlights: z.array(z.string()).optional(),
    videoUrl: z.string().optional(),
    draft: z.boolean().optional().default(false),
  }),
});

export const collections = { trips };
