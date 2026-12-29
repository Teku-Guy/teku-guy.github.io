import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog posts: one Markdown file per post in src/content/blog.
// The file name is the URL: my-post.md → /blog/my-post
const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/[^_]*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    /** Drafts show in `astro dev` (marked as drafts) and are left out of the built site. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
