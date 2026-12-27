import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Ein Ordner pro Eintrag: der Ordnername wird zur ID und damit zur URL
const ordnerId = ({ entry }: { entry: string }) => entry.split("/")[0];

const projekte = defineCollection({
  loader: glob({ pattern: "*/index.{md,mdx}", base: "./src/content/projekte", generateId: ordnerId }),
  schema: ({ image }) =>
    z.object({
      titel: z.string(),
      kurz: z.string(),                       // ein Satz für Karte und Vorschau
      repo: z.string().optional(),            // "owner/name" – optional
      status: z.enum(["Idee", "in Arbeit", "läuft", "abgeschlossen"]),
      begonnen: z.coerce.date(),              // sortiert die Projekte
      begonnenText: z.string().optional(),    // ersetzt die Anzeige, z. B. "Anfang 2026"
      cover: image().optional(),             // ohne Foto erscheint die Bildmarke
      coverAlt: z.string().optional(),
      hardware: z.array(z.string()).default([]),
      software: z.array(z.string()).default([]),
      tags: z.array(z.string()).default([]),
      galerie: z.array(z.object({ bild: image(), text: z.string() })).default([]),
      // Kurze MP4-Clips im Projektordner, mit Standbild
      clips: z.array(z.object({ video: z.string().regex(/^\.\/[^/]+\.mp4$/), poster: image(), text: z.string() })).default([]),
      // Dateien aus public/downloads/, z. B. Anleitungen
      downloads: z.array(z.object({ datei: z.string().regex(/^\/downloads\/[^/]+$/), text: z.string() })).default([]),
    }),
});

const labor = defineCollection({
  loader: glob({ pattern: "*/index.{md,mdx}", base: "./src/content/labor", generateId: ordnerId }),
  schema: ({ image }) =>
    z.object({
      titel: z.string(),
      kurz: z.string(),
      datum: z.coerce.date(),
      art: z.enum(["Bauteil-Recherche", "Messung", "Notiz", "Anleitung"]),
      projekte: z.array(reference("projekte")).default([]), // Querverweise
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
    }),
});

export const collections = { projekte, labor };
