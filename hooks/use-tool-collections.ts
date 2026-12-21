"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Lightweight client-side store for favorites / bookmarks / recently viewed /
 * search history. Persists to localStorage in a real browser so the demo
 * dashboard feels stateful across a session, but always falls back to
 * in-memory state safely (e.g. during SSR).
 */

type StoreKey = "osint-hub:favorites" | "osint-hub:bookmarks" | "osint-hub:recent" | "osint-hub:search-history" | "osint-hub:pinned";

function readStore(key: StoreKey): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeStore(key: StoreKey, value: string[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore write errors (private mode, quota, etc.)
  }
}

export function useToolCollection(key: StoreKey, limit?: number) {
  const [items, setItems] = useState<string[]>([]);

  useEffect(() => {
    setItems(readStore(key));
  }, [key]);

  const toggle = useCallback(
    (slug: string) => {
      setItems((prev) => {
        const exists = prev.includes(slug);
        const next = exists ? prev.filter((s) => s !== slug) : [slug, ...prev];
        const trimmed = limit ? next.slice(0, limit) : next;
        writeStore(key, trimmed);
        return trimmed;
      });
    },
    [key, limit]
  );

  const add = useCallback(
    (slug: string) => {
      setItems((prev) => {
        const next = [slug, ...prev.filter((s) => s !== slug)];
        const trimmed = limit ? next.slice(0, limit) : next;
        writeStore(key, trimmed);
        return trimmed;
      });
    },
    [key, limit]
  );

  const remove = useCallback(
    (slug: string) => {
      setItems((prev) => {
        const next = prev.filter((s) => s !== slug);
        writeStore(key, next);
        return next;
      });
    },
    [key]
  );

  const has = useCallback((slug: string) => items.includes(slug), [items]);

  return { items, toggle, add, remove, has };
}

export function useFavorites() {
  return useToolCollection("osint-hub:favorites");
}

export function useBookmarks() {
  return useToolCollection("osint-hub:bookmarks");
}

export function useRecentlyViewed(limit = 12) {
  return useToolCollection("osint-hub:recent", limit);
}

export function usePinned() {
  return useToolCollection("osint-hub:pinned");
}

export function useSearchHistory(limit = 10) {
  return useToolCollection("osint-hub:search-history", limit);
}
