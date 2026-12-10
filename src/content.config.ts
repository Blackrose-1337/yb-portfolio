import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Projekte: eine Markdown-Datei pro Projekt in src/content/projects/.
 * Fehlt ein Pflichtfeld, bricht der Build mit einer klaren Meldung ab.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    context: z.string(),          // z. B. "OriginStamp" oder "Schulprojekt"
    period: z.coerce.string(),    // z. B. "2025 – heute" oder 2026
    order: z.number(),            // kleinere Zahl = weiter vorne
    tags: z.array(z.string()),
    link: z.url().optional(),     // optional: Link zum Repo oder zur Seite
  }),
});

/** Erfahrung: eine Datei pro Station in src/content/experience/. */
const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z.object({
    role: z.string(),
    company: z.string().optional(),
    period: z.coerce.string(),
    order: z.number(),
  }),
});

export const collections = { projects, experience };
