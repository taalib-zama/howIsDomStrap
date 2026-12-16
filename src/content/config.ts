import { defineCollection, z } from 'astro:content';

const productsCollection = defineCollection({
  type: 'content',
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      price: z.number(),
      category: z.enum(['Phone Strap', 'Custom Name Strap', 'Bracelet']),
      series: z.string().optional(),
      featured: z.boolean().default(false),
      inStock: z.boolean().default(true),
      customizable: z.boolean().default(true),
      coverImage: image(),
      shortDescription: z.string(),
      design: z.string().optional(),
      palette: z.array(z.string()).optional(),
      order: z.number().default(99),
    }),
});

export const collections = {
  products: productsCollection,
};
