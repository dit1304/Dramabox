import { z } from "zod";
import { dramaListResponseSchema, episodeSchema, playerSchema } from "./schema";

export const api = {
  dramas: {
    list: {
      method: "GET",
      path: "/api/dramas/:mode", // mode: foryou, new, rank
      input: z.object({
        page: z.coerce.number().default(1),
      }),
      responses: {
        200: dramaListResponseSchema,
      },
    },
    search: {
      method: "GET",
      path: "/api/search",
      input: z.object({
        q: z.string(),
        page: z.coerce.number().default(1),
      }),
      responses: {
        200: dramaListResponseSchema,
      },
    },
    chapters: {
      method: "GET",
      path: "/api/dramas/:bookId/chapters",
      responses: {
        200: z.array(episodeSchema),
      },
    },
    play: {
      method: "GET",
      path: "/api/dramas/:bookId/play",
      input: z.object({
        index: z.coerce.number(),
      }),
      responses: {
        200: playerSchema,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
