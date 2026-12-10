import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file in src/content/projects = one project page.
// Files whose name starts with "_" (such as _template.md) are ignored.
const projects = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    // One or two sentences shown on the home page and at the top of the project page.
    summary: z.string(),
    // Your role on the project.
    role: z.string(),
    // The headline result, with a number if there is one. Optional.
    result: z.string().optional(),
    // When the work was done, free text such as "2025" or "2024 to 2025". Optional.
    period: z.string().optional(),
    // Tools actually used. Optional.
    stack: z.array(z.string()).default([]),
    // Lower numbers are listed first.
    order: z.number().default(100),
    // false keeps the page but leaves it off the home page.
    featured: z.boolean().default(true),
    // true leaves the project out of the built site entirely.
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
