import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const lessons = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/lessons' }),
  schema: z.object({
    title: z.string(),
    moduleId: z.enum([
      'number',
      'equation',
      'function',
      'triangle',
      'quadrilateral',
      'circle',
      'transform',
      'comprehensive',
    ]),
    order: z.number().int().positive(),
    summary: z.string(),
    goal: z.string(),
    time: z.number().int().positive(),
    difficulty: z.enum(['基础', '中档', '压轴']),
    tags: z.array(z.string()).default([]),
    prerequisites: z.array(z.string()).default([]),
    exerciseIds: z.array(z.string()).min(1),
    keyPoints: z.array(z.string()).min(1),
    pitfalls: z.array(z.string()).min(1),
    checks: z.array(z.string()).min(1),
  }),
});

export const collections = { lessons };
