import { glob } from 'astro/loaders'
import { defineCollection } from 'astro:content'
import { z } from 'astro/zod'

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      order: z.number().optional(),
      image: image().optional(),
      hideCover: z.boolean().optional(),
      tags: z.array(z.string()).optional(),
      authors: z.array(z.string()).optional(),
      draft: z.boolean().optional(),
    }),
})

const authors = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/authors' }),
  schema: z.object({
    name: z.string(),
    pronouns: z.string().optional(),
    avatar: z.url().or(z.string().startsWith('/')),
    bio: z.string().optional(),
    mail: z.email().optional(),
    website: z.url().optional(),
    twitter: z.url().optional(),
    github: z.url().optional(),
    linkedin: z.url().optional(),
    discord: z.url().optional(),
  }),
})

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      description: z.string(),
      tags: z.array(z.string()),
      image: image().optional(),
      /** Path to a generated vector cover under /public/covers. */
      cover: z.string().optional(),
      /** Omit when there's nothing public to link to (e.g. a private repo). */
      link: z.url().optional(),
      /** A blog post about the project, e.g. /blog/some-post/. */
      writeup: z.string().optional(),
      startDate: z.coerce.date().optional(),
      endDate: z.coerce.date().optional(),
      /** Hackathon and competition results, shown as medals on the row. */
      awards: z
        .array(
          z.object({
            event: z.string(),
            /** Podium finish; omit for non-podium recognition. */
            place: z
              .union([z.literal(1), z.literal(2), z.literal(3)])
              .optional(),
            date: z.coerce.date(),
          }),
        )
        .optional(),
    }),
})

const publications = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/publications',
  }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()),
    abstract: z.string(),
    date: z.coerce.date(),
    venue: z.string().optional(),
    link: z.url(),
    tags: z.array(z.string()).optional(),
  }),
})

export const collections = { blog, authors, projects, publications }
