import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

const API_BASE = "https://dramabos.asia/api/dramabox/api";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Proxy Helper
  async function fetchExternal(path: string, params: Record<string, string | number> = {}) {
    const url = new URL(API_BASE + path);
    Object.entries(params).forEach(([k, v]) => url.searchParams.append(k, String(v)));
    
    // Always force lang=in as per original worker
    if (!url.searchParams.has("lang")) {
      url.searchParams.set("lang", "in");
    }

    console.log("Fetching external:", url.toString());
    const res = await fetch(url.toString(), {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
      }
    });
    
    if (!res.ok) {
      throw new Error(`External API error: ${res.status}`);
    }
    return res.json();
  }

  // --- API Routes ---

  app.get(api.dramas.list.path, async (req, res) => {
    try {
      const mode = req.params.mode;
      const page = Number(req.query.page) || 1;
      
      let path = `/foryou/${page}`;
      if (mode === 'new') path = `/new/${page}`;
      if (mode === 'rank') path = `/rank/${page}`;
      
      const data = await fetchExternal(path);
      res.json({
        list: data.data?.list || [],
        hasMore: (data.data?.list || []).length > 0 // simple heuristic
      });
    } catch (e: any) {
      console.error("API List Error:", e);
      res.status(500).json({ message: e.message });
    }
  });

  app.get(api.dramas.search.path, async (req, res) => {
    try {
      const q = String(req.query.q);
      const page = Number(req.query.page) || 1;
      
      const path = `/search/${encodeURIComponent(q)}/${page}`;
      const data = await fetchExternal(path);
      res.json({
        list: data.data?.list || [],
        hasMore: (data.data?.list || []).length > 0
      });
    } catch (e: any) {
      res.status(500).json({ message: e.message });
    }
  });

  app.get(api.dramas.chapters.path, async (req, res) => {
    try {
      const bookId = req.params.bookId;
      const data = await fetchExternal(`/chapters/${encodeURIComponent(bookId)}`);
      
      const chapters = (data.data?.chapterList || []).map((c: any) => ({
        chapterIndex: Number(c.chapterIndex),
        title: c.title,
        free: c.free
      })).sort((a: any, b: any) => a.chapterIndex - b.chapterIndex);

      res.json(chapters);
    } catch (e: any) {
      res.status(500).json({ message: e.message });
    }
  });

  app.get(api.dramas.play.path, async (req, res) => {
    try {
      const bookId = req.params.bookId;
      const index = req.query.index;

      const data = await fetchExternal("/watch/player", {
        bookId: bookId,
        index: Number(index),
        lang: "in"
      });

      if (!data.success) {
        throw new Error("Failed to fetch video source");
      }

      const d = data.data || {};
      res.json({
        videoUrl: d.videoUrl,
        qualities: d.qualities
      });
    } catch (e: any) {
      res.status(500).json({ message: e.message });
    }
  });

  return httpServer;
}
