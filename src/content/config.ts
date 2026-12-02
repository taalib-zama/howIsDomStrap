import { defineCollection, z } from 'astro:content';

const productsCollection = defineCollection({
  type: 'content',
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      price: z.number(),
      category: z.string(),
      featured: z.boolean().default(false),
      inStock: z.boolean().default(true),
      customizable: z.boolean().default(true),
      coverImage: image().optional(),
      shortDescription: z.string(),
    }),
});

export const collections = {
  products: productsCollection,
};
