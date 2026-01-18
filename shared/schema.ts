import { pgTable, text, serial, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// We don't really store these in DB, but defining schemas for type safety is good
export const dramaSchema = z.object({
  bookId: z.string(),
  bookName: z.string(),
  cover: z.string(),
  chapterCount: z.number().optional(),
  intro: z.string().optional(),
});

export const episodeSchema = z.object({
  chapterIndex: z.number(),
  title: z.string().optional(),
  free: z.boolean().optional(),
});

export const qualitySchema = z.object({
  quality: z.number().or(z.string()),
  videoUrl: z.string(),
  isDefault: z.number().optional(),
});

export const playerSchema = z.object({
  videoUrl: z.string(),
  qualities: z.array(qualitySchema).optional(),
});

// For API responses
export const dramaListResponseSchema = z.object({
  list: z.array(dramaSchema),
  hasMore: z.boolean().optional(),
});

export type Drama = z.infer<typeof dramaSchema>;
export type Episode = z.infer<typeof episodeSchema>;
export type PlayerData = z.infer<typeof playerSchema>;
