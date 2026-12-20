import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const line = z.enum(["cities", "street", "risk"]);
const link = z.object({ label: z.string(), href: z.string() });

const log = defineCollection({
  loader: glob({ pattern: ["**/*.md", "!**/_*.md"], base: "./src/content/log" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      when: z.string().optional(), // how the date is shown, e.g. "May 2026"
      place: z.string().optional(),
      category: z.enum(["research", "teaching", "community"]),
      photo: image().optional(),
      photoAlt: z.string().optional(),
      linkedin: z.string().optional(), // link to the matching LinkedIn post
      draft: z.boolean().default(false),
    }),
});

const writing = defineCollection({
  loader: glob({ pattern: ["**/*.md", "!**/_*.md"], base: "./src/content/writing" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      kind: z.enum(["explainer", "essay", "notes"]),
      date: z.coerce.date(),
      line: line.optional(),
      dek: z.string(),
      paper: link.optional(),
      cover: image().optional(),      // the best figure of the paper, shown at the top
      coverAlt: z.string().optional(),
      coverCaption: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

const projects = defineCollection({
  loader: glob({ pattern: ["**/*.md", "!**/_*.md"], base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      line,
      years: z.string(),
      role: z.string(),
      summary: z.string(),
      order: z.number().default(10),
      cover: image().optional(),      // a real figure from the project; used instead of the drawn block
      coverAlt: z.string().optional(),
      coverCaption: z.string().optional(),
      links: z.array(link).default([]),
      draft: z.boolean().default(false),
    }),
});

export const collections = { log, writing, projects };
