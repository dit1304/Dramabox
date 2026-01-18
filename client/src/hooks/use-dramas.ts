import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { z } from "zod";

// --- Types inferred from API schema ---
type DramaListResponse = z.infer<typeof api.dramas.list.responses[200]>;
type EpisodeListResponse = z.infer<typeof api.dramas.chapters.responses[200]>;
type PlayerResponse = z.infer<typeof api.dramas.play.responses[200]>;

export function useDramas(mode: "foryou" | "new" | "rank", page: number = 1) {
  return useQuery({
    queryKey: [api.dramas.list.path, mode, page],
    queryFn: async () => {
      // Build URL with mode param
      const urlPath = buildUrl(api.dramas.list.path, { mode });
      // Append query param for page manually since buildUrl only handles path params
      const url = `${urlPath}?page=${page}`;
      
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch dramas");
      return api.dramas.list.responses[200].parse(await res.json());
    },
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
  });
}

export function useSearchDramas(query: string, page: number = 1) {
  return useQuery({
    queryKey: [api.dramas.search.path, query, page],
    queryFn: async () => {
      const url = `${api.dramas.search.path}?q=${encodeURIComponent(query)}&page=${page}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Search failed");
      return api.dramas.search.responses[200].parse(await res.json());
    },
    enabled: query.length > 0, // Only run if query exists
  });
}

export function useDramaChapters(bookId: string | null) {
  return useQuery({
    queryKey: [api.dramas.chapters.path, bookId],
    queryFn: async () => {
      if (!bookId) throw new Error("No book ID provided");
      const url = buildUrl(api.dramas.chapters.path, { bookId });
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch chapters");
      return api.dramas.chapters.responses[200].parse(await res.json());
    },
    enabled: !!bookId,
  });
}

export function useDramaPlayer(bookId: string | null, index: number) {
  return useQuery({
    queryKey: [api.dramas.play.path, bookId, index],
    queryFn: async () => {
      if (!bookId) throw new Error("No book ID provided");
      const urlPath = buildUrl(api.dramas.play.path, { bookId });
      const url = `${urlPath}?index=${index}`;
      
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch video source");
      return api.dramas.play.responses[200].parse(await res.json());
    },
    enabled: !!bookId,
    retry: 1,
    refetchOnWindowFocus: false,
  });
}
